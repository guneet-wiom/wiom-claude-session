import os, sys, time
from collections import defaultdict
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
    for attempt in range(3):
        try:
            r = session.get(url, params=params, timeout=30)
            if r.status_code == 429:
                wait = 2 ** (attempt + 1)
                print(f"  [rate limited, waiting {wait}s]", flush=True)
                time.sleep(wait)
                continue
            r.raise_for_status()
            return r.json()
        except Exception as e:
            if attempt == 2:
                raise
            time.sleep(1)

def safe_str(s):
    if not s: return "(unknown)"
    return s.encode('ascii', 'replace').decode()

def search_ids(query, limit=None):
    ids = []
    page_token = None
    while True:
        params = {'q': query, 'maxResults': 500}
        if page_token: params['pageToken'] = page_token
        data = api_get(f'{GMAIL}/messages', params)
        msgs = data.get('messages', [])
        ids.extend(m['id'] for m in msgs)
        if limit and len(ids) >= limit:
            return ids[:limit]
        page_token = data.get('nextPageToken')
        if not page_token: break
    return ids

def count_query(query):
    return len(search_ids(query))

def get_subject(msg_id):
    data = api_get(f'{GMAIL}/messages/{msg_id}', params={'format': 'metadata', 'metadataHeaders': 'Subject'})
    headers = data.get('payload', {}).get('headers', [])
    for h in headers:
        if h['name'].lower() == 'subject':
            return safe_str(h['value'])
    return "(no subject)"

# ============================================================
# PART 1: Count emails from known commercial/bulk senders
# ============================================================
print("=" * 70)
print("PART 1: Email counts from known commercial/bulk senders")
print("=" * 70)

domains = [
    ("hdfclife.com", "from:hdfclife.com", "Insurance"),
    ("nsdl.com", "from:nsdl.com", "Financial/Demat"),
    ("axelia.in (Pharmeasy)", "from:axelia.in", "Pharmacy"),
    ("idfcfirstbank.com", "from:idfcfirstbank.com", "Banking"),
    ("agarwalpackers.com", "from:agarwalpackers.com", "Movers"),
    ("icicibank.com", "from:icicibank.com", "Banking"),
    ("acko.com", "from:acko.com", "Insurance"),
    ("kotak.com", "from:kotak.com", "Banking"),
    ("paytm.com", "from:paytm.com", "Payments"),
    ("wazirx.com", "from:wazirx.com", "Crypto"),
    ("swiggy", "from:swiggy.in OR from:swiggy.com", "Food Delivery"),
    ("zomato.com", "from:zomato.com", "Food Delivery"),
    ("flipkart.com", "from:flipkart.com", "E-commerce"),
    ("amazon", "from:amazon.in OR from:amazon.com", "E-commerce"),
    ("myntra.com", "from:myntra.com", "Fashion"),
    ("ajio.com", "from:ajio.com", "Fashion"),
    ("nykaa.com", "from:nykaa.com", "Beauty"),
    ("phonepe.com", "from:phonepe.com", "Payments"),
    ("gpay", "from:google subject:payment OR from:google subject:UPI", "Payments"),
    ("cred.club", "from:cred.club", "Finance"),
    ("urbancompany.com", "from:urbancompany.com", "Services"),
    ("bigbasket.com", "from:bigbasket.com", "Grocery"),
    ("blinkit/grofers", "from:blinkit.com OR from:grofers.com", "Grocery"),
    ("dunzo.com", "from:dunzo.com", "Delivery"),
    ("makemytrip.com", "from:makemytrip.com", "Travel"),
    ("goibibo.com", "from:goibibo.com", "Travel"),
    ("cleartrip.com", "from:cleartrip.com", "Travel"),
    ("ola", "from:ola.com OR from:olacabs.com", "Ride-hailing"),
    ("uber.com", "from:uber.com", "Ride-hailing"),
    ("rapido", "from:rapido.bike OR from:rapido.com", "Ride-hailing"),
    ("bookmyshow.com", "from:bookmyshow.com", "Entertainment"),
    ("hotstar/disney", "from:hotstar.com OR from:disney.com", "Streaming"),
    ("netflix.com", "from:netflix.com", "Streaming"),
    ("spotify.com", "from:spotify.com", "Streaming"),
    ("youtube.com", "from:youtube.com", "Social/Video"),
    ("linkedin.com", "from:linkedin.com", "Professional"),
    ("facebook", "from:facebook.com OR from:facebookmail.com", "Social"),
    ("instagram.com", "from:instagram.com", "Social"),
    ("twitter/x", "from:twitter.com OR from:x.com", "Social"),
    ("quora.com", "from:quora.com", "Social/Q&A"),
    ("medium.com", "from:medium.com", "Content"),
    ("glassdoor", "from:glassdoor.com OR from:glassdoor.co.in", "Jobs"),
    ("naukri.com", "from:naukri.com", "Jobs"),
    ("indeed.com", "from:indeed.com", "Jobs"),
    ("internshala.com", "from:internshala.com", "Jobs"),
    ("zerodha.com", "from:zerodha.com", "Investing"),
    ("groww.in", "from:groww.in", "Investing"),
    ("smallcase.com", "from:smallcase.com", "Investing"),
    ("kuvera.in", "from:kuvera.in", "Investing"),
    ("upstox.com", "from:upstox.com", "Investing"),
    ("moneycontrol.com", "from:moneycontrol.com", "Finance News"),
    ("livemint.com", "from:livemint.com", "News"),
    ("economictimes.com", "from:economictimes.com", "News"),
    ("policybazaar.com", "from:policybazaar.com", "Insurance"),
    ("godigit.com", "from:godigit.com", "Insurance"),
    ("bhartiaxagi.com", "from:bhartiaxagi.com", "Insurance"),
    ("magicpin.com", "from:magicpin.com", "Deals"),
    ("nearbuy.com", "from:nearbuy.com", "Deals"),
    ("lenskart.com", "from:lenskart.com", "E-commerce"),
    ("bewakoof.com", "from:bewakoof.com", "Fashion"),
    ("boat-lifestyle.com", "from:boat-lifestyle.com", "Electronics"),
    ("mamaearth.in", "from:mamaearth.in", "D2C"),
    ("healthians.com", "from:healthians.com", "Health"),
    ("practo.com", "from:practo.com", "Health"),
    ("pharmeasy.in", "from:pharmeasy.in", "Pharmacy"),
    ("1mg.com", "from:1mg.com", "Pharmacy"),
    ("apollo", "from:apollo.com OR from:apollopharmacy.com", "Pharmacy"),
    ("mygateapp.in", "from:mygateapp.in", "Housing"),
    ("nobroker", "from:nobroker.com OR from:nobroker.in", "Real Estate"),
    ("housing.com", "from:housing.com", "Real Estate"),
    ("squareyards.com", "from:squareyards.com", "Real Estate"),
    ("hdfc/hdfcbank", "from:hdfc.com OR from:hdfcbank.com", "Banking"),
    ("sbi.co.in", "from:sbi.co.in", "Banking"),
    ("axisbank.com", "from:axisbank.com", "Banking"),
    ("yesbank.in", "from:yesbank.in", "Banking"),
    ("standardchartered.com", "from:standardchartered.com", "Banking"),
    ("citibank.com", "from:citibank.com", "Banking"),
    ("americanexpress.com", "from:americanexpress.com", "Banking"),
    ("bajajfinserv.in", "from:bajajfinserv.in", "Finance"),
    ("slice", "from:slice.vip OR from:sliceit.com", "Fintech"),
    ("simpl.co", "from:simpl.co", "Fintech"),
    ("lazypay.in", "from:lazypay.in", "Fintech"),
    ("kekamail.com", "from:kekamail.com", "HR/SaaS"),
    ("leadsquared.com", "from:leadsquared.com", "SaaS"),
    ("atlassian.net", "from:atlassian.net", "SaaS"),
    ("hubspot.com", "from:hubspot.com", "SaaS"),
    ("notion.so", "from:notion.so", "SaaS"),
    ("slack.com", "from:slack.com", "SaaS"),
    ("github.com", "from:github.com", "Dev"),
    ("replit.com", "from:replit.com", "Dev"),
    ("fireflies.ai", "from:fireflies.ai", "AI/SaaS"),
    ("read.ai", "from:read.ai", "AI/SaaS"),
    ("uxpilot.ai", "from:uxpilot.ai", "AI/SaaS"),
    ("branch.io", "from:branch.io", "SaaS"),
    ("writer.com", "from:writer.com", "AI/SaaS"),
    ("googleusercontent.com", "from:googleusercontent.com", "Notifications"),
    ("google.com (bulk)", "from:google.com -from:accounts@google -from:drive-shares-dm-noreply@google.com", "Google Misc"),
]

results = []
high_count_domains = []

for i, (label, query, category) in enumerate(domains):
    print(f"  [{i+1}/{len(domains)}] Counting: {label}...", end=" ", flush=True)
    try:
        count = count_query(query)
        results.append((label, count, category, query))
        if count > 100:
            high_count_domains.append((label, query, count))
        print(f"{count}", flush=True)
    except Exception as e:
        results.append((label, -1, category, query))
        print(f"ERROR: {e}", flush=True)

# Print table sorted by count descending
print("\n" + "-" * 70)
print(f"{'Domain':<35} {'Count':>7}  {'Category'}")
print("-" * 70)
for label, count, category, _ in sorted(results, key=lambda x: x[1], reverse=True):
    count_str = str(count) if count >= 0 else "ERROR"
    print(f"{label:<35} {count_str:>7}  {category}")

total = sum(c for _, c, _, _ in results if c > 0)
print("-" * 70)
print(f"{'TOTAL':<35} {total:>7}")
print()

# ============================================================
# PART 2: Category counts by age
# ============================================================
print("=" * 70)
print("PART 2: Promotions, Social, Updates category counts by age")
print("=" * 70)

category_queries = [
    ("Promotions > 1 year old", "category:promotions older_than:1y"),
    ("Promotions > 6 months old", "category:promotions older_than:6m"),
    ("Promotions < 6 months old", "category:promotions newer_than:6m"),
    ("Social > 1 year old", "category:social older_than:1y"),
    ("Social > 6 months old", "category:social older_than:6m"),
    ("Social < 6 months old", "category:social newer_than:6m"),
    ("Updates > 2 years old", "category:updates older_than:2y"),
    ("Updates > 1 year old", "category:updates older_than:1y"),
]

print(f"\n{'Category/Age':<35} {'Count':>7}")
print("-" * 45)
for label, query in category_queries:
    print(f"  Counting: {label}...", end=" ", flush=True)
    try:
        count = count_query(query)
        print(f"{count}", flush=True)
    except Exception as e:
        count = -1
        print(f"ERROR: {e}", flush=True)

print()

# ============================================================
# PART 3: Sample subjects from high-count domains (>100)
# ============================================================
print("=" * 70)
print("PART 3: Sample subjects from domains with >100 emails")
print("=" * 70)

for label, query, count in sorted(high_count_domains, key=lambda x: x[2], reverse=True):
    print(f"\n--- {label} ({count} emails) ---")
    try:
        ids = search_ids(query, limit=5)
        for mid in ids:
            subj = get_subject(mid)
            print(f"  - {subj[:100]}")
    except Exception as e:
        print(f"  ERROR fetching subjects: {e}")

print("\n" + "=" * 70)
print("DONE")
print("=" * 70)
