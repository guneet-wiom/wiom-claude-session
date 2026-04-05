"""
Google OAuth setup for get.guneet@gmail.com (personal account).
Generates a refresh token with FULL ACCESS to all Google Workspace APIs.
Prints the token to console — user must manually add it to C:\credentials\.env
"""
import os
from dotenv import load_dotenv
from google_auth_oauthlib.flow import InstalledAppFlow

load_dotenv(r'C:\credentials\.env')

CLIENT_ID = os.environ.get('GOOGLE_PERSONAL_CLIENT_ID')
CLIENT_SECRET = os.environ.get('GOOGLE_PERSONAL_CLIENT_SECRET')

if not CLIENT_ID or not CLIENT_SECRET:
    raise RuntimeError(
        "Missing GOOGLE_PERSONAL_CLIENT_ID or GOOGLE_PERSONAL_CLIENT_SECRET in C:\\credentials\\.env"
    )

print(f"Client ID loaded: OK (length={len(CLIENT_ID)})")
print(f"Client Secret loaded: OK (length={len(CLIENT_SECRET)})")

# Full access scopes for all personal Google Workspace APIs
SCOPES = [
    'https://mail.google.com/',                                  # Gmail full access
    'https://www.googleapis.com/auth/drive',                     # Drive full access
    'https://www.googleapis.com/auth/calendar',                  # Calendar full access
    'https://www.googleapis.com/auth/spreadsheets',              # Sheets full access
    'https://www.googleapis.com/auth/documents',                 # Docs full access
    'https://www.googleapis.com/auth/presentations',             # Slides full access
    'https://www.googleapis.com/auth/contacts',                  # People/Contacts full access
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
print("IMPORTANT: Sign in with get.guneet@gmail.com (personal account)\n")

flow = InstalledAppFlow.from_client_config(client_config, SCOPES)
creds = flow.run_local_server(port=8095, prompt='consent', access_type='offline')

refresh_token = creds.refresh_token

if refresh_token:
    env_path = r'C:\credentials\.env'
    with open(env_path, 'r') as f:
        content = f.read()

    if 'GOOGLE_PERSONAL_REFRESH_TOKEN=' in content:
        lines = content.splitlines()
        new_lines = []
        for line in lines:
            if line.startswith('GOOGLE_PERSONAL_REFRESH_TOKEN='):
                new_lines.append(f'GOOGLE_PERSONAL_REFRESH_TOKEN={refresh_token}')
            else:
                new_lines.append(line)
        with open(env_path, 'w') as f:
            f.write('\n'.join(new_lines) + '\n')
    else:
        with open(env_path, 'a') as f:
            f.write(f'GOOGLE_PERSONAL_REFRESH_TOKEN={refresh_token}\n')

    print("\n" + "=" * 60)
    print("SUCCESS! Refresh token saved to C:\\credentials\\.env")
    print("=" * 60)
else:
    print("ERROR: No refresh token received. Try again with a fresh consent.")
