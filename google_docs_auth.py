"""
Google Docs API - One-time OAuth setup.
Generates a refresh token with Docs & Drive scopes.
Saves the refresh token to C:\\credentials\\.env as GOOGLE_GENERAL_REFRESH_TOKEN.
"""
import os
from dotenv import load_dotenv
from google_auth_oauthlib.flow import InstalledAppFlow

load_dotenv(r'C:\credentials\.env')

CLIENT_ID = os.environ.get('GOOGLE_GENERAL_CLIENT_ID')
CLIENT_SECRET = os.environ.get('GOOGLE_GENERAL_CLIENT_SECRET')

if not CLIENT_ID or not CLIENT_SECRET:
    raise RuntimeError(
        "Missing GOOGLE_GENERAL_CLIENT_ID or GOOGLE_GENERAL_CLIENT_SECRET in C:\\credentials\\.env"
    )

print(f"Client ID loaded: OK (length={len(CLIENT_ID)})")
print(f"Client Secret loaded: OK (length={len(CLIENT_SECRET)})")

SCOPES = [
    'https://www.googleapis.com/auth/documents',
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

print("Opening browser for Google authorization...")
print("Please sign in and grant access to Google Docs & Drive.\n")

flow = InstalledAppFlow.from_client_config(client_config, SCOPES)
creds = flow.run_local_server(port=8090, prompt='consent', access_type='offline')

refresh_token = creds.refresh_token

if refresh_token:
    # Append to .env
    env_path = r'C:\credentials\.env'
    with open(env_path, 'r') as f:
        content = f.read()

    if 'GOOGLE_GENERAL_REFRESH_TOKEN' in content:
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
        with open(env_path, 'a') as f:
            f.write(f'GOOGLE_GENERAL_REFRESH_TOKEN={refresh_token}\n')

    print("Refresh token saved to .env: OK")
    print("Google Docs API setup complete!")
else:
    print("ERROR: No refresh token received. Try again with a fresh consent.")
