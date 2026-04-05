"""
Google Storage Audit for get.guneet@gmail.com
Audits Gmail and Google Drive storage usage. No deletions - report only.
Uses requests-based HTTP (httplib2 is broken on this system).
"""

import os
import sys
import argparse
from collections import defaultdict
from dotenv import load_dotenv
from google.oauth2.credentials import Credentials
from google.auth.transport.requests import Request as AuthRequest, AuthorizedSession

load_dotenv(r'C:\credentials\.env')

CLIENT_ID = os.environ.get('GOOGLE_PERSONAL_CLIENT_ID')
CLIENT_SECRET = os.environ.get('GOOGLE_PERSONAL_CLIENT_SECRET')
REFRESH_TOKEN = os.environ.get('GOOGLE_PERSONAL_REFRESH_TOKEN')

if not all([CLIENT_ID, CLIENT_SECRET, REFRESH_TOKEN]):
    print("ERROR: Missing GOOGLE_PERSONAL_* credentials in C:\\credentials\\.env")
    sys.exit(1)

creds = Credentials(
    token=None,
    refresh_token=REFRESH_TOKEN,
    token_uri='https://oauth2.googleapis.com/token',
    client_id=CLIENT_ID,
    client_secret=CLIENT_SECRET,
)
creds.refresh(AuthRequest())
session = AuthorizedSession(creds)

GMAIL = 'https://gmail.googleapis.com/gmail/v1/users/me'
DRIVE = 'https://www.googleapis.com/drive/v3'


def api_get(url, params=None):
    r = session.get(url, params=params, timeout=30)
    r.raise_for_status()
    return r.json()


def fmt_size(size_bytes):
    if size_bytes is None:
        return "unknown"
    size_bytes = int(size_bytes)
    for unit in ['B', 'KB', 'MB', 'GB']:
        if size_bytes < 1024:
            return f"{size_bytes:.1f} {unit}"
        size_bytes /= 1024
    return f"{size_bytes:.1f} TB"


def safe_str(s):
    if not s:
        return "(no subject)"
    return s.encode('ascii', 'replace').decode()


# ============================================================
# GMAIL AUDIT
# ============================================================

def gmail_search_ids(query, limit=None):
    """Get message IDs matching a query."""
    ids = []
    page_token = None
    while True:
        params = {'q': query, 'maxResults': 500}
        if page_token:
            params['pageToken'] = page_token
        data = api_get(f'{GMAIL}/messages', params)
        messages = data.get('messages', [])
        ids.extend(m['id'] for m in messages)
        if limit and len(ids) >= limit:
            return ids[:limit]
        page_token = data.get('nextPageToken')
        if not page_token:
            break
    return ids


def gmail_search_count(query):
    return len(gmail_search_ids(query))


def gmail_get_message(mid, metadata_headers=None):
    params = {'format': 'metadata'}
    if metadata_headers:
        params['metadataHeaders'] = metadata_headers
    return api_get(f'{GMAIL}/messages/{mid}', params)


def gmail_large_emails(query, limit=30):
    ids = gmail_search_ids(query, limit=limit)
    emails = []
    for mid in ids:
        try:
            msg = gmail_get_message(mid, ['Subject', 'From', 'Date'])
            headers = {h['name']: h['value'] for h in msg.get('payload', {}).get('headers', [])}
            emails.append({
                'size': int(msg.get('sizeEstimate', 0)),
                'subject': headers.get('Subject', '(no subject)'),
                'from': headers.get('From', '(unknown)'),
                'date': headers.get('Date', '(unknown)'),
            })
        except Exception:
            pass
    emails.sort(key=lambda x: x['size'], reverse=True)
    return emails


def gmail_sender_domains(query='larger:1M', limit=500):
    ids = gmail_search_ids(query, limit=limit)
    domain_stats = defaultdict(lambda: {'count': 0, 'total_size': 0})
    for mid in ids:
        try:
            msg = gmail_get_message(mid, ['From'])
            from_header = ''
            for h in msg.get('payload', {}).get('headers', []):
                if h['name'] == 'From':
                    from_header = h['value']
            if '<' in from_header and '>' in from_header:
                email = from_header.split('<')[1].split('>')[0]
            elif '@' in from_header:
                email = from_header.strip()
            else:
                email = from_header
            domain = email.split('@')[-1].lower() if '@' in email else from_header
            size = int(msg.get('sizeEstimate', 0))
            domain_stats[domain]['count'] += 1
            domain_stats[domain]['total_size'] += size
        except Exception:
            pass
    return sorted(domain_stats.items(), key=lambda x: x[1]['total_size'], reverse=True)


def run_gmail_audit():
    print("\n" + "=" * 70)
    print("GMAIL STORAGE AUDIT")
    print("=" * 70)

    profile = api_get(f'{GMAIL}/profile')
    print(f"Email: {profile['emailAddress']}")

    print("\n--- Email Count by Size ---")
    for label, query in [
        ('> 25 MB', 'larger:25M'), ('> 10 MB', 'larger:10M'),
        ('> 5 MB', 'larger:5M'), ('> 1 MB', 'larger:1M'),
        ('Has attachment', 'has:attachment'),
    ]:
        count = gmail_search_count(query)
        print(f"  {label}: {count} emails")

    print("\n--- Email Count by Category ---")
    for label, query in [
        ('Promotions', 'category:promotions'), ('Social', 'category:social'),
        ('Updates', 'category:updates'), ('Forums', 'category:forums'),
        ('All unread', 'is:unread'), ('Trash', 'in:trash'), ('Spam', 'in:spam'),
    ]:
        count = gmail_search_count(query)
        print(f"  {label}: {count} emails")

    print("\n--- Top 20 Largest Emails ---")
    for i, e in enumerate(gmail_large_emails('larger:5M', limit=20), 1):
        print(f"  {i:2d}. {fmt_size(e['size']):>10s} | {safe_str(e['date'][:16]):16s} | {safe_str(e['from'][:30]):30s} | {safe_str(e['subject'][:50])}")

    print("\n--- Old Large Emails (>2 years, >5MB) ---")
    old_large = gmail_large_emails('older_than:2y larger:5M', limit=20)
    if old_large:
        for i, e in enumerate(old_large, 1):
            print(f"  {i:2d}. {fmt_size(e['size']):>10s} | {safe_str(e['date'][:16]):16s} | {safe_str(e['from'][:30]):30s} | {safe_str(e['subject'][:50])}")
    else:
        print("  None found.")

    print("\n--- Top 15 Sender Domains (emails >1MB, by total size) ---")
    for domain, stats in gmail_sender_domains('larger:1M', limit=500)[:15]:
        print(f"  {domain:40s} | {stats['count']:4d} emails | {fmt_size(stats['total_size']):>10s} total")


# ============================================================
# GOOGLE DRIVE AUDIT
# ============================================================

def run_drive_audit():
    print("\n" + "=" * 70)
    print("GOOGLE DRIVE STORAGE AUDIT")
    print("=" * 70)

    about = api_get(f'{DRIVE}/about', {'fields': 'storageQuota,user'})
    quota = about.get('storageQuota', {})
    print("\n--- Storage Quota ---")
    print(f"  Total limit:    {fmt_size(quota.get('limit'))}")
    print(f"  Total usage:    {fmt_size(quota.get('usage'))}")
    print(f"  Drive usage:    {fmt_size(quota.get('usageInDrive'))}")
    trash_usage = quota.get('usageInDriveTrash')
    if trash_usage:
        print(f"  Trash usage:    {fmt_size(trash_usage)}")

    print("\n--- Top 30 Largest Files in Drive ---")
    data = api_get(f'{DRIVE}/files', {
        'q': "'me' in owners",
        'orderBy': 'quotaBytesUsed desc',
        'pageSize': 30,
        'fields': 'files(id,name,mimeType,size,quotaBytesUsed,modifiedTime,trashed)',
        'spaces': 'drive',
    })
    for i, f in enumerate(data.get('files', []), 1):
        size = int(f.get('quotaBytesUsed', f.get('size', 0)))
        name = safe_str(f.get('name', '(unnamed)'))[:50]
        mime = f.get('mimeType', 'unknown')
        modified = f.get('modifiedTime', '')[:10]
        trashed = ' [TRASH]' if f.get('trashed') else ''
        print(f"  {i:2d}. {fmt_size(size):>10s} | {modified} | {mime[:35]:35s} | {name}{trashed}")

    print("\n--- File Type Breakdown (owned files) ---")
    type_stats = defaultdict(lambda: {'count': 0, 'total_size': 0})
    page_token = None
    while True:
        params = {
            'q': "'me' in owners",
            'pageSize': 1000,
            'fields': 'nextPageToken,files(mimeType,quotaBytesUsed,size)',
            'spaces': 'drive',
        }
        if page_token:
            params['pageToken'] = page_token
        data = api_get(f'{DRIVE}/files', params)
        for f in data.get('files', []):
            mime = f.get('mimeType', 'unknown')
            size = int(f.get('quotaBytesUsed', f.get('size', 0)))
            if 'video' in mime:
                cat = 'Videos'
            elif 'image' in mime:
                cat = 'Images'
            elif 'pdf' in mime:
                cat = 'PDFs'
            elif 'spreadsheet' in mime or 'excel' in mime:
                cat = 'Spreadsheets'
            elif 'document' in mime or 'word' in mime:
                cat = 'Documents'
            elif 'presentation' in mime or 'powerpoint' in mime:
                cat = 'Presentations'
            elif 'audio' in mime:
                cat = 'Audio'
            elif 'zip' in mime or 'compressed' in mime or 'archive' in mime or 'rar' in mime:
                cat = 'Archives'
            elif 'folder' in mime:
                continue
            else:
                cat = 'Other'
            type_stats[cat]['count'] += 1
            type_stats[cat]['total_size'] += size
        page_token = data.get('nextPageToken')
        if not page_token:
            break

    for cat, stats in sorted(type_stats.items(), key=lambda x: x[1]['total_size'], reverse=True):
        print(f"  {cat:20s} | {stats['count']:5d} files | {fmt_size(stats['total_size']):>10s}")

    print("\n--- Files in Trash ---")
    data = api_get(f'{DRIVE}/files', {
        'q': "trashed=true and 'me' in owners",
        'orderBy': 'quotaBytesUsed desc',
        'pageSize': 20,
        'fields': 'files(name,quotaBytesUsed,size,mimeType)',
        'spaces': 'drive',
    })
    trash_files = data.get('files', [])
    if trash_files:
        trash_total = 0
        for i, f in enumerate(trash_files, 1):
            size = int(f.get('quotaBytesUsed', f.get('size', 0)))
            trash_total += size
            print(f"  {i:2d}. {fmt_size(size):>10s} | {safe_str(f.get('name','')[:50])}")
        print(f"  Top {len(trash_files)} trash items total: {fmt_size(trash_total)}")
    else:
        print("  Trash is empty.")


# ============================================================
# MAIN
# ============================================================

if __name__ == '__main__':
    print("=" * 70)
    print("GOOGLE STORAGE AUDIT - get.guneet@gmail.com")
    print("=" * 70)

    parser = argparse.ArgumentParser()
    parser.add_argument('--drive-only', action='store_true')
    args = parser.parse_args()
    if not args.drive_only:
        run_gmail_audit()
    run_drive_audit()

    print("\n" + "=" * 70)
    print("AUDIT COMPLETE - No changes were made. Report only.")
    print("=" * 70)
