"""
Fetches GOOGLE_GENERAL_CLIENT_ID and GOOGLE_GENERAL_CLIENT_SECRET from Wiom Secrets API
and appends them to C:\\credentials\\.env
"""
import os
import requests

# Read the temp API token
token_path = os.path.join(os.path.expanduser('~'), 'Downloads', 'wsec_tmp.txt')
if not os.path.exists(token_path):
    raise FileNotFoundError(
        f"Temp token file not found at {token_path}. "
        "Please ensure the download from the browser completed."
    )

with open(token_path, 'r') as f:
    api_token = f.read().strip()

if not api_token.startswith('wsec_'):
    raise ValueError("Invalid API token format")

BASE_URL = 'https://secrets.guneetsk.com/api/v1/secrets'
HEADERS = {'Authorization': f'Bearer {api_token}'}
ENV_PATH = r'C:\credentials\.env'

# Fetch both secrets
print("Fetching GOOGLE_GENERAL_CLIENT_ID...")
r1 = requests.get(f'{BASE_URL}/GOOGLE_GENERAL_CLIENT_ID/value', headers=HEADERS)
r1.raise_for_status()
client_id = r1.json() if isinstance(r1.json(), str) else r1.json().get('value', '')

print("Fetching GOOGLE_GENERAL_CLIENT_SECRET...")
r2 = requests.get(f'{BASE_URL}/GOOGLE_GENERAL_CLIENT_SECRET/value', headers=HEADERS)
r2.raise_for_status()
client_secret = r2.json() if isinstance(r2.json(), str) else r2.json().get('value', '')

if not client_id or not client_secret:
    raise ValueError("One or both secrets returned empty values")

print(f"Client ID loaded: OK (length={len(client_id)})")
print(f"Client Secret loaded: OK (length={len(client_secret)})")

# Read existing .env to check if keys already exist
existing_content = ''
if os.path.exists(ENV_PATH):
    with open(ENV_PATH, 'r') as f:
        existing_content = f.read()

# Append or update
lines_to_add = []
if 'GOOGLE_GENERAL_CLIENT_ID' not in existing_content:
    lines_to_add.append(f'GOOGLE_GENERAL_CLIENT_ID={client_id}')
else:
    # Update existing value
    new_lines = []
    for line in existing_content.splitlines():
        if line.startswith('GOOGLE_GENERAL_CLIENT_ID='):
            new_lines.append(f'GOOGLE_GENERAL_CLIENT_ID={client_id}')
        else:
            new_lines.append(line)
    existing_content = '\n'.join(new_lines)

if 'GOOGLE_GENERAL_CLIENT_SECRET' not in existing_content:
    lines_to_add.append(f'GOOGLE_GENERAL_CLIENT_SECRET={client_secret}')
else:
    new_lines = []
    for line in existing_content.splitlines():
        if line.startswith('GOOGLE_GENERAL_CLIENT_SECRET='):
            new_lines.append(f'GOOGLE_GENERAL_CLIENT_SECRET={client_secret}')
        else:
            new_lines.append(line)
    existing_content = '\n'.join(new_lines)

with open(ENV_PATH, 'w') as f:
    f.write(existing_content.rstrip('\n') + '\n')
    if lines_to_add:
        f.write('\n# Google Docs API\n')
        for line in lines_to_add:
            f.write(line + '\n')

print(f"Credentials written to {ENV_PATH}")

# Clean up temp token file
os.remove(token_path)
print("Temp token file cleaned up.")
print("Done!")
