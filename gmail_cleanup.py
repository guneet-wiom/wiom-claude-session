"""
Gmail Bulk Cleanup Script
Marks unread emails as read and archives them based on search queries.
"""

import os
import sys
import time
from dotenv import load_dotenv
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build

load_dotenv(r'C:\credentials\.env')

CLIENT_ID = os.environ.get('GOOGLE_GENERAL_CLIENT_ID')
CLIENT_SECRET = os.environ.get('GOOGLE_GENERAL_CLIENT_SECRET')
REFRESH_TOKEN = os.environ.get('GOOGLE_GENERAL_REFRESH_TOKEN')

if not all([CLIENT_ID, CLIENT_SECRET, REFRESH_TOKEN]):
    print("ERROR: Missing Google OAuth credentials in C:\\credentials\\.env")
    sys.exit(1)

creds = Credentials(
    token=None,
    refresh_token=REFRESH_TOKEN,
    token_uri='https://oauth2.googleapis.com/token',
    client_id=CLIENT_ID,
    client_secret=CLIENT_SECRET,
    scopes=['https://www.googleapis.com/auth/gmail.modify']
)

service = build('gmail', 'v1', credentials=creds)

# Search queries to clean up - order: biggest volume first
CLEANUP_QUERIES = [
    ('Calendar RSVPs', 'is:unread subject:"Declined:" OR subject:"Accepted:" OR subject:"Tentative:"'),
    ('Promotions', 'is:unread category:promotions'),
    ('Keka digests', 'is:unread from:no-reply@kekamail.com subject:"Daily Digest"'),
    ('Railway notifications', 'is:unread from:notify.railway.app OR from:news.railway.app'),
    ('Google Doc share requests', 'is:unread from:drive-shares-dm-noreply@google.com'),
    ('Meta/Facebook notifications', 'is:unread from:@facebook.com OR from:@facebookmail.com OR from:@business-updates.facebook.com'),
    ('Figma notifications', 'is:unread from:@email.figma.com'),
    ('Otter.ai invitations', 'is:unread from:@otter.ai'),
    ('Google Alerts', 'is:unread from:googlealerts-noreply@google.com'),
    ('Google Ads', 'is:unread from:ads-noreply@google.com OR from:ads-account-noreply@google.com'),
    ('LinkedIn notifications', 'is:unread from:@linkedin.com'),
    ('Slack email notifications', 'is:unread from:@slack.com'),
    ('Pluxee transactions', 'is:unread from:@pluxee.in OR from:pluxee'),
    ('GitHub notifications', 'is:unread from:@github.com'),
    ('Clockwise (dead service)', 'is:unread from:@getclockwise.com'),
    ('IMAX Alerts (personal)', 'is:unread from:alerts.guneet@gmail.com'),
    ('Plum insurance', 'is:unread from:@plumhq.com'),
    ('Glassdoor', 'is:unread from:@glassdoor.com'),
    ('Google Cloud newsletters', 'is:unread from:googlecloud@google.com'),
    ('Notion', 'is:unread from:@notion.so OR from:@hello.notion.so'),
    ('Newsletters (YourStory, Substack, etc)', 'is:unread from:yourstory.com OR from:substack.com OR from:reforge.com'),
    ('Google security alerts', 'is:unread from:no-reply@accounts.google.com'),
    ('Gemini meeting notes', 'is:unread from:gemini-notes@google.com'),
    ('Old emails 6+ months', 'is:unread older_than:6m'),

    # Pass 3 — added 2026-03-30
    ('Cold outreach', 'is:unread from:digitide.com OR from:bigsalesforge.com OR from:sendstowin.com OR from:hubspot.com OR from:gonexusinsight.com OR from:growta.info OR from:squadstack.com OR from:scryai.com OR from:viasat.com OR from:gocashfree.com OR from:eigroup.in OR from:codevyasa.xyz'),
    ('SaaS product notifications', 'is:unread from:engage.writer.com OR from:e.read.ai OR from:uxpilot.ai OR from:replit.com OR from:branch.io OR from:sgcms.com OR from:fireflies.ai'),
    ('Confluence/Atlassian digests', 'is:unread from:wiom.atlassian.net'),
    ('Microsoft security summaries', 'is:unread from:microsoft.com subject:"security summary"'),
    ('Balance confirmations (finance CC)', 'is:unread subject:"Balance Confirmation"'),
    ('Zoho Books bills forwarded', 'is:unread from:sender.zoho-books.in'),
    ('Google Doc comment notifications', 'is:unread from:docs.google.com OR from:comments-noreply@docs.google.com'),
    ('LeadSquared reminders', 'is:unread from:leadsquared.com'),
    ('Vendor emails (Apex/OOH/CreativeKea)', 'is:unread from:apexadvertising.co.in OR from:outofhomemediagroup.com OR from:creativekea.com'),
    ('Vendor invoices', 'is:unread subject:invoice'),
    ('Google misc (NotebookLM, shares, etc)', 'is:unread from:@google.com -from:ads- -from:alerts -from:cloud -from:accounts -from:gemini -from:drive-shares'),
    ('Keka (all non-digest)', 'is:unread from:kekamail.com'),
    ('Aasaanjobs (HR vendor CC)', 'is:unread from:aasaanjobs.com'),
    ('BigTree Resource (HR vendor CC)', 'is:unread from:bigtreeresource.com'),
    ('All unread older than 1 month', 'is:unread older_than:1m'),
]


def get_message_ids(query, max_results=500):
    """Fetch all message IDs matching a query, paginating."""
    ids = []
    page_token = None
    while True:
        result = service.users().messages().list(
            userId='me', q=query, maxResults=max_results, pageToken=page_token
        ).execute()
        messages = result.get('messages', [])
        ids.extend([m['id'] for m in messages])
        page_token = result.get('nextPageToken')
        if not page_token:
            break
    return ids


def batch_modify(message_ids, remove_labels, add_labels=None):
    """Batch modify messages - remove/add labels in chunks of 1000."""
    if not message_ids:
        return 0

    total = 0
    chunk_size = 1000  # Gmail API limit per batch
    for i in range(0, len(message_ids), chunk_size):
        chunk = message_ids[i:i + chunk_size]
        body = {
            'ids': chunk,
            'removeLabelIds': remove_labels,
        }
        if add_labels:
            body['addLabelIds'] = add_labels

        service.users().messages().batchModify(userId='me', body=body).execute()
        total += len(chunk)
        if i + chunk_size < len(message_ids):
            time.sleep(0.5)  # Rate limit courtesy

    return total


def main():
    grand_total = 0

    print("=" * 60)
    print("GMAIL BULK CLEANUP")
    print("=" * 60)
    print()

    for name, query in CLEANUP_QUERIES:
        print(f"[{name}]")
        print(f"  Query: {query}")

        try:
            ids = get_message_ids(query)
            count = len(ids)

            if count == 0:
                print(f"  -> No messages found. Skipping.")
                print()
                continue

            print(f"  -> Found {count} messages. Processing...")

            # Remove UNREAD and INBOX labels (mark read + archive)
            modified = batch_modify(ids, remove_labels=['UNREAD', 'INBOX'])
            grand_total += modified
            print(f"  -> Done! Marked {modified} as read + archived.")

        except Exception as e:
            print(f"  -> ERROR: {e}")

        print()
        time.sleep(0.3)  # Brief pause between queries

    print("=" * 60)
    print(f"TOTAL: {grand_total} emails marked as read and archived")
    print("=" * 60)


if __name__ == '__main__':
    main()
