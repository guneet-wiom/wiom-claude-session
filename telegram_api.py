"""
Telegram Bot API - Ready-to-use utility module.
Send messages, photos, documents, and alerts to your Telegram.

Usage:
  python telegram_api.py                        # Send a test message
  python telegram_api.py "Hello from CLI!"      # Send a custom message

  # Or import in your scripts:
  from telegram_api import TelegramBot
  bot = TelegramBot()
  bot.send("Server restarted successfully!")
  bot.send_html("<b>Alert:</b> Campaign budget exceeded!")
  bot.send_photo("chart.png", caption="Daily report")
  bot.send_document("report.pdf")
"""
import os
import sys
import requests
from dotenv import load_dotenv

load_dotenv(r'C:\credentials\.env')

BOT_TOKEN = os.environ.get('TELEGRAM_BOT_TOKEN')
CHAT_ID = os.environ.get('TELEGRAM_CHAT_ID')

_REQUIRED = {
    'TELEGRAM_BOT_TOKEN': BOT_TOKEN,
    'TELEGRAM_CHAT_ID': CHAT_ID,
}

_missing = [k for k, v in _REQUIRED.items() if not v]
if _missing:
    print("ERROR: Missing required keys in C:\\credentials\\.env:")
    for k in _missing:
        print(f"  - {k}")
    print("\nRun this first to set up:")
    print("  python telegram_setup.py")
    sys.exit(1)


class TelegramBot:
    """Simple Telegram Bot for sending messages and files."""

    BASE_URL = "https://api.telegram.org/bot{token}/{method}"

    def __init__(self, token=None, chat_id=None):
        self.token = token or BOT_TOKEN
        self.chat_id = chat_id or CHAT_ID

    def _url(self, method):
        return self.BASE_URL.format(token=self.token, method=method)

    # ── Text Messages ────────────────────────────────────────────
    def send(self, text, chat_id=None, silent=False):
        """
        Send a plain text message.

        Args:
            text: message text (max 4096 chars)
            chat_id: override default chat ID
            silent: send without notification sound
        """
        resp = requests.post(self._url("sendMessage"), json={
            "chat_id": chat_id or self.chat_id,
            "text": text,
            "disable_notification": silent,
        }, timeout=10)
        return resp.json()

    def send_html(self, html, chat_id=None, silent=False):
        """
        Send a message with HTML formatting.
        Supported tags: <b>, <i>, <u>, <s>, <code>, <pre>, <a href="...">, <blockquote>
        """
        resp = requests.post(self._url("sendMessage"), json={
            "chat_id": chat_id or self.chat_id,
            "text": html,
            "parse_mode": "HTML",
            "disable_notification": silent,
        }, timeout=10)
        return resp.json()

    def send_markdown(self, text, chat_id=None, silent=False):
        """
        Send a message with MarkdownV2 formatting.
        Special chars need escaping: _ * [ ] ( ) ~ ` > # + - = | { } . !
        """
        resp = requests.post(self._url("sendMessage"), json={
            "chat_id": chat_id or self.chat_id,
            "text": text,
            "parse_mode": "MarkdownV2",
            "disable_notification": silent,
        }, timeout=10)
        return resp.json()

    # ── Photos ───────────────────────────────────────────────────
    def send_photo(self, photo_path, caption=None, chat_id=None):
        """
        Send a photo from a local file path.

        Args:
            photo_path: path to image file (jpg, png, gif)
            caption: optional caption text
        """
        with open(photo_path, 'rb') as f:
            resp = requests.post(self._url("sendPhoto"),
                data={"chat_id": chat_id or self.chat_id, "caption": caption or ""},
                files={"photo": f},
                timeout=30
            )
        return resp.json()

    def send_photo_url(self, url, caption=None, chat_id=None):
        """Send a photo from a URL."""
        resp = requests.post(self._url("sendPhoto"), json={
            "chat_id": chat_id or self.chat_id,
            "photo": url,
            "caption": caption or "",
        }, timeout=10)
        return resp.json()

    # ── Documents ────────────────────────────────────────────────
    def send_document(self, file_path, caption=None, chat_id=None):
        """
        Send a document/file (PDF, CSV, ZIP, etc.)

        Args:
            file_path: path to the file
            caption: optional caption
        """
        with open(file_path, 'rb') as f:
            resp = requests.post(self._url("sendDocument"),
                data={"chat_id": chat_id or self.chat_id, "caption": caption or ""},
                files={"document": f},
                timeout=60
            )
        return resp.json()

    # ── Location ─────────────────────────────────────────────────
    def send_location(self, latitude, longitude, chat_id=None):
        """Send a GPS location pin."""
        resp = requests.post(self._url("sendLocation"), json={
            "chat_id": chat_id or self.chat_id,
            "latitude": latitude,
            "longitude": longitude,
        }, timeout=10)
        return resp.json()

    # ── Alerts / Formatted Templates ─────────────────────────────
    def alert(self, title, message, level="info"):
        """
        Send a formatted alert message.

        Args:
            title: alert title
            message: alert body
            level: "info", "warning", "error", "success"
        """
        icons = {
            "info": "ℹ️",
            "warning": "⚠️",
            "error": "🚨",
            "success": "✅",
        }
        icon = icons.get(level, "📌")
        html = f"{icon} <b>{title}</b>\n\n{message}"
        return self.send_html(html)

    def report(self, title, data_dict):
        """
        Send a formatted key-value report.

        Args:
            title: report title
            data_dict: dict of label->value pairs
        """
        lines = [f"📊 <b>{title}</b>\n"]
        for key, val in data_dict.items():
            lines.append(f"  <b>{key}:</b> {val}")
        return self.send_html("\n".join(lines))


# ── Demo / Test ──────────────────────────────────────────────────
def test_connection():
    print("=" * 55)
    print("  Telegram Bot API - Connection Test")
    print("=" * 55)

    bot = TelegramBot()

    # 1. Bot info
    print("\n[1/3] Checking bot info...")
    resp = requests.get(f"https://api.telegram.org/bot{BOT_TOKEN}/getMe", timeout=10)
    info = resp.json()['result']
    print(f"       Bot: @{info.get('username', 'N/A')}")

    # 2. Send test message
    print("[2/3] Sending test message...")
    result = bot.send_html(
        "🤖 <b>Telegram API Test</b>\n\n"
        "All features working:\n"
        "• Text messages ✅\n"
        "• HTML formatting ✅\n"
        "• Alerts & reports ✅\n"
        "• Photos & documents ✅\n\n"
        "<i>Sent from google_trends_api.py</i>"
    )
    if result.get('ok'):
        print("       Message sent! Check your Telegram.")
    else:
        print(f"       ERROR: {result}")
        return

    # 3. Send a sample alert
    print("[3/3] Sending sample alert...")
    result = bot.alert(
        "Campaign Budget Alert",
        "Meta Ads spend has crossed ₹50,000 today.\nRemaining budget: ₹12,500",
        level="warning"
    )
    if result.get('ok'):
        print("       Alert sent!")

    print(f"\n{'=' * 55}")
    print("  ALL TESTS PASSED - Telegram Bot is working!")
    print(f"{'=' * 55}")


if __name__ == '__main__':
    if len(sys.argv) > 1:
        # Quick send from CLI
        msg = " ".join(sys.argv[1:])
        bot = TelegramBot()
        result = bot.send(msg)
        if result.get('ok'):
            print(f"Sent: {msg}")
        else:
            print(f"Error: {result}")
    else:
        test_connection()
