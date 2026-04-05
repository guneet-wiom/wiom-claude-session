import os, sys, time
from collections import defaultdict
from dotenv import load_dotenv
from google.oauth2.credentials import Credentials
from google.auth.transport.requests import Request as AuthRequest, AuthorizedSession

load_dotenv(r'C:\credentials\.env')
creds = Credentials(
    token=None,
    refresh_token=os.environ['GOOGLE_PERSONAL_REFRESH_TOKEN'],
    token_uri='https://oauth2.googleapis.com/token',
    client_id=os.environ['GOOGLE_PERSONAL_CLIENT_ID'],
    client_secret=os.environ['GOOGLE_PERSONAL_CLIENT_SECRET'],
)
creds.refresh(AuthRequest())
session = AuthorizedSession(creds)
GMAIL = 'https://gmail.googleapis.com/gmail/v1/users/me'

def api_get(url, params=None):
    r = session.get(url, params=params, timeout=30)
    r.raise_for_status()
    return r.json()

def safe(s):
    if not s:
        return ''
    return s.encode('ascii', 'replace').decode()

def get_header(headers, name):
    for h in headers:
        if h['name'].lower() == name.lower():
            return h['value']
    return ''

def format_size(size_bytes):
    if not size_bytes:
        return '?'
    size_bytes = int(size_bytes)
    if size_bytes >= 1048576:
        return f"{size_bytes/1048576:.1f}MB"
    elif size_bytes >= 1024:
        return f"{size_bytes/1024:.0f}KB"
    return f"{size_bytes}B"

def run_search(query, limit=20, label=''):
    print(f"\n{'='*90}")
    print(f"SEARCH: {safe(query)}")
    if label:
        print(f"  [{safe(label)}]")
    print(f"  Limit: {limit}")
    print('-'*90)

    messages = []
    params = {'q': query, 'maxResults': min(limit, 100)}
    try:
        data = api_get(f'{GMAIL}/messages', params=params)
    except Exception as e:
        print(f"  ERROR: {safe(str(e))}")
        return

    msgs = data.get('messages', [])
    total_estimate = data.get('resultSizeEstimate', 0)
    print(f"  Results found (estimate): {total_estimate}")
    print(f"  Fetching details for {min(len(msgs), limit)} messages...")
    print()

    if not msgs:
        print("  (no results)")
        return

    count = 0
    for m in msgs[:limit]:
        try:
            detail = api_get(f'{GMAIL}/messages/{m["id"]}', params={'format': 'metadata', 'metadataHeaders': ['From', 'Subject', 'Date']})
            headers = detail.get('payload', {}).get('headers', [])
            frm = get_header(headers, 'From')[:35]
            subj = get_header(headers, 'Subject')[:60]
            date = get_header(headers, 'Date')[:25]
            size = format_size(detail.get('sizeEstimate', 0))
            count += 1
            print(f"  {count:2d}. {safe(date):25s} | {safe(frm):35s} | {safe(subj):60s} | {size}")
            # Small delay to avoid rate limits
            if count % 20 == 0:
                time.sleep(0.5)
        except Exception as e:
            print(f"  ERR fetching {m['id']}: {safe(str(e))}")

    print(f"\n  Total shown: {count}")


def main():
    print("GMAIL PERSONAL/IMPORTANT EMAIL SCAN")
    print(f"Account: get.guneet@gmail.com")
    print(f"{'='*90}")

    # ---- SECTION 1: Emails from contacts (non-commercial) ----
    print("\n\n>>> SECTION 1: EMAILS FROM CONTACTS (NON-COMMERCIAL, LARGE) <<<")

    run_search(
        'from:gmail.com -from:get.guneet@gmail.com -from:noreply -from:no-reply -from:notifications -from:mailer -from:alerts larger:1M',
        limit=50, label='Gmail contacts, >1MB'
    )
    run_search(
        'from:yahoo.com -from:noreply -from:no-reply larger:1M',
        limit=30, label='Yahoo contacts, >1MB'
    )
    run_search(
        'from:yahoo.co.in -from:noreply larger:1M',
        limit=30, label='Yahoo India contacts, >1MB'
    )
    run_search(
        'from:hotmail.com OR from:outlook.com -from:noreply larger:1M',
        limit=30, label='Hotmail/Outlook contacts, >1MB'
    )

    # ---- SECTION 2: Personal milestone searches ----
    print("\n\n>>> SECTION 2: PERSONAL MILESTONE SEARCHES <<<")

    run_search(
        'subject:(congratulations OR congratulate OR birthday OR anniversary OR wedding OR engaged)',
        limit=20, label='Congrats/Birthday/Wedding/Anniversary'
    )
    run_search(
        'subject:(graduation OR convocation OR farewell OR reunion)',
        limit=20, label='Graduation/Farewell/Reunion'
    )
    run_search(
        'subject:(trip OR travel OR itinerary OR booking confirmation) -from:goibibo -from:makemytrip -from:cleartrip -from:yatra -from:ixigo',
        limit=20, label='Travel/Trips (excluding OTAs)'
    )
    run_search(
        'subject:(offer letter OR joining OR appointment letter OR resignation)',
        limit=20, label='Job Offer/Joining/Resignation'
    )
    run_search(
        'subject:(admission OR enrolled OR accepted)',
        limit=20, label='Admission/Enrollment'
    )
    run_search(
        'subject:(delivery OR delivered) (car OR bike OR house OR flat OR apartment)',
        limit=20, label='Big Delivery (car/bike/house)'
    )
    run_search(
        'subject:(birth OR baby OR newborn)',
        limit=20, label='Birth/Baby'
    )
    run_search(
        'subject:(thank you OR thanks) -category:promotions -category:updates',
        limit=30, label='Personal Thank Yous'
    )

    # ---- SECTION 3: Family-name senders ----
    print("\n\n>>> SECTION 3: FAMILY/KNOWN PERSONAL SENDERS <<<")

    run_search('from:bachanst', limit=20, label='Gurbachan Singh Kant')
    run_search('from:mr.rohitpandeyof', limit=20, label='Rohit Pandey')
    run_search('from:shreyakhandelwal', limit=20, label='Shreya Khandelwal')

    print("\n\n" + "="*90)
    print("SCAN COMPLETE")
    print("="*90)


if __name__ == '__main__':
    main()
