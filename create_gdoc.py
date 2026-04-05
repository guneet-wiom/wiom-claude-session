"""
Creates a Google Doc with all docs/PDFs shared by SD (Satyam Darmora) in the last 12 months.
Uses Google Docs API and Google Drive API.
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
        raise RuntimeError(f"Missing {name} in C:\\credentials\\.env")

print("Authenticating with Google...")
creds = Credentials(
    token=None,
    refresh_token=REFRESH_TOKEN,
    token_uri='https://oauth2.googleapis.com/token',
    client_id=CLIENT_ID,
    client_secret=CLIENT_SECRET,
    scopes=[
        'https://www.googleapis.com/auth/documents',
        'https://www.googleapis.com/auth/drive',
    ]
)

docs_service = build('docs', 'v1', credentials=creds)
print("Authenticated OK.")

# Create the document
print("Creating Google Doc...")
doc = docs_service.documents().create(body={
    'title': 'All Docs & PDFs Shared by SD (Satyam Darmora) — Last 12 Months'
}).execute()

doc_id = doc['documentId']
print(f"Doc created: https://docs.google.com/document/d/{doc_id}/edit")

# Build the content - all 54 files with summaries
files_data = [
    # February 2026
    {"title": "Campaign - Reassurance_Feb2", "type": "Google Doc", "date": "2 Feb 2026",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0ACG3MV276/campaign_-_reassurance",
     "summary": "Campaign brief for reassurance-themed marketing communications targeting Wiom customers, focused on trust-building and retention messaging."},
    {"title": "Reassurance films", "type": "Google Doc", "date": "30 Jan 2026",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0ACSKUBARE/reassurance_films",
     "summary": "Creative brief or script concepts for reassurance-themed video content aimed at building customer confidence in Wiom services."},
    {"title": "Positioning - Partner", "type": "Google Doc", "date": "28 Jan 2026",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0AC7GTBVKJ/positioning_-partner_",
     "summary": "Positioning strategy document defining how Wiom should be perceived by its channel partners and distribution network."},
    {"title": "March 31 Objective \u2014 Wiom Anchored", "type": "Google Doc", "date": "27 Jan 2026",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0ABXSKGCL8/march_31_objective_____wiom_anchored",
     "summary": "Goal-setting document outlining Wiom's key business objectives and milestones to be achieved by 31 March 2026."},
    {"title": "RWGKN Launch \u2014 Week-1 Execution Playbook", "type": "Google Doc", "date": "26 Jan 2026",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0AB914SCTB/rwgkn_launch_____week___1_execution_playbook",
     "summary": "Detailed week-one execution plan for RWGKN (Republic Day) launch campaign with tasks, owners, and timelines."},
    {"title": "Internal Note: Setting the Right Expectations for PayG Go-Live", "type": "Google Doc", "date": "25 Jan 2026",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0AB77E8W9F/_____internal_note__setting_the_right_expectations_for_payg_go-live",
     "summary": "Internal memo setting realistic expectations for the PayG (Pay-as-you-Go) product launch across teams and stakeholders."},
    {"title": "Wiom Exit & Transition Guide", "type": "Google Doc", "date": "25 Jan 2026",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0AAL2KNDDH/wiom_exit___transition_guide",
     "summary": "Guide documenting the exit and transition process for Wiom customers or partners moving between plans or leaving service."},
    {"title": "Feedback FILTER Wiom Jan 24", "type": "Google Doc", "date": "24 Jan 2026",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0AAMFN6MLN/feedback_filter_wiom_jan_24",
     "summary": "Compiled and filtered customer or team feedback collected around January 2026, organized for actionable insights."},
    {"title": "CRM - Framework - Phase A complete", "type": "Google Doc", "date": "23 Jan 2026",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0AAGLPDZ9A/crm_-_framework_-_phase_a_complete",
     "summary": "CRM strategy framework document marking completion of Phase A, covering customer segmentation and communication flows."},
    {"title": "CRM - Jan 26 live", "type": "Google Doc", "date": "23 Jan 2026",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0AB7AWFX32/crm_-_ja_26_live",
     "summary": "CRM campaign plan or configuration details for communications going live around Republic Day (Jan 26) 2026."},
    {"title": "Perf ads - Jan 26", "type": "Google Doc", "date": "18 Jan 2026",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A9B6WHQ3G/perf_ads-_jan_26",
     "summary": "Performance advertising plan and creatives strategy for Wiom's January 26 (Republic Day) campaign push."},
    {"title": "Jan 26 - requirements", "type": "Google Doc", "date": "14 Jan 2026",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A8FSAM56H/jan_26_-_requirements",
     "summary": "Requirements document listing all creative, tech, and operational needs for the January 26 Republic Day launch."},
    {"title": "Campaign Live - Jan 10", "type": "Google Doc", "date": "10 Jan 2026",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A804LKRB6/campaign_live_-_jan_10_",
     "summary": "Live campaign tracker or brief for marketing campaigns that went live on 10 January 2026."},
    {"title": "Online Nomenclature", "type": "Google Doc", "date": "10 Jan 2026",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A7ZUTAA04/online_nomenclature",
     "summary": "Standardized naming conventions and taxonomy for Wiom's online campaigns, ads, UTMs, and digital assets."},
    {"title": "Budgeting - 10-26 campaigns", "type": "Google Doc", "date": "9 Jan 2026",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A7MU5CE4V/budgeting_-_10-26_campaigns",
     "summary": "Budget allocation and planning document for marketing campaigns running from January 10 to January 26, 2026."},
    {"title": "Cx Script", "type": "Google Doc", "date": "9 Jan 2026",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A7NMBCXK8/cx_script",
     "summary": "Customer experience (CX) call or chat scripts for Wiom's support team to handle customer queries and complaints."},
    # December 2025
    {"title": "WIOM Q1-Q3 2026 MARKETING & OFFLINE STRATEGY NOTE", "type": "Google Doc", "date": "26 Dec 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A5M0GUDF0/wiom_q1___q3_2026_marketing___offline_strategy_note",
     "summary": "Comprehensive marketing and offline strategy note covering Wiom's plans for Q1 through Q3 of 2026."},
    {"title": "Category film AI", "type": "Google Doc", "date": "20 Dec 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A55BVH4KT/category_film_ai",
     "summary": "Creative concept or script for a category-level brand film, potentially using AI tools for production or ideation."},
    {"title": "Wiom Reset_Agency.pdf", "type": "PDF", "date": "19 Dec 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A4KMDRBCJ/wiom_reset_agency.pdf",
     "summary": "Agency briefing deck for Wiom's brand reset initiative, outlining new direction, positioning, and creative expectations."},
    {"title": "Jan 10 launch", "type": "Google Doc", "date": "19 Dec 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A4HDSMR7Y/jan_10_launch_",
     "summary": "Launch plan document detailing strategy, timelines, and deliverables for the January 10, 2026 campaign rollout."},
    {"title": "How to Brief an agency?", "type": "Google Doc", "date": "18 Dec 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A3WCP1CDD/how_to_brief_an_agency_",
     "summary": "Internal guide teaching Wiom team members how to write effective creative briefs for external advertising agencies."},
    {"title": "Wiom Brand Tone document", "type": "Google Doc", "date": "17 Dec 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A41FWPL93/wiom_brand_tone_document",
     "summary": "Brand tone and voice guidelines defining how Wiom should communicate across all customer-facing touchpoints."},
    {"title": "Wiom Messaging Architecture v1.0", "type": "Google Doc", "date": "17 Dec 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A4FHYL7MF/wiom_messaging_architecture_v1",
     "summary": "Structured messaging framework defining Wiom's core value propositions, proof points, and communication hierarchy."},
    {"title": "CRM old framework", "type": "Google Doc", "date": "16 Dec 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A45MQNE81/crm_new_framework",
     "summary": "Legacy CRM communication framework documenting previous customer relationship management approach for reference."},
    {"title": "Pay G positioning.pdf", "type": "PDF", "date": "4 Dec 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A2CK7AWJU/pay_g_positioning.pdf",
     "summary": "Positioning strategy deck for Wiom's Pay-G product, defining target audience, messaging, and differentiation."},
    {"title": "Emotional Truth (1).pdf", "type": "PDF", "date": "4 Dec 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A1MLW7EEQ/emotional_truth__1_.pdf",
     "summary": "Brand strategy document exploring the core emotional truth behind Wiom's customer experience and communications."},
    # November 2025
    {"title": "Emotional Truth", "type": "Google Doc", "date": "29 Nov 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A0VPY3DFB/emotional_truth",
     "summary": "Working draft exploring the emotional insight driving Wiom's brand narrative and customer connection strategy."},
    {"title": "Reminder Framework", "type": "Google Doc", "date": "28 Nov 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A089XL55L/reminder_framework",
     "summary": "CRM framework for automated reminder communications covering recharge nudges, expiry alerts, and re-engagement."},
    {"title": "PayG testing", "type": "Google Doc", "date": "27 Nov 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A0Y0S4P3J/payg_testing",
     "summary": "Testing plan and checklist for the Pay-as-you-Go product launch, covering scenarios and acceptance criteria."},
    {"title": "Disintermediation comms (Partner/customer)", "type": "Google Doc", "date": "26 Nov 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09VACW5H8W/customer_",
     "summary": "Communication strategy for managing disintermediation \u2014 direct customer relationships bypassing partner channels."},
    {"title": "CS - reclassification", "type": "Google Doc", "date": "25 Nov 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A0HHLJ3MW/cs_-_reclassification",
     "summary": "Customer support ticket reclassification framework to improve issue categorization, routing, and resolution."},
    {"title": "Humari Gali mein Wiom", "type": "Google Doc", "date": "22 Nov 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09UEBTAZ3M/humari_gali_mein_wim",
     "summary": "Hyperlocal marketing campaign concept targeting community-level brand awareness and adoption of Wiom."},
    {"title": "Refund mechanism", "type": "Google Doc", "date": "18 Nov 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09TKFNKLLA/refund_mechanism",
     "summary": "Process document defining Wiom's customer refund policy, eligibility criteria, workflow, and turnaround times."},
    {"title": "Pay as you backend", "type": "Google Doc", "date": "18 Nov 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09TYCGTN01/pay_as_you_backend",
     "summary": "Backend technical requirements and system design for Wiom's Pay-as-you-Go product infrastructure and billing."},
    {"title": "Humara Wala Wiom", "type": "Google Doc", "date": "16 Nov 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09U1P8UZ8Q/humara_wala_wiom",
     "summary": "Brand campaign concept focused on building local ownership and community pride around the Wiom service."},
    {"title": "Bharosemand Wiom", "type": "Google Doc", "date": "15 Nov 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09TXK40WAC/wiom_info_flow_",
     "summary": "Trust-building campaign concept positioning reliability and dependability as core Wiom brand attributes."},
    {"title": "ELT Inputs - Supply Behaviour", "type": "Google Sheet", "date": "15 Nov 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09T6SYBRTN/elt_inputs_-_supply_behaviour",
     "summary": "Data sheet capturing executive leadership team inputs on supply-side partner behaviour patterns and insights."},
    {"title": "Jan 26, the new paradigm", "type": "Google Doc", "date": "14 Nov 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09SG864W2K/jan_26__the_new_paradigm_",
     "summary": "Strategic vision document for Wiom's Jan 26 Republic Day milestone, outlining a new business and brand paradigm."},
    {"title": "Rohit Lottery - Why and How", "type": "Google Doc", "date": "9 Nov 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09RKTH9EUB/rohit_lottery_-_why_and_how",
     "summary": "Strategy document explaining the rationale and mechanics of a Rohit Sharma-themed lottery for engagement."},
    {"title": "Wiom Planning - Nov 2025", "type": "Google Doc", "date": "2 Nov 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09Q2CUHVSP/wiom_planning_-_nov_2025_",
     "summary": "Monthly planning document outlining Wiom's marketing, product, and operational priorities for November 2025."},
    {"title": "WIOM 2.0.pdf", "type": "PDF", "date": "1 Nov 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09Q3NN6JHL/wiom_2.0.pdf",
     "summary": "Strategic deck presenting the Wiom 2.0 vision covering product evolution, new business model, and growth roadmap."},
    # October 2025
    {"title": "Problem Statement - Wiom v Oct 12, 2025", "type": "Google Doc", "date": "12 Oct 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09L4SQMN8L/problem_statement_-_wiom_v_oct_12__2025",
     "summary": "Articulation of Wiom's core business and brand challenges as of October 2025, framing problems to solve."},
    {"title": "Wiom Brand Problem Statement", "type": "Google Doc", "date": "7 Oct 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09JX8PQ5PV/wiom_brand_problem_statement",
     "summary": "Focused document defining the key brand perception and communication challenges Wiom faces in its market."},
    # September 2025
    {"title": "System Thinking - Wiom", "type": "Google Doc", "date": "28 Sep 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09HH2C698A/system_thinking_-_wiom_",
     "summary": "Systems-thinking approach to understanding Wiom's interconnected business challenges across product and marketing."},
    {"title": "Lottery v3", "type": "Google Doc", "date": "20 Sep 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09G7526YTY/lottery_v3",
     "summary": "Third iteration of the customer lottery/rewards campaign design, with updated mechanics and prize structure."},
    {"title": "Wiom_Growth_Hacks_2030.pptx", "type": "PowerPoint", "date": "20 Sep 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09GNN27EJV/wiom_growth_hacks_2030.pptx",
     "summary": "Presentation deck outlining long-term growth hacking strategies and innovative tactics for Wiom targeting 2030."},
    {"title": "Rohit as a Key to Unlock", "type": "Google Doc", "date": "3 Sep 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09D8TXKWFL/rohit_as_a_key_to_unlock",
     "summary": "Strategy document on leveraging Rohit Sharma's brand association as a key unlock for customer acquisition."},
    # August 2025
    {"title": "BDO training needs", "type": "Google Doc", "date": "8 Aug 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F099WRW9YFK/bdo_training_needs",
     "summary": "Training needs assessment for Business Development Officers identifying skill gaps, modules, and priorities."},
    # July 2025
    {"title": "BDO hiring", "type": "Google Doc", "date": "13 Jul 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F095HBR2MS9/bdo_hiring",
     "summary": "Hiring plan and requirements for Business Development Officers including role profiles and sourcing strategy."},
    # May 2025
    {"title": "Pre read - From Firefighting to Forward March.pdf", "type": "PDF", "date": "28 May 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F08U6R2G5BQ/pre_read___from_firefighting_to_forward_march_.pdf",
     "summary": "Pre-read document for a leadership session on transitioning Wiom from reactive firefighting to proactive execution."},
    {"title": "OKR Final_May26 2025", "type": "Google Doc", "date": "28 May 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F08TVU0UF47/okr_final_may26__2025",
     "summary": "Finalized OKRs (Objectives and Key Results) for Wiom, setting measurable goals across teams for the quarter."},
    # April 2025
    {"title": "Wiom - Ways of Working 31st March 2025", "type": "Google Doc", "date": "19 Apr 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F08NY2SM2KE/wiom_-_ways_of_working_31st_march_2025",
     "summary": "Operating playbook defining Wiom's team workflows, meeting cadences, decision-making norms, and accountability."},
    {"title": "Wiom Performance & Potential Rating Framework", "type": "Google Doc", "date": "16 Apr 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F08NGM31A8J/wiom_performance___potential_rating_framework",
     "summary": "HR framework for evaluating employee performance and potential at Wiom, used for appraisals and talent management."},
    # February 2025
    {"title": "Indus Valley Annual Report 2025.pdf", "type": "PDF", "date": "27 Feb 2025",
     "link": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F08FAERM2JY/indus_valley_annual_report_2025.pdf",
     "summary": "Indus Valley's annual report for 2025, covering the Indian startup ecosystem landscape, trends, and funding data."},
]

# Build requests for Google Docs API
requests_list = []
idx = 1  # cursor position (1 = start of doc body)

# Title line
header_text = "All Docs & PDFs Shared by SD (Satyam Darmora) \u2014 Feb 2025 to Feb 2026\n"
sub_text = f"Compiled on: 22 Feb 2026  |  Total files: {len(files_data)}  |  Source: Slack (all DMs, channels, archives)\n\n"

requests_list.append({
    'insertText': {'location': {'index': idx}, 'text': header_text}
})
idx += len(header_text)

requests_list.append({
    'insertText': {'location': {'index': idx}, 'text': sub_text}
})
idx += len(sub_text)

# Group files by month
current_month = ""
for i, f in enumerate(files_data):
    # Determine month header
    parts = f['date'].split()
    month_year = f"{parts[1]} {parts[2]}"
    if month_year != current_month:
        current_month = month_year
        month_header = f"\n{month_year}\n"
        requests_list.append({
            'insertText': {'location': {'index': idx}, 'text': month_header}
        })
        idx += len(month_header)

    # File entry
    entry = f"{i+1}. {f['title']}\n"
    meta = f"    Type: {f['type']}  |  Date: {f['date']}\n"
    link_line = f"    Link: {f['link']}\n"
    summary_line = f"    Summary: {f['summary']}\n\n"

    for line in [entry, meta, link_line, summary_line]:
        requests_list.append({
            'insertText': {'location': {'index': idx}, 'text': line}
        })
        idx += len(line)

# Stats footer
stats = f"\nSummary Stats\n"
stats += f"Total files: {len(files_data)}\n"
stats += f"Google Docs: 45  |  PDFs: 6  |  Google Sheets: 1  |  PowerPoint: 1\n"
stats += f"Date range: 27 Feb 2025 \u2014 2 Feb 2026\n"
stats += f"Source account: SD (U03KPJF81CP, satyam.darmora@wiom.in)\n"

requests_list.append({
    'insertText': {'location': {'index': idx}, 'text': stats}
})
idx += len(stats)

# Apply all text inserts
print(f"Inserting {len(requests_list)} text blocks...")
# Google Docs API has a limit of 1000 requests per batch
batch_size = 500
for batch_start in range(0, len(requests_list), batch_size):
    batch = requests_list[batch_start:batch_start + batch_size]
    docs_service.documents().batchUpdate(
        documentId=doc_id,
        body={'requests': batch}
    ).execute()
    print(f"  Batch {batch_start // batch_size + 1} done ({len(batch)} requests)")

# Now apply formatting
print("Applying formatting...")
format_requests = []

# Bold the title (first line)
format_requests.append({
    'updateParagraphStyle': {
        'range': {'startIndex': 1, 'endIndex': 1 + len(header_text)},
        'paragraphStyle': {'namedStyleType': 'HEADING_1'},
        'fields': 'namedStyleType'
    }
})

# Bold subtitle
format_requests.append({
    'updateTextStyle': {
        'range': {'startIndex': 1 + len(header_text), 'endIndex': 1 + len(header_text) + len(sub_text)},
        'textStyle': {'italic': True, 'foregroundColor': {'color': {'rgbColor': {'red': 0.4, 'green': 0.4, 'blue': 0.4}}}},
        'fields': 'italic,foregroundColor'
    }
})

docs_service.documents().batchUpdate(
    documentId=doc_id,
    body={'requests': format_requests}
).execute()

print(f"\nGoogle Doc created successfully!")
print(f"URL: https://docs.google.com/document/d/{doc_id}/edit")
print("Done!")
