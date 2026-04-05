"""
Google Slides API - One-time OAuth setup.
Generates a refresh token with Slides & Drive scopes.
Saves the refresh token to C:\credentials\.env as GOOGLE_GENERAL_REFRESH_TOKEN.

Prerequisites:
  1. Enable "Google Slides API" in your Google Cloud Console:
     https://console.cloud.google.com/apis/library/slides.googleapis.com
  2. Make sure GOOGLE_GENERAL_CLIENT_ID and GOOGLE_GENERAL_CLIENT_SECRET
     are set in C:\credentials\.env (reuses the same OAuth app).

Usage:
  python google_slides_auth.py
"""
import os
from dotenv import load_dotenv
from google_auth_oauthlib.flow import InstalledAppFlow

load_dotenv(r'C:\credentials\.env')

# Reuse the same OAuth client as Google Docs
CLIENT_ID = os.environ.get('GOOGLE_GENERAL_CLIENT_ID')
CLIENT_SECRET = os.environ.get('GOOGLE_GENERAL_CLIENT_SECRET')

if not CLIENT_ID or not CLIENT_SECRET:
    raise RuntimeError(
        "Missing GOOGLE_GENERAL_CLIENT_ID or GOOGLE_GENERAL_CLIENT_SECRET in C:\\credentials\\.env\n"
        "These are the same OAuth credentials used for Google Docs."
    )

print(f"Client ID loaded: OK (length={len(CLIENT_ID)})")
print(f"Client Secret loaded: OK (length={len(CLIENT_SECRET)})")

SCOPES = [
    'https://www.googleapis.com/auth/presentations',
    'https://www.googleapis.com/auth/drive',
]

client_config = {
    "installed": {
        "client_id": CLIENT_ID,
        "client_secret": CLIENT_SECRET,
        "auth_uri": "https://accounts.google.com/o/oauth2/auth",
        "token_uri": "https://oauth2.googleapis.com/token",
        "redirect_uris": ["http://localhost"],
    }
}

print("\nOpening browser for Google authorization...")
print("Please sign in and grant access to Google Slides & Drive.\n")

flow = InstalledAppFlow.from_client_config(client_config, SCOPES)
creds = flow.run_local_server(port=8091, prompt='consent', access_type='offline')

refresh_token = creds.refresh_token

if refresh_token:
    env_path = r'C:\credentials\.env'
    with open(env_path, 'r') as f:
        content = f.read()

    if 'GOOGLE_GENERAL_REFRESH_TOKEN' in content:
        # Replace existing token
        lines = content.splitlines()
        new_lines = []
        for line in lines:
            if line.startswith('GOOGLE_GENERAL_REFRESH_TOKEN='):
                new_lines.append(f'GOOGLE_GENERAL_REFRESH_TOKEN={refresh_token}')
            else:
                new_lines.append(line)
        with open(env_path, 'w') as f:
            f.write('\n'.join(new_lines) + '\n')
    else:
        # Append new token
        with open(env_path, 'a') as f:
            f.write(f'\n# Google Slides\nGOOGLE_GENERAL_REFRESH_TOKEN={refresh_token}\n')

    print("=" * 50)
    print("SUCCESS! Refresh token saved to C:\\credentials\\.env")
    print("Key: GOOGLE_GENERAL_REFRESH_TOKEN")
    print("=" * 50)
    print("\nYou can now use google_slides_api.py to interact with the Slides API.")
else:
    print("ERROR: No refresh token received.")
    print("Try again - make sure to click 'Allow' on the consent screen.")
