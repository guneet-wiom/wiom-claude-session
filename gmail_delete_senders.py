"""
Delete (trash) emails from specified senders on get.guneet@gmail.com.
Moves to Trash (recoverable for 30 days).
"""

import os
import sys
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


def api_post(url, json_body=None, retries=3):
    import time
    for attempt in range(retries):
        try:
            r = session.post(url, json=json_body, timeout=60)
            r.raise_for_status()
            return r.json() if r.content else None
        except Exception as e:
            if attempt < retries - 1:
                wait = 5 * (attempt + 1)
                print(f"    Retry {attempt+1} after error: {e.__class__.__name__}. Waiting {wait}s...", flush=True)
                time.sleep(wait)
            else:
                raise


def search_ids(query):
    ids = []
    page_token = None
    while True:
        params = {'q': query, 'maxResults': 500}
        if page_token:
            params['pageToken'] = page_token
        data = api_get(f'{GMAIL}/messages', params)
        msgs = data.get('messages', [])
        ids.extend(m['id'] for m in msgs)
        page_token = data.get('nextPageToken')
        if not page_token:
            break
    return ids


def trash_messages(ids):
    """Move messages to trash in batches of 200."""
    import time
    total = 0
    for i in range(0, len(ids), 200):
        batch = ids[i:i+200]
        api_post(f'{GMAIL}/messages/batchModify', {
            'ids': batch,
            'addLabelIds': ['TRASH'],
            'removeLabelIds': ['INBOX'],
        })
        total += len(batch)
        print(f"    Trashed {total}/{len(ids)}...", flush=True)
    return total


SENDERS = [
    ('quora.com', 'from:quora.com -in:trash'),
    ('glassdoor.com', 'from:glassdoor.com OR from:glassdoor.co.in -in:trash'),
    ('spotify.com', 'from:spotify.com -in:trash'),
    ('facebook/instagram', 'from:facebookmail.com OR from:facebook.com OR from:instagram.com -in:trash'),
    ('nykaa.com', 'from:nykaa.com -in:trash'),
    ('lenskart.com', 'from:lenskart.com -in:trash'),
    ('nobroker.com', 'from:nobroker.com OR from:nobroker.in -in:trash'),
    ('policybazaar.com', 'from:policybazaar.com -in:trash'),
]

grand_total = 0

print("=" * 60)
print("GMAIL CLEANUP - Moving to Trash")
print("=" * 60)

for name, query in SENDERS:
    print(f"\n  {name}:", flush=True)
    ids = search_ids(query)
    count = len(ids)
    print(f"    Found: {count} emails", flush=True)
    if count > 0:
        trash_messages(ids)
        grand_total += count

print(f"\n{'=' * 60}")
print(f"DONE. Total trashed: {grand_total} emails")
print(f"Emails are in Trash (auto-deleted after 30 days).")
print(f"{'=' * 60}")
