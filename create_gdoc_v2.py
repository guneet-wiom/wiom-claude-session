"""
Creates a professionally formatted Google Doc with all docs/PDFs shared by SD.
v2 - Better formatting, no Slack links.
"""
import os
from dotenv import load_dotenv
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build

load_dotenv(r'C:\credentials\.env')

CLIENT_ID = os.environ.get('GOOGLE_GENERAL_CLIENT_ID')
CLIENT_SECRET = os.environ.get('GOOGLE_GENERAL_CLIENT_SECRET')
REFRESH_TOKEN = os.environ.get('GOOGLE_GENERAL_REFRESH_TOKEN')

for name, val in [('GOOGLE_GENERAL_CLIENT_ID', CLIENT_ID),
                   ('GOOGLE_GENERAL_CLIENT_SECRET', CLIENT_SECRET),
                   ('GOOGLE_GENERAL_REFRESH_TOKEN', REFRESH_TOKEN)]:
    if not val:
        raise RuntimeError(f"Missing {name}")

creds = Credentials(
    token=None, refresh_token=REFRESH_TOKEN,
    token_uri='https://oauth2.googleapis.com/token',
    client_id=CLIENT_ID, client_secret=CLIENT_SECRET,
    scopes=['https://www.googleapis.com/auth/documents', 'https://www.googleapis.com/auth/drive']
)
docs_service = build('docs', 'v1', credentials=creds)
print("Authenticated OK.")

# ── File data ──────────────────────────────────────────────────
files_data = [
    # ── Feb 2026 ──
    {"title": "Campaign - Reassurance_Feb2", "type": "Google Doc", "date": "2 Feb 2026", "month": "February 2026",
     "summary": "Campaign brief for reassurance-themed marketing communications targeting Wiom customers, focused on trust-building and retention messaging."},
    {"title": "Reassurance films", "type": "Google Doc", "date": "30 Jan 2026", "month": "January 2026",
     "summary": "Creative brief and script concepts for reassurance-themed video content aimed at building customer confidence in Wiom services."},
    {"title": "Positioning - Partner", "type": "Google Doc", "date": "28 Jan 2026", "month": "January 2026",
     "summary": "Positioning strategy document defining how Wiom should be perceived by its channel partners and distribution network."},
    {"title": "March 31 Objective \u2014 Wiom Anchored", "type": "Google Doc", "date": "27 Jan 2026", "month": "January 2026",
     "summary": "Goal-setting document outlining Wiom\u2019s key business objectives and milestones to be achieved by 31 March 2026."},
    {"title": "RWGKN Launch \u2014 Week-1 Execution Playbook", "type": "Google Doc", "date": "26 Jan 2026", "month": "January 2026",
     "summary": "Detailed week-one execution plan for the Republic Day launch campaign with tasks, owners, and timelines."},
    {"title": "Internal Note: Setting the Right Expectations for PayG Go-Live", "type": "Google Doc", "date": "25 Jan 2026", "month": "January 2026",
     "summary": "Internal memo setting realistic expectations for the Pay-as-you-Go product launch across teams and stakeholders."},
    {"title": "Wiom Exit & Transition Guide", "type": "Google Doc", "date": "25 Jan 2026", "month": "January 2026",
     "summary": "Guide documenting the exit and transition process for Wiom customers or partners moving between plans or leaving the service."},
    {"title": "Feedback FILTER Wiom Jan 24", "type": "Google Doc", "date": "24 Jan 2026", "month": "January 2026",
     "summary": "Compiled and filtered customer/team feedback collected around January 2026, organized for actionable insights and prioritization."},
    {"title": "CRM - Framework - Phase A Complete", "type": "Google Doc", "date": "23 Jan 2026", "month": "January 2026",
     "summary": "CRM strategy framework document marking completion of Phase A, covering customer segmentation and communication flows."},
    {"title": "CRM - Jan 26 Live", "type": "Google Doc", "date": "23 Jan 2026", "month": "January 2026",
     "summary": "CRM campaign plan and configuration details for communications going live around Republic Day (Jan 26) 2026."},
    {"title": "Perf Ads - Jan 26", "type": "Google Doc", "date": "18 Jan 2026", "month": "January 2026",
     "summary": "Performance advertising plan and creatives strategy for Wiom\u2019s January 26 Republic Day campaign push."},
    {"title": "Jan 26 - Requirements", "type": "Google Doc", "date": "14 Jan 2026", "month": "January 2026",
     "summary": "Requirements document listing all creative, tech, and operational needs for the January 26 Republic Day launch."},
    {"title": "Campaign Live - Jan 10", "type": "Google Doc", "date": "10 Jan 2026", "month": "January 2026",
     "summary": "Live campaign tracker and brief for marketing campaigns that went live on 10 January 2026."},
    {"title": "Online Nomenclature", "type": "Google Doc", "date": "10 Jan 2026", "month": "January 2026",
     "summary": "Standardized naming conventions and taxonomy for Wiom\u2019s online campaigns, ads, UTMs, and digital assets."},
    {"title": "Budgeting - 10-26 Campaigns", "type": "Google Doc", "date": "9 Jan 2026", "month": "January 2026",
     "summary": "Budget allocation and planning document for marketing campaigns running from January 10 to January 26, 2026."},
    {"title": "Cx Script", "type": "Google Doc", "date": "9 Jan 2026", "month": "January 2026",
     "summary": "Customer experience call and chat scripts for Wiom\u2019s support team to handle customer queries and complaints."},
    # ── Dec 2025 ──
    {"title": "WIOM Q1\u2013Q3 2026 Marketing & Offline Strategy Note", "type": "Google Doc", "date": "26 Dec 2025", "month": "December 2025",
     "summary": "Comprehensive marketing and offline strategy note covering Wiom\u2019s plans for Q1 through Q3 of 2026."},
    {"title": "Category Film AI", "type": "Google Doc", "date": "20 Dec 2025", "month": "December 2025",
     "summary": "Creative concept and script for a category-level brand film, potentially using AI tools for production or ideation."},
    {"title": "Wiom Reset_Agency.pdf", "type": "PDF", "date": "19 Dec 2025", "month": "December 2025",
     "summary": "Agency briefing deck for Wiom\u2019s brand reset initiative, outlining new direction, positioning, and creative expectations."},
    {"title": "Jan 10 Launch", "type": "Google Doc", "date": "19 Dec 2025", "month": "December 2025",
     "summary": "Launch plan document detailing strategy, timelines, and deliverables for the January 10, 2026 campaign rollout."},
    {"title": "How to Brief an Agency?", "type": "Google Doc", "date": "18 Dec 2025", "month": "December 2025",
     "summary": "Internal guide teaching Wiom team members how to write effective creative briefs for external advertising agencies."},
    {"title": "Wiom Brand Tone Document", "type": "Google Doc", "date": "17 Dec 2025", "month": "December 2025",
     "summary": "Brand tone and voice guidelines defining how Wiom should communicate across all customer-facing touchpoints and channels."},
    {"title": "Wiom Messaging Architecture v1.0", "type": "Google Doc", "date": "17 Dec 2025", "month": "December 2025",
     "summary": "Structured messaging framework defining Wiom\u2019s core value propositions, proof points, and communication hierarchy."},
    {"title": "CRM Old Framework", "type": "Google Doc", "date": "16 Dec 2025", "month": "December 2025",
     "summary": "Legacy CRM communication framework documenting previous customer relationship management approach for reference."},
    {"title": "Pay G Positioning.pdf", "type": "PDF", "date": "4 Dec 2025", "month": "December 2025",
     "summary": "Positioning strategy deck for Wiom\u2019s Pay-G product, defining target audience, messaging, and differentiation."},
    {"title": "Emotional Truth.pdf", "type": "PDF", "date": "4 Dec 2025", "month": "December 2025",
     "summary": "Brand strategy document exploring the core emotional truth behind Wiom\u2019s customer experience and its role in communications."},
    # ── Nov 2025 ──
    {"title": "Emotional Truth", "type": "Google Doc", "date": "29 Nov 2025", "month": "November 2025",
     "summary": "Working draft exploring the emotional insight driving Wiom\u2019s brand narrative and customer connection strategy."},
    {"title": "Reminder Framework", "type": "Google Doc", "date": "28 Nov 2025", "month": "November 2025",
     "summary": "CRM framework for automated reminder communications covering recharge nudges, expiry alerts, and re-engagement."},
    {"title": "PayG Testing", "type": "Google Doc", "date": "27 Nov 2025", "month": "November 2025",
     "summary": "Testing plan and checklist for the Pay-as-you-Go product launch, covering scenarios and acceptance criteria."},
    {"title": "Disintermediation Comms (Partner/Customer)", "type": "Google Doc", "date": "26 Nov 2025", "month": "November 2025",
     "summary": "Communication strategy for managing disintermediation \u2014 direct customer relationships bypassing traditional partner channels."},
    {"title": "CS - Reclassification", "type": "Google Doc", "date": "25 Nov 2025", "month": "November 2025",
     "summary": "Customer support ticket reclassification framework to improve issue categorization, routing, and resolution tracking."},
    {"title": "Humari Gali Mein Wiom", "type": "Google Doc", "date": "22 Nov 2025", "month": "November 2025",
     "summary": "Hyperlocal marketing campaign concept targeting community-level brand awareness and adoption of Wiom services."},
    {"title": "Refund Mechanism", "type": "Google Doc", "date": "18 Nov 2025", "month": "November 2025",
     "summary": "Process document defining Wiom\u2019s customer refund policy, eligibility criteria, workflow, and turnaround times."},
    {"title": "Pay As You Backend", "type": "Google Doc", "date": "18 Nov 2025", "month": "November 2025",
     "summary": "Backend technical requirements and system design for Wiom\u2019s Pay-as-you-Go product infrastructure and billing logic."},
    {"title": "Humara Wala Wiom", "type": "Google Doc", "date": "16 Nov 2025", "month": "November 2025",
     "summary": "Brand campaign concept focused on building local ownership and community pride around the Wiom service."},
    {"title": "Bharosemand Wiom", "type": "Google Doc", "date": "15 Nov 2025", "month": "November 2025",
     "summary": "Trust-building campaign concept positioning reliability and dependability as core Wiom brand attributes."},
    {"title": "ELT Inputs - Supply Behaviour", "type": "Google Sheet", "date": "15 Nov 2025", "month": "November 2025",
     "summary": "Data sheet capturing executive leadership team inputs on supply-side partner behaviour patterns and operational insights."},
    {"title": "Jan 26, The New Paradigm", "type": "Google Doc", "date": "14 Nov 2025", "month": "November 2025",
     "summary": "Strategic vision document for Wiom\u2019s Jan 26 Republic Day milestone, outlining a new business and brand paradigm."},
    {"title": "Rohit Lottery - Why and How", "type": "Google Doc", "date": "9 Nov 2025", "month": "November 2025",
     "summary": "Strategy document explaining the rationale and mechanics of a Rohit Sharma-themed lottery campaign for engagement."},
    {"title": "Wiom Planning - Nov 2025", "type": "Google Doc", "date": "2 Nov 2025", "month": "November 2025",
     "summary": "Monthly planning document outlining Wiom\u2019s marketing, product, and operational priorities for November 2025."},
    {"title": "WIOM 2.0.pdf", "type": "PDF", "date": "1 Nov 2025", "month": "November 2025",
     "summary": "Strategic deck presenting the Wiom 2.0 vision covering product evolution, new business model, and growth roadmap."},
    # ── Oct 2025 ──
    {"title": "Problem Statement - Wiom v Oct 12, 2025", "type": "Google Doc", "date": "12 Oct 2025", "month": "October 2025",
     "summary": "Articulation of Wiom\u2019s core business and brand challenges as of October 2025, framing key problems to solve."},
    {"title": "Wiom Brand Problem Statement", "type": "Google Doc", "date": "7 Oct 2025", "month": "October 2025",
     "summary": "Focused document defining the key brand perception and communication challenges Wiom faces in its target market."},
    # ── Sep 2025 ──
    {"title": "System Thinking - Wiom", "type": "Google Doc", "date": "28 Sep 2025", "month": "September 2025",
     "summary": "Systems-thinking approach to understanding Wiom\u2019s interconnected business challenges across product and marketing."},
    {"title": "Lottery v3", "type": "Google Doc", "date": "20 Sep 2025", "month": "September 2025",
     "summary": "Third iteration of the customer lottery/rewards campaign design, with updated mechanics and prize structure."},
    {"title": "Wiom Growth Hacks 2030.pptx", "type": "PowerPoint", "date": "20 Sep 2025", "month": "September 2025",
     "summary": "Presentation deck outlining long-term growth hacking strategies and innovative tactics for Wiom targeting 2030 vision."},
    {"title": "Rohit as a Key to Unlock", "type": "Google Doc", "date": "3 Sep 2025", "month": "September 2025",
     "summary": "Strategy on leveraging Rohit Sharma\u2019s brand association as a key unlock for customer trust and acquisition."},
    # ── Aug 2025 ──
    {"title": "BDO Training Needs", "type": "Google Doc", "date": "8 Aug 2025", "month": "August 2025",
     "summary": "Training needs assessment for Business Development Officers identifying skill gaps, modules, and development priorities."},
    # ── Jul 2025 ──
    {"title": "BDO Hiring", "type": "Google Doc", "date": "13 Jul 2025", "month": "July 2025",
     "summary": "Hiring plan and requirements for Business Development Officers including role profiles and sourcing strategy."},
    # ── May 2025 ──
    {"title": "Pre Read \u2014 From Firefighting to Forward March.pdf", "type": "PDF", "date": "28 May 2025", "month": "May 2025",
     "summary": "Pre-read for a leadership session on transitioning Wiom from reactive firefighting to proactive strategic execution."},
    {"title": "OKR Final \u2014 May 26, 2025", "type": "Google Doc", "date": "28 May 2025", "month": "May 2025",
     "summary": "Finalized OKRs (Objectives and Key Results) for Wiom, setting measurable goals across teams for the quarter."},
    # ── Apr 2025 ──
    {"title": "Wiom \u2014 Ways of Working (31 Mar 2025)", "type": "Google Doc", "date": "19 Apr 2025", "month": "April 2025",
     "summary": "Operating playbook defining Wiom\u2019s team workflows, meeting cadences, decision-making norms, and accountability."},
    {"title": "Wiom Performance & Potential Rating Framework", "type": "Google Doc", "date": "16 Apr 2025", "month": "April 2025",
     "summary": "HR framework for evaluating employee performance and potential at Wiom, used for appraisals and talent management."},
    # ── Feb 2025 ──
    {"title": "Indus Valley Annual Report 2025.pdf", "type": "PDF", "date": "27 Feb 2025", "month": "February 2025",
     "summary": "Indus Valley\u2019s annual report for 2025, covering the Indian startup ecosystem landscape, trends, and funding data."},
]

# ── Build the document ─────────────────────────────────────────
print("Creating document...")
doc = docs_service.documents().create(body={
    'title': 'SD (Satyam Darmora) \u2014 Document Index \u2014 Last 12 Months'
}).execute()
doc_id = doc['documentId']
print(f"Doc ID: {doc_id}")

# We'll build text first, track positions, then apply formatting
all_text = ""
format_ranges = []  # (start, end, style_type)

# ── Header ──
title_line = "SD (Satyam Darmora) \u2014 Document Index\n"
all_text += title_line
format_ranges.append((1, 1 + len(title_line) - 1, 'HEADING_1'))

subtitle = "All docs, PDFs, and files shared on Slack  |  Feb 2025 \u2013 Feb 2026  |  54 files\n\n"
all_text += subtitle

# ── Summary stats block ──
stats_header = "Overview\n"
all_text += stats_header
stats_start = len(all_text) - len(stats_header) + 1
format_ranges.append((stats_start, stats_start + len(stats_header) - 1, 'HEADING_2'))

stats_body = (
    "Shared by:\tSatyam Darmora (SD)  \u2014  satyam.darmora@wiom.in\n"
    "Slack user:\tU03KPJF81CP\n"
    "Period:\t\tFebruary 2025 \u2013 February 2026\n"
    "Total files:\t54  (45 Google Docs  \u00b7  6 PDFs  \u00b7  1 Google Sheet  \u00b7  1 PPTX  \u00b7  1 Doc)\n"
    "Source:\t\tAll Slack channels, DMs, and archives\n"
    "Compiled:\t22 February 2026\n\n"
)
all_text += stats_body

# Separator
sep = "\u2500" * 60 + "\n\n"
all_text += sep

# ── File entries grouped by month ──
current_month = ""
file_title_ranges = []  # for bold formatting
type_badge_ranges = []  # for colored type labels
summary_ranges = []  # for italic summaries

for i, f in enumerate(files_data):
    if f['month'] != current_month:
        current_month = f['month']
        month_text = f"{current_month}\n"
        month_start = len(all_text) + 1
        all_text += month_text
        format_ranges.append((month_start, month_start + len(month_text) - 1, 'HEADING_2'))
        all_text += "\n"

    # Number + Title
    num_prefix = f"{i+1}.  "
    title_text = f"{f['title']}"
    type_text = f"  [{f['type']}]"
    title_line_full = num_prefix + title_text + type_text + "\n"

    line_start = len(all_text) + 1
    all_text += title_line_full

    # Track title for bold
    title_start = line_start + len(num_prefix)
    title_end = title_start + len(title_text)
    file_title_ranges.append((title_start, title_end))

    # Track type badge for gray color
    type_start = title_end
    type_end = type_start + len(type_text)
    type_badge_ranges.append((type_start, type_end))

    # Date line
    date_line = f"     {f['date']}\n"
    all_text += date_line

    # Summary
    summary_text = f"     {f['summary']}\n\n"
    sum_start = len(all_text) + 1
    all_text += summary_text
    summary_ranges.append((sum_start, sum_start + len(summary_text) - 2))

# ── Footer ──
footer_sep = "\u2500" * 60 + "\n"
all_text += footer_sep
footer_text = "End of document. Auto-generated from Slack data by Claude Code.\n"
all_text += footer_text

# ── Insert all text at once ──
print(f"Inserting text ({len(all_text)} chars)...")
docs_service.documents().batchUpdate(
    documentId=doc_id,
    body={'requests': [{'insertText': {'location': {'index': 1}, 'text': all_text}}]}
).execute()

# ── Apply formatting ──
print("Applying formatting...")
fmt_requests = []

# 1. Heading styles (HEADING_1, HEADING_2)
for start, end, style in format_ranges:
    fmt_requests.append({
        'updateParagraphStyle': {
            'range': {'startIndex': start, 'endIndex': end},
            'paragraphStyle': {'namedStyleType': style},
            'fields': 'namedStyleType'
        }
    })

# 2. Subtitle - gray italic
sub_start = 1 + len(title_line)
sub_end = sub_start + len(subtitle) - 1
fmt_requests.append({
    'updateTextStyle': {
        'range': {'startIndex': sub_start, 'endIndex': sub_end},
        'textStyle': {
            'italic': True,
            'fontSize': {'magnitude': 11, 'unit': 'PT'},
            'foregroundColor': {'color': {'rgbColor': {'red': 0.45, 'green': 0.45, 'blue': 0.45}}}
        },
        'fields': 'italic,fontSize,foregroundColor'
    }
})

# 3. File titles - bold, slightly larger
for start, end in file_title_ranges:
    fmt_requests.append({
        'updateTextStyle': {
            'range': {'startIndex': start, 'endIndex': end},
            'textStyle': {
                'bold': True,
                'fontSize': {'magnitude': 11, 'unit': 'PT'}
            },
            'fields': 'bold,fontSize'
        }
    })

# 4. Type badges - gray, smaller
for start, end in type_badge_ranges:
    fmt_requests.append({
        'updateTextStyle': {
            'range': {'startIndex': start, 'endIndex': end},
            'textStyle': {
                'fontSize': {'magnitude': 9, 'unit': 'PT'},
                'foregroundColor': {'color': {'rgbColor': {'red': 0.55, 'green': 0.55, 'blue': 0.55}}}
            },
            'fields': 'fontSize,foregroundColor'
        }
    })

# 5. Summaries - gray, smaller
for start, end in summary_ranges:
    fmt_requests.append({
        'updateTextStyle': {
            'range': {'startIndex': start, 'endIndex': end},
            'textStyle': {
                'fontSize': {'magnitude': 9.5, 'unit': 'PT'},
                'foregroundColor': {'color': {'rgbColor': {'red': 0.4, 'green': 0.4, 'blue': 0.4}}}
            },
            'fields': 'fontSize,foregroundColor'
        }
    })

# 6. Footer - gray italic small
footer_start = len(all_text) - len(footer_text) + 1
footer_end = footer_start + len(footer_text) - 1
fmt_requests.append({
    'updateTextStyle': {
        'range': {'startIndex': footer_start, 'endIndex': footer_end},
        'textStyle': {
            'italic': True,
            'fontSize': {'magnitude': 8, 'unit': 'PT'},
            'foregroundColor': {'color': {'rgbColor': {'red': 0.6, 'green': 0.6, 'blue': 0.6}}}
        },
        'fields': 'italic,fontSize,foregroundColor'
    }
})

# 7. Set default body font to a clean sans-serif
fmt_requests.append({
    'updateTextStyle': {
        'range': {'startIndex': 1, 'endIndex': len(all_text)},
        'textStyle': {
            'weightedFontFamily': {'fontFamily': 'Inter', 'weight': 400}
        },
        'fields': 'weightedFontFamily'
    }
})

# Send in batches
batch_size = 400
for b_start in range(0, len(fmt_requests), batch_size):
    batch = fmt_requests[b_start:b_start + batch_size]
    docs_service.documents().batchUpdate(
        documentId=doc_id,
        body={'requests': batch}
    ).execute()
    print(f"  Format batch {b_start // batch_size + 1} done ({len(batch)} ops)")

print(f"\nDone! Google Doc URL:")
print(f"https://docs.google.com/document/d/{doc_id}/edit")
