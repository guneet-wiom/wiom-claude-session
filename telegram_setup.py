"""
Telegram Bot - One-time setup.
Run this AFTER you've created a bot with @BotFather and sent it a message.

Steps:
  1. Add your bot token to C:\credentials\.env:
     TELEGRAM_BOT_TOKEN=your_token_here
  2. Open your bot in Telegram and send it any message (e.g. "hello")
  3. Run this script — it will auto-detect your chat ID and save it

Usage:
  python telegram_setup.py
"""
import os
import sys
import requests
from dotenv import load_dotenv

load_dotenv(r'C:\credentials\.env')

BOT_TOKEN = os.environ.get('TELEGRAM_BOT_TOKEN')

if not BOT_TOKEN:
    print("=" * 55)
    print("  SETUP REQUIRED")
    print("=" * 55)
    print()
    print("1. Create a bot with @BotFather on Telegram")
    print("2. Copy the bot token")
    print("3. Add this line to C:\\credentials\\.env:")
    print()
    print("   TELEGRAM_BOT_TOKEN=your_token_here")
    print()
    print("4. Send your bot a message in Telegram (e.g. 'hello')")
    print("5. Run this script again")
    sys.exit(1)

print("Bot token loaded: OK")
print()

# Verify the token works
print("[1/3] Verifying bot token...")
resp = requests.get(f"https://api.telegram.org/bot{BOT_TOKEN}/getMe", timeout=10)
if resp.status_code != 200 or not resp.json().get('ok'):
    print(f"ERROR: Invalid bot token. Response: {resp.text}")
    sys.exit(1)

bot_info = resp.json()['result']
print(f"       Bot name: {bot_info['first_name']}")
print(f"       Username: @{bot_info.get('username', 'N/A')}")

# Get chat ID from latest message
print("[2/3] Detecting your chat ID...")
resp = requests.get(f"https://api.telegram.org/bot{BOT_TOKEN}/getUpdates", timeout=10)
if resp.status_code != 200 or not resp.json().get('ok'):
    print(f"ERROR: Could not get updates. Response: {resp.text}")
    sys.exit(1)

updates = resp.json()['result']
if not updates:
    print()
    print("ERROR: No messages found!")
    print("Make sure you've sent a message to your bot in Telegram first.")
    print("Open your bot and send 'hello', then run this script again.")
    sys.exit(1)

# Get the most recent message's chat ID
chat = updates[-1]['message']['chat']
chat_id = chat['id']
first_name = chat.get('first_name', '')
last_name = chat.get('last_name', '')
print(f"       Found: {first_name} {last_name} (chat_id: {chat_id})")

# Save chat ID to .env
print("[3/3] Saving chat ID to .env...")
env_path = r'C:\credentials\.env'
with open(env_path, 'r') as f:
    content = f.read()

if 'TELEGRAM_CHAT_ID' in content:
    lines = content.splitlines()
    new_lines = []
    for line in lines:
        if line.startswith('TELEGRAM_CHAT_ID='):
            new_lines.append(f'TELEGRAM_CHAT_ID={chat_id}')
        else:
            new_lines.append(line)
    with open(env_path, 'w') as f:
        f.write('\n'.join(new_lines) + '\n')
else:
    with open(env_path, 'a') as f:
        f.write(f'TELEGRAM_CHAT_ID={chat_id}\n')

print(f"       Saved TELEGRAM_CHAT_ID={chat_id}")

# Send a test message
print()
print("Sending test message...")
test_msg = "✅ Telegram Bot connected successfully!\n\nYou'll receive alerts and notifications here."
resp = requests.post(
    f"https://api.telegram.org/bot{BOT_TOKEN}/sendMessage",
    json={"chat_id": chat_id, "text": test_msg, "parse_mode": "HTML"},
    timeout=10
)
if resp.status_code == 200 and resp.json().get('ok'):
    print("Test message sent! Check your Telegram.")
else:
    print(f"WARNING: Test message failed: {resp.text}")

print()
print("=" * 55)
print("  SETUP COMPLETE!")
print("=" * 55)
print(f"  Bot: @{bot_info.get('username', 'N/A')}")
print(f"  Chat ID: {chat_id}")
print(f"  You can now use telegram_api.py to send messages.")
print("=" * 55)
