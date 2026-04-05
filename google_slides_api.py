"""
Google Slides API - Ready-to-use connection module.
Authenticates and provides a Slides + Drive service object.

Usage:
  python google_slides_api.py              # Runs a quick connection test

  # Or import in your own scripts:
  from google_slides_api import get_slides_service, get_drive_service
  slides = get_slides_service()
  drive = get_drive_service()
"""
import os
import sys
from dotenv import load_dotenv
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build

load_dotenv(r'C:\credentials\.env')

# ── Credentials ──────────────────────────────────────────────────
CLIENT_ID = os.environ.get('GOOGLE_GENERAL_CLIENT_ID')
CLIENT_SECRET = os.environ.get('GOOGLE_GENERAL_CLIENT_SECRET')
REFRESH_TOKEN = os.environ.get('GOOGLE_GENERAL_REFRESH_TOKEN')

_REQUIRED = {
    'GOOGLE_GENERAL_CLIENT_ID': CLIENT_ID,
    'GOOGLE_GENERAL_CLIENT_SECRET': CLIENT_SECRET,
    'GOOGLE_GENERAL_REFRESH_TOKEN': REFRESH_TOKEN,
}

_missing = [k for k, v in _REQUIRED.items() if not v]
if _missing:
    print("ERROR: Missing required keys in C:\\credentials\\.env:")
    for k in _missing:
        print(f"  - {k}")
    if 'GOOGLE_GENERAL_REFRESH_TOKEN' in _missing:
        print("\nRun this first to generate the refresh token:")
        print("  python google_slides_auth.py")
    sys.exit(1)


# ── Service builders ─────────────────────────────────────────────
def _get_credentials():
    """Build OAuth2 credentials from env vars."""
    return Credentials(
        token=None,
        refresh_token=REFRESH_TOKEN,
        token_uri='https://oauth2.googleapis.com/token',
        client_id=CLIENT_ID,
        client_secret=CLIENT_SECRET,
        scopes=[
            'https://www.googleapis.com/auth/presentations',
            'https://www.googleapis.com/auth/drive',
        ]
    )


def get_slides_service():
    """Returns an authenticated Google Slides API v1 service."""
    return build('slides', 'v1', credentials=_get_credentials())


def get_drive_service():
    """Returns an authenticated Google Drive API v3 service."""
    return build('drive', 'v3', credentials=_get_credentials())


# ── Demo / Connection Test ───────────────────────────────────────
def test_connection():
    """Quick test: create a blank presentation, read it, then delete it."""
    print("=" * 55)
    print("  Google Slides API - Connection Test")
    print("=" * 55)

    # 1. Authenticate
    print("\n[1/4] Authenticating...")
    slides = get_slides_service()
    drive = get_drive_service()
    print("       Authenticated OK")

    # 2. Create a test presentation
    print("[2/4] Creating test presentation...")
    presentation = slides.presentations().create(
        body={'title': '_API_CONNECTION_TEST_ (safe to delete)'}
    ).execute()
    pres_id = presentation['presentationId']
    title = presentation['title']
    print(f"       Created: \"{title}\"")
    print(f"       ID: {pres_id}")

    # 3. Read it back
    print("[3/4] Reading presentation back...")
    pres = slides.presentations().get(presentationId=pres_id).execute()
    slide_count = len(pres.get('slides', []))
    page_size = pres.get('pageSize', {})
    width = page_size.get('width', {}).get('magnitude', 'N/A')
    height = page_size.get('height', {}).get('magnitude', 'N/A')
    print(f"       Title: {pres['title']}")
    print(f"       Slides: {slide_count}")
    print(f"       Page size: {width} x {height} EMU")

    # 4. Clean up - delete the test presentation
    print("[4/4] Cleaning up test presentation...")
    drive.files().delete(fileId=pres_id).execute()
    print("       Deleted test presentation")

    print("\n" + "=" * 55)
    print("  ALL TESTS PASSED - Google Slides API is working!")
    print("=" * 55)
    print(f"\nYou can now use this module in your scripts:")
    print(f"  from google_slides_api import get_slides_service")
    print(f"  slides = get_slides_service()")
    print(f"  slides.presentations().create(body={{...}}).execute()")


if __name__ == '__main__':
    test_connection()
