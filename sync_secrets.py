"""
Sync secrets from Wiom Secrets (secrets.guneetsk.com) to C:\\credentials\\.env

Run this anytime you add/update a secret on secrets.guneetsk.com.
It pulls all your secrets and merges them into your local .env file
without touching existing non-secret config values.

Usage:
  python sync_secrets.py                  # Sync all secrets
  python sync_secrets.py --list           # Just list available secrets (no values)
  python sync_secrets.py --keys KEY1 KEY2 # Sync only specific keys

Auth:
  On first run, opens browser for Google SSO.
  Token is cached for 24 hours at ~/.wiom-secrets/sync-token.json

NOTE: This script handles secret values in memory only for the purpose
of writing them to the local .env file. Values are never printed or logged.
"""
import os
import sys
import json
import time
import http.server
import threading
import webbrowser
import secrets as secrets_module
from pathlib import Path
from urllib.parse import urlparse, parse_qs

try:
    import requests
except ImportError:
    print("Installing requests...")
    os.system(f"{sys.executable} -m pip install requests -q")
    import requests

# ── Config ───────────────────────────────────────────────────────
SECRETS_SERVER = "https://secrets.guneetsk.com"
ENV_PATH = r"C:\credentials\.env"
TOKEN_DIR = Path.home() / ".wiom-secrets"
TOKEN_FILE = TOKEN_DIR / "sync-token.json"
AUTH_TIMEOUT = 180  # seconds


# ── Token Cache ──────────────────────────────────────────────────
def load_cached_token():
    """Load cached auth token if valid."""
    try:
        if not TOKEN_FILE.exists():
            return None
        data = json.loads(TOKEN_FILE.read_text())
        if not data.get("token", "").startswith("wsec_"):
            return None
        from datetime import datetime
        expires = datetime.fromisoformat(data.get("expiresAt", "2000-01-01"))
        if expires.timestamp() - 300 < time.time():
            return None
        return data["token"]
    except Exception:
        return None


def save_cached_token(token):
    """Cache token for 24 hours."""
    try:
        TOKEN_DIR.mkdir(parents=True, exist_ok=True)
        from datetime import datetime, timedelta
        data = {
            "token": token,
            "serverUrl": SECRETS_SERVER,
            "expiresAt": (datetime.now() + timedelta(hours=24)).isoformat(),
        }
        TOKEN_FILE.write_text(json.dumps(data, indent=2))
    except Exception as e:
        print(f"  Warning: could not cache token: {e}")


# ── Browser Auth ─────────────────────────────────────────────────
def authenticate_via_browser():
    """Open browser for Google SSO, capture token via local callback."""
    state = secrets_module.token_hex(16)
    token_result = {"token": None}

    class CallbackHandler(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            parsed = urlparse(self.path)
            if parsed.path != "/callback":
                self.send_response(404)
                self.end_headers()
                return

            params = parse_qs(parsed.query)
            received_state = params.get("state", [None])[0]
            received_token = params.get("token", [None])[0]

            if received_state != state:
                self.send_response(400)
                self.send_header("Content-Type", "text/html")
                self.end_headers()
                self.wfile.write(b"<h1>Auth failed: invalid state</h1>")
                return

            if not received_token or not received_token.startswith("wsec_"):
                self.send_response(400)
                self.send_header("Content-Type", "text/html")
                self.end_headers()
                self.wfile.write(b"<h1>Auth failed: no token</h1>")
                return

            token_result["token"] = received_token
            self.send_response(200)
            self.send_header("Content-Type", "text/html")
            self.end_headers()
            self.wfile.write(b"<h1>Authenticated! You can close this tab.</h1>")

        def log_message(self, format, *args):
            pass  # Suppress request logging

    server = http.server.HTTPServer(("127.0.0.1", 0), CallbackHandler)
    port = server.server_address[1]

    auth_url = f"{SECRETS_SERVER}/auth/mcp?callback_port={port}&state={state}"
    print(f"  Opening browser for authentication...")
    print(f"  If it doesn't open, visit: {auth_url}")

    # Use Windows 'start' command as webbrowser.open may not work from all shells
    import subprocess
    try:
        subprocess.Popen(['cmd', '/c', 'start', '', auth_url],
                         stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    except Exception:
        webbrowser.open(auth_url)

    # Wait for callback
    server.timeout = AUTH_TIMEOUT
    start = time.time()
    while not token_result["token"] and (time.time() - start) < AUTH_TIMEOUT:
        server.handle_request()

    server.server_close()

    if not token_result["token"]:
        print("ERROR: Authentication timed out.")
        sys.exit(1)

    save_cached_token(token_result["token"])
    return token_result["token"]


# ── API Calls ────────────────────────────────────────────────────
def get_token():
    """Get a valid auth token (cached or fresh)."""
    token = load_cached_token()
    if token:
        # Verify it still works
        resp = requests.get(
            f"{SECRETS_SERVER}/api/secrets",
            headers={"Authorization": f"Bearer {token}"},
            timeout=10,
        )
        if resp.status_code == 200:
            return token

    return authenticate_via_browser()


def list_secrets(token):
    """List all available secret names."""
    resp = requests.get(
        f"{SECRETS_SERVER}/api/secrets",
        headers={"Authorization": f"Bearer {token}"},
        timeout=10,
    )
    resp.raise_for_status()
    return resp.json()


def get_secret_value(token, secret_name):
    """Fetch a single secret value."""
    resp = requests.get(
        f"{SECRETS_SERVER}/api/secrets/{secret_name}",
        headers={"Authorization": f"Bearer {token}"},
        timeout=10,
    )
    resp.raise_for_status()
    data = resp.json()
    return data.get("value") or data.get("secret", {}).get("value")


# ── .env File Operations ─────────────────────────────────────────
def read_env_file():
    """Read existing .env file into an ordered list of (key, value, is_comment) tuples."""
    entries = []
    if not os.path.exists(ENV_PATH):
        return entries
    with open(ENV_PATH, "r") as f:
        for line in f:
            stripped = line.strip()
            if not stripped or stripped.startswith("#"):
                entries.append((None, stripped, True))
            elif "=" in stripped:
                key, _, value = stripped.partition("=")
                entries.append((key.strip(), value.strip(), False))
            else:
                entries.append((None, stripped, True))
    return entries


def write_env_file(entries):
    """Write entries back to .env file."""
    os.makedirs(os.path.dirname(ENV_PATH), exist_ok=True)
    lines = []
    for key, value, is_comment in entries:
        if is_comment:
            lines.append(value)
        else:
            lines.append(f"{key}={value}")
    with open(ENV_PATH, "w") as f:
        f.write("\n".join(lines) + "\n")


def merge_secrets_into_env(secret_dict):
    """
    Merge fetched secrets into .env file.
    Updates existing keys, appends new ones under a '# Wiom Secrets' section.
    """
    entries = read_env_file()
    existing_keys = {e[0] for e in entries if not e[2]}
    updated = set()

    # Update existing entries
    new_entries = []
    for key, value, is_comment in entries:
        if not is_comment and key in secret_dict:
            new_entries.append((key, secret_dict[key], False))
            updated.add(key)
        else:
            new_entries.append((key, value, is_comment))

    # Append new secrets
    new_keys = set(secret_dict.keys()) - updated
    if new_keys:
        # Check if we already have a "Wiom Secrets" section header
        has_header = any(
            "wiom secrets" in (v or "").lower()
            for _, v, is_c in new_entries
            if is_c
        )
        if not has_header:
            new_entries.append((None, "", True))
            new_entries.append((None, "# Synced from Wiom Secrets", True))

        for key in sorted(new_keys):
            new_entries.append((key, secret_dict[key], False))

    write_env_file(new_entries)
    return updated, new_keys


# ── Main ─────────────────────────────────────────────────────────
def main():
    args = sys.argv[1:]

    print("=" * 55)
    print("  Wiom Secrets -> .env Sync")
    print("=" * 55)

    # Authenticate
    print("\n[1/3] Authenticating...")
    token = get_token()
    print("       Authenticated OK")

    # List available secrets
    print("[2/3] Fetching secret list...")
    all_secrets = list_secrets(token)

    if isinstance(all_secrets, dict) and "secrets" in all_secrets:
        all_secrets = all_secrets["secrets"]

    secret_names = [s["name"] if isinstance(s, dict) else s for s in all_secrets]
    print(f"       Found {len(secret_names)} secrets")

    # --list mode: just show names and exit
    if "--list" in args:
        print("\n  Available secrets:")
        for name in sorted(secret_names):
            meta = ""
            if isinstance(all_secrets[0], dict):
                s = next((s for s in all_secrets if s["name"] == name), {})
                stype = s.get("secret_type", "")
                desc = s.get("description", "")
                if stype:
                    meta += f" ({stype})"
                if desc:
                    meta += f" — {desc}"
            print(f"    {name}{meta}")
        return

    # Filter to specific keys if requested
    if "--keys" in args:
        idx = args.index("--keys")
        requested = args[idx + 1:]
        if not requested:
            print("ERROR: --keys requires at least one key name")
            sys.exit(1)
        missing = [k for k in requested if k not in secret_names]
        if missing:
            print(f"ERROR: These secrets don't exist: {', '.join(missing)}")
            print(f"Available: {', '.join(sorted(secret_names))}")
            sys.exit(1)
        secret_names = requested

    # Fetch and sync
    print(f"[3/3] Syncing {len(secret_names)} secrets to {ENV_PATH}...")
    secret_dict = {}
    for name in secret_names:
        try:
            value = get_secret_value(token, name)
            if value:
                secret_dict[name] = value
                print(f"       {name}: OK")
            else:
                print(f"       {name}: SKIPPED (empty value)")
        except Exception as e:
            print(f"       {name}: ERROR ({e})")

    if not secret_dict:
        print("\n  No secrets to sync.")
        return

    updated, new_keys = merge_secrets_into_env(secret_dict)

    print(f"\n{'=' * 55}")
    print(f"  SYNC COMPLETE")
    print(f"{'=' * 55}")
    if updated:
        print(f"  Updated: {len(updated)} keys")
    if new_keys:
        print(f"  Added:   {len(new_keys)} new keys")
    print(f"  File:    {ENV_PATH}")
    print(f"{'=' * 55}")


if __name__ == "__main__":
    main()
