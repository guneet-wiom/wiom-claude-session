"""
Creates a professionally formatted Google Doc with all docs/PDFs shared by SD.
v3 - Grouped by topic/relevance, with actual Google Doc links (or Slack links for PDFs).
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

# ── File data grouped by topic ──────────────────────────────────
categories = [
    {
        "name": "Brand Strategy & Positioning",
        "files": [
            {"title": "Wiom Messaging Architecture v1.0", "type": "Google Doc", "date": "17 Dec 2025",
             "summary": "Structured messaging framework defining Wiom\u2019s core value propositions, proof points, and communication hierarchy.",
             "url": "https://docs.google.com/document/d/1C2Dzi-1yUc8obluN7IX9IOYmyqky91DOiQ8kSX8qZnE/edit"},
            {"title": "Wiom Brand Tone Document", "type": "Google Doc", "date": "17 Dec 2025",
             "summary": "Brand tone and voice guidelines defining how Wiom should communicate across all customer-facing touchpoints.",
             "url": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A41FWPL93/wiom_brand_tone_document"},
            {"title": "Wiom Reset_Agency.pdf", "type": "PDF", "date": "19 Dec 2025",
             "summary": "Agency briefing deck for Wiom\u2019s brand reset initiative, outlining new direction, positioning, and creative expectations.",
             "url": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A4KMDRBCJ/wiom_reset_agency.pdf"},
            {"title": "Positioning - Partner", "type": "Google Doc", "date": "28 Jan 2026",
             "summary": "Positioning strategy document defining how Wiom should be perceived by its channel partners and distribution network.",
             "url": "https://docs.google.com/document/d/1VU2rUr3ZTmSPSiEsOc7F8NgH5pvJGYLmOAZgCE4q8F8/edit"},
            {"title": "Pay G Positioning.pdf", "type": "PDF", "date": "4 Dec 2025",
             "summary": "Positioning strategy deck for Wiom\u2019s Pay-G product, defining target audience, messaging, and differentiation.",
             "url": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A2CK7AWJU/pay_g_positioning.pdf"},
            {"title": "Emotional Truth", "type": "Google Doc", "date": "29 Nov 2025",
             "summary": "Working draft exploring the emotional insight driving Wiom\u2019s brand narrative and customer connection strategy.",
             "url": "https://docs.google.com/document/d/1gNY-Av0193RBzLb1ii_NBCKtIOTJTqxWJBvO3vVdBbg/edit"},
            {"title": "Emotional Truth.pdf", "type": "PDF", "date": "4 Dec 2025",
             "summary": "Brand strategy document exploring the core emotional truth behind Wiom\u2019s customer experience and its role in communications.",
             "url": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A1MLW7EEQ/emotional_truth__1_.pdf"},
            {"title": "Wiom Brand Problem Statement", "type": "Google Doc", "date": "7 Oct 2025",
             "summary": "Focused document defining the key brand perception and communication challenges Wiom faces in its target market.",
             "url": "https://docs.google.com/document/d/13y8ZqJJ64Oyz9ywFrQ8nsM1VoVzu2wmt25L9jv0Z140/edit"},
            {"title": "Problem Statement - Wiom v Oct 12, 2025", "type": "Google Doc", "date": "12 Oct 2025",
             "summary": "Articulation of Wiom\u2019s core business and brand challenges as of October 2025, framing key problems to solve.",
             "url": "https://docs.google.com/document/d/1y-4_BqxgCgF5Xcal_qPMR2KykK_-RU7jxm5Az87PGuA/edit"},
            {"title": "WIOM 2.0.pdf", "type": "PDF", "date": "1 Nov 2025",
             "summary": "Strategic deck presenting the Wiom 2.0 vision covering product evolution, new business model, and growth roadmap.",
             "url": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09Q3NN6JHL/wiom_2.0.pdf"},
            {"title": "System Thinking - Wiom", "type": "Google Doc", "date": "28 Sep 2025",
             "summary": "Systems-thinking approach to understanding Wiom\u2019s interconnected business challenges across product and marketing.",
             "url": "https://docs.google.com/document/d/1QTZwWIhXBuMK9yY229Ky-2V3vxK7qjYojLi_5wAB7Mo/edit"},
        ]
    },
    {
        "name": "Campaign Planning & Execution",
        "files": [
            {"title": "Campaign - Reassurance_Feb2", "type": "Google Doc", "date": "2 Feb 2026",
             "summary": "Campaign brief for reassurance-themed marketing communications targeting Wiom customers, trust-building and retention messaging.",
             "url": "https://docs.google.com/document/d/1AKULODeOpwoDqP2hdR3EVNzfM_GoxMeS3LXA8o89S-I/edit"},
            {"title": "Reassurance films", "type": "Google Doc", "date": "30 Jan 2026",
             "summary": "Creative brief and script concepts for reassurance-themed video content aimed at building customer confidence in Wiom.",
             "url": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0ACSKUBARE/reassurance_films"},
            {"title": "RWGKN Launch \u2014 Week-1 Execution Playbook", "type": "Google Doc", "date": "26 Jan 2026",
             "summary": "Detailed week-one execution plan for the Republic Day launch campaign with tasks, owners, and timelines.",
             "url": "https://docs.google.com/document/d/1Lj7hTJM3wjmseanJ0-eMGF20WRc55oNLAmqI7t-kgpw/edit"},
            {"title": "Jan 26 - Requirements", "type": "Google Doc", "date": "14 Jan 2026",
             "summary": "Requirements document listing all creative, tech, and operational needs for the January 26 Republic Day launch.",
             "url": "https://docs.google.com/document/d/1HrA2RHQo8x8o9I1XtXMHzv-jBpKpZWhU3e6lbm-V_BQ/edit"},
            {"title": "Perf Ads - Jan 26", "type": "Google Doc", "date": "18 Jan 2026",
             "summary": "Performance advertising plan and creatives strategy for Wiom\u2019s January 26 Republic Day campaign push.",
             "url": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0A9B6WHQ3G/perf_ads-_jan_26"},
            {"title": "Campaign Live - Jan 10", "type": "Google Doc", "date": "10 Jan 2026",
             "summary": "Live campaign tracker and brief for marketing campaigns that went live on 10 January 2026.",
             "url": "https://docs.google.com/document/d/1mA13h_Vzdg7LFdKG-Q9JoLfasUq0l7fgg-1oGtKs3a0/edit"},
            {"title": "Jan 10 Launch", "type": "Google Doc", "date": "19 Dec 2025",
             "summary": "Launch plan document detailing strategy, timelines, and deliverables for the January 10, 2026 campaign rollout.",
             "url": "https://docs.google.com/document/d/1_Gyv14SLrHAX6xIrCgWPnKENu5KT6QQ74YPBvyI-Af4/edit"},
            {"title": "Budgeting - 10-26 Campaigns", "type": "Google Doc", "date": "9 Jan 2026",
             "summary": "Budget allocation and planning document for marketing campaigns running from January 10 to January 26, 2026.",
             "url": "https://docs.google.com/document/d/11NUhmBfDn5xnxopjHc_1Q9UuSC9yALNCyeU-EWzma8I/edit"},
            {"title": "Online Nomenclature", "type": "Google Doc", "date": "10 Jan 2026",
             "summary": "Standardized naming conventions and taxonomy for Wiom\u2019s online campaigns, ads, UTMs, and digital assets.",
             "url": "https://docs.google.com/document/d/1mZ19la92zCVuadxICrS68_PdHsWTbTnp3s7VxsWcLzw/edit"},
            {"title": "How to Brief an Agency?", "type": "Google Doc", "date": "18 Dec 2025",
             "summary": "Internal guide teaching Wiom team members how to write effective creative briefs for external advertising agencies.",
             "url": "https://docs.google.com/document/d/1z6s1JZRPU6kBfsAUSf-ao9qGpSOKz3Nr4384-PraUd4/edit"},
            {"title": "Category Film AI", "type": "Google Doc", "date": "20 Dec 2025",
             "summary": "Creative concept and script for a category-level brand film, potentially using AI tools for production or ideation.",
             "url": "https://docs.google.com/document/d/1tm-MujaFBjqLYFAObLG5QFvekiSkfeDKfOHoSv06opo/edit"},
            {"title": "WIOM Q1\u2013Q3 2026 Marketing & Offline Strategy Note", "type": "Google Doc", "date": "26 Dec 2025",
             "summary": "Comprehensive marketing and offline strategy note covering Wiom\u2019s plans for Q1 through Q3 of 2026.",
             "url": "https://docs.google.com/document/d/1zwqI4Zg7aRv0b1TZQSu--nPsYQ2i9Nj_yJzsownsATU/edit"},
            {"title": "Wiom Growth Hacks 2030.pptx", "type": "PowerPoint", "date": "20 Sep 2025",
             "summary": "Presentation deck outlining long-term growth hacking strategies and innovative tactics for Wiom targeting 2030 vision.",
             "url": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09GNN27EJV/wiom_growth_hacks_2030.pptx"},
        ]
    },
    {
        "name": "Brand Campaigns & Creative Concepts",
        "files": [
            {"title": "Humari Gali Mein Wiom", "type": "Google Doc", "date": "22 Nov 2025",
             "summary": "Hyperlocal marketing campaign concept targeting community-level brand awareness and adoption of Wiom services.",
             "url": "https://docs.google.com/document/d/1rL6IsJjVmMmnLU4rs55Lt2sUNoVthVarQ19iZVZ60tM/edit"},
            {"title": "Humara Wala Wiom", "type": "Google Doc", "date": "16 Nov 2025",
             "summary": "Brand campaign concept focused on building local ownership and community pride around the Wiom service.",
             "url": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09U1P8UZ8Q/humara_wala_wiom"},
            {"title": "Bharosemand Wiom", "type": "Google Doc", "date": "15 Nov 2025",
             "summary": "Trust-building campaign concept positioning reliability and dependability as core Wiom brand attributes.",
             "url": "https://docs.google.com/document/d/1uDyoUKyIAv8ifoYehHBI4DKIpOZ7q9wCIdo8ZnFKiQc/edit"},
            {"title": "Jan 26, The New Paradigm", "type": "Google Doc", "date": "14 Nov 2025",
             "summary": "Strategic vision document for Wiom\u2019s Jan 26 Republic Day milestone, outlining a new business and brand paradigm.",
             "url": "https://docs.google.com/document/d/1gP_hlh6TNDLxqAHIEQV5zQUlaRUpHvwlHm4VcwjXWhk/edit"},
        ]
    },
    {
        "name": "CRM & Customer Communications",
        "files": [
            {"title": "CRM - Framework - Phase A Complete", "type": "Google Doc", "date": "23 Jan 2026",
             "summary": "CRM strategy framework document marking completion of Phase A, covering customer segmentation and communication flows.",
             "url": "https://docs.google.com/document/d/1xLZl52grRo9cgn_3EGQLKs-fSP6yQgD30KG85tAfML4/edit"},
            {"title": "CRM - Jan 26 Live", "type": "Google Doc", "date": "23 Jan 2026",
             "summary": "CRM campaign plan and configuration details for communications going live around Republic Day (Jan 26) 2026.",
             "url": "https://docs.google.com/document/d/1J2ZoCnrgUwqS_ve9yw-Te3mmNYxk6QPasMtHuIChrbQ/edit"},
            {"title": "CRM Old Framework", "type": "Google Doc", "date": "16 Dec 2025",
             "summary": "Legacy CRM communication framework documenting previous customer relationship management approach for reference.",
             "url": "https://docs.google.com/document/d/1wTrCNUKPTJgpkIXOrHUx903XSYzqmccnM0gWEBt9or8/edit"},
            {"title": "Reminder Framework", "type": "Google Doc", "date": "28 Nov 2025",
             "summary": "CRM framework for automated reminder communications covering recharge nudges, expiry alerts, and re-engagement.",
             "url": "https://docs.google.com/document/d/1CkSgZ85keaUkM1Yc1WWytZ8O2IHdTuJvqsHveOE_AR8/edit"},
            {"title": "Cx Script", "type": "Google Doc", "date": "9 Jan 2026",
             "summary": "Customer experience call and chat scripts for Wiom\u2019s support team to handle customer queries and complaints.",
             "url": "https://docs.google.com/document/d/1ovfqbBmUIj8B2R284lNgGyxn-TzRJecG8-Ejpj25pLA/edit"},
            {"title": "Disintermediation Comms (Partner/Customer)", "type": "Google Doc", "date": "26 Nov 2025",
             "summary": "Communication strategy for managing disintermediation \u2014 direct customer relationships bypassing traditional partner channels.",
             "url": "https://docs.google.com/document/d/1J46LK3vuRf0KKT_y93RPMT0e_4wEzHdMe_VgjiWZTog/edit"},
        ]
    },
    {
        "name": "Product \u2014 Pay-as-you-Go (PayG)",
        "files": [
            {"title": "Internal Note: Setting the Right Expectations for PayG Go-Live", "type": "Google Doc", "date": "25 Jan 2026",
             "summary": "Internal memo setting realistic expectations for the Pay-as-you-Go product launch across teams and stakeholders.",
             "url": "https://docs.google.com/document/d/1nwcz--AS5OW_opp66P42QZpK6i2yMCufyuDxAdYQk8c/edit"},
            {"title": "PayG Testing", "type": "Google Doc", "date": "27 Nov 2025",
             "summary": "Testing plan and checklist for the Pay-as-you-Go product launch, covering scenarios and acceptance criteria.",
             "url": "https://docs.google.com/document/d/1tsR_RAVbwl0xiR86sDvu7J5zNfkcIb2WHgRJNle32Zk/edit"},
            {"title": "Pay As You Backend", "type": "Google Doc", "date": "18 Nov 2025",
             "summary": "Backend technical requirements and system design for Wiom\u2019s Pay-as-you-Go product infrastructure and billing logic.",
             "url": "https://docs.google.com/document/d/1liGJvk6shddNJrsfpJouNz8-cpil-2F8r7swp0UjJxY/edit"},
            {"title": "Wiom Exit & Transition Guide", "type": "Google Doc", "date": "25 Jan 2026",
             "summary": "Guide documenting the exit and transition process for Wiom customers or partners moving between plans or leaving.",
             "url": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0AAL2KNDDH/wiom_exit___transition_guide"},
            {"title": "Refund Mechanism", "type": "Google Doc", "date": "18 Nov 2025",
             "summary": "Process document defining Wiom\u2019s customer refund policy, eligibility criteria, workflow, and turnaround times.",
             "url": "https://docs.google.com/document/d/1hFY8HVsnXIjMOSAVEjgHWoz9mxmk9mRHTfguVl6sMnE/edit"},
        ]
    },
    {
        "name": "Customer Support & Feedback",
        "files": [
            {"title": "CS - Reclassification", "type": "Google Doc", "date": "25 Nov 2025",
             "summary": "Customer support ticket reclassification framework to improve issue categorization, routing, and resolution tracking.",
             "url": "https://docs.google.com/document/d/1sBJvHtbSk_2I_JUkINbC3uHSLzfN1eY0mQHQvXyBeH8/edit"},
            {"title": "Feedback FILTER Wiom Jan 24", "type": "Google Doc", "date": "24 Jan 2026",
             "summary": "Compiled and filtered customer/team feedback collected around January 2026, organized for actionable insights.",
             "url": "https://docs.google.com/document/d/1hTmFfZ4nrPZ842AU4x2RzqTlZDhUFI1FYPR-fNq5i54/edit"},
        ]
    },
    {
        "name": "Celebrity & Engagement Programs",
        "files": [
            {"title": "Rohit as a Key to Unlock", "type": "Google Doc", "date": "3 Sep 2025",
             "summary": "Strategy on leveraging Rohit Sharma\u2019s brand association as a key unlock for customer trust and acquisition.",
             "url": "https://docs.google.com/document/d/1SP08-_KGdCW8V7JfXnNLRWqgo_SA2hCPGTgMOIN76hk/edit"},
            {"title": "Rohit Lottery - Why and How", "type": "Google Doc", "date": "9 Nov 2025",
             "summary": "Strategy document explaining the rationale and mechanics of a Rohit Sharma-themed lottery campaign for engagement.",
             "url": "https://docs.google.com/document/d/1V-0JWLK4DGP51rZU2keu6F10iRb1yammdoxKCVq2gX0/edit"},
            {"title": "Lottery v3", "type": "Google Doc", "date": "20 Sep 2025",
             "summary": "Third iteration of the customer lottery/rewards campaign design, with updated mechanics and prize structure.",
             "url": "https://docs.google.com/document/d/1apfNe99gdpAwS1S13tqI2EIEkVXz70CNJBtDfgTO4fc/edit"},
        ]
    },
    {
        "name": "Strategic Planning & OKRs",
        "files": [
            {"title": "March 31 Objective \u2014 Wiom Anchored", "type": "Google Doc", "date": "27 Jan 2026",
             "summary": "Goal-setting document outlining Wiom\u2019s key business objectives and milestones to be achieved by 31 March 2026.",
             "url": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F0ABXSKGCL8/march_31_objective_____wiom_anchored"},
            {"title": "Wiom Planning - Nov 2025", "type": "Google Doc", "date": "2 Nov 2025",
             "summary": "Monthly planning document outlining Wiom\u2019s marketing, product, and operational priorities for November 2025.",
             "url": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F09Q2CUHVSP/wiom_planning_-_nov_2025_"},
            {"title": "OKR Final \u2014 May 26, 2025", "type": "Google Doc", "date": "28 May 2025",
             "summary": "Finalized OKRs (Objectives and Key Results) for Wiom, setting measurable goals across teams for the quarter.",
             "url": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F08TVU0UF47/okr_final_may26__2025"},
            {"title": "Pre Read \u2014 From Firefighting to Forward March.pdf", "type": "PDF", "date": "28 May 2025",
             "summary": "Pre-read for a leadership session on transitioning Wiom from reactive firefighting to proactive strategic execution.",
             "url": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F08U6R2G5BQ/pre_read___from_firefighting_to_forward_march_.pdf"},
        ]
    },
    {
        "name": "Operations, HR & Ways of Working",
        "files": [
            {"title": "Wiom \u2014 Ways of Working (31 Mar 2025)", "type": "Google Doc", "date": "19 Apr 2025",
             "summary": "Operating playbook defining Wiom\u2019s team workflows, meeting cadences, decision-making norms, and accountability.",
             "url": "https://docs.google.com/document/d/1D31lZpaZ-ihKx2Y716P8_w2mBfP35u4F7vWVVwAt0XQ/edit"},
            {"title": "Wiom Performance & Potential Rating Framework", "type": "Google Doc", "date": "16 Apr 2025",
             "summary": "HR framework for evaluating employee performance and potential at Wiom, used for appraisals and talent management.",
             "url": "https://docs.google.com/document/d/1TvhhFg6EfZlupf-0dCUg4i_UIo5kquo974iRG2zoyZ4/edit"},
            {"title": "BDO Training Needs", "type": "Google Doc", "date": "8 Aug 2025",
             "summary": "Training needs assessment for Business Development Officers identifying skill gaps, modules, and development priorities.",
             "url": "https://docs.google.com/document/d/137KyKYUol9xdfALTDzSAGQ8OjINIUmGqWN9FH2TZ-Ho/edit"},
            {"title": "BDO Hiring", "type": "Google Doc", "date": "13 Jul 2025",
             "summary": "Hiring plan and requirements for Business Development Officers including role profiles and sourcing strategy.",
             "url": "https://docs.google.com/document/d/15beabY9Tsoa9qh0nSs55CccLSnLwC41Cz_JfvV__2Iw/edit"},
            {"title": "ELT Inputs - Supply Behaviour", "type": "Google Sheet", "date": "15 Nov 2025",
             "summary": "Data sheet capturing executive leadership team inputs on supply-side partner behaviour patterns and operational insights.",
             "url": "https://docs.google.com/spreadsheets/d/1KikvHWo2iQyVI_8d0eVo2a7_q7I61iXBV1vIjwSMlN8/edit"},
        ]
    },
    {
        "name": "Industry & External Reference",
        "files": [
            {"title": "Indus Valley Annual Report 2025.pdf", "type": "PDF", "date": "27 Feb 2025",
             "summary": "Indus Valley\u2019s annual report for 2025, covering the Indian startup ecosystem landscape, trends, and funding data.",
             "url": "https://wiomworkspace.slack.com/files/U03QERL9K5F/F08FAERM2JY/indus_valley_annual_report_2025.pdf"},
        ]
    },
]

# ── Build the document ─────────────────────────────────────────
print("Creating document...")
doc = docs_service.documents().create(body={
    'title': 'SD (Satyam Darmora) \u2014 Document Index \u2014 Grouped by Topic'
}).execute()
doc_id = doc['documentId']
print(f"Doc ID: {doc_id}")

# We'll build text first, track positions, then apply formatting + links
all_text = ""
format_ranges = []       # (start, end, style_type)
file_title_ranges = []   # for bold formatting
type_badge_ranges = []   # for gray type labels
summary_ranges = []      # for italic summaries
link_ranges = []         # (start, end, url) for hyperlinks
date_ranges = []         # for gray date text

# ── Header ──
title_line = "SD (Satyam Darmora) \u2014 Document Index\n"
all_text += title_line
format_ranges.append((1, 1 + len(title_line) - 1, 'HEADING_1'))

subtitle = "All docs, PDFs, and files shared on Slack  \u2502  Feb 2025 \u2013 Feb 2026  \u2502  54 files  \u2502  Grouped by relevance\n\n"
all_text += subtitle

# ── Summary stats block ──
stats_header = "Overview\n"
all_text += stats_header
stats_start = len(all_text) - len(stats_header) + 1
format_ranges.append((stats_start, stats_start + len(stats_header) - 1, 'HEADING_2'))

total_files = sum(len(cat['files']) for cat in categories)
stats_body = (
    f"Shared by:\tSatyam Darmora (SD)  \u2014  satyam.darmora@wiom.in\n"
    f"Period:\t\tFebruary 2025 \u2013 February 2026\n"
    f"Total files:\t{total_files}  (45 Google Docs  \u00b7  6 PDFs  \u00b7  1 Google Sheet  \u00b7  1 PPTX  \u00b7  1 Doc)\n"
    f"Categories:\t{len(categories)} topic groups\n"
    f"Compiled:\t22 February 2026\n\n"
)
all_text += stats_body

# Separator
sep = "\u2500" * 60 + "\n\n"
all_text += sep

# ── File entries grouped by category ──
file_counter = 0
for cat in categories:
    # Category heading
    cat_text = f"{cat['name']}\n"
    cat_start = len(all_text) + 1
    all_text += cat_text
    format_ranges.append((cat_start, cat_start + len(cat_text) - 1, 'HEADING_2'))
    all_text += "\n"

    for f in cat['files']:
        file_counter += 1

        # Number + Title (title will be hyperlinked)
        num_prefix = f"{file_counter}.  "
        title_text = f"{f['title']}"
        type_text = f"  [{f['type']}]"
        date_text = f"  \u2014  {f['date']}"
        title_line_full = num_prefix + title_text + type_text + date_text + "\n"

        line_start = len(all_text) + 1
        all_text += title_line_full

        # Track title for bold + hyperlink
        title_start = line_start + len(num_prefix)
        title_end = title_start + len(title_text)
        file_title_ranges.append((title_start, title_end))
        link_ranges.append((title_start, title_end, f['url']))

        # Track type badge for gray color
        type_start = title_end
        type_end = type_start + len(type_text)
        type_badge_ranges.append((type_start, type_end))

        # Track date for gray
        date_start = type_end
        date_end = date_start + len(date_text)
        date_ranges.append((date_start, date_end))

        # Summary
        summary_text = f"     {f['summary']}\n\n"
        sum_start = len(all_text) + 1
        all_text += summary_text
        summary_ranges.append((sum_start, sum_start + len(summary_text) - 2))

    # Small separator between categories
    cat_sep = "\n"
    all_text += cat_sep

# ── Footer ──
footer_sep = "\u2500" * 60 + "\n"
all_text += footer_sep
footer_text = "End of document. Auto-generated from Slack data by Claude Code on 22 Feb 2026.\n"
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
            'fontSize': {'magnitude': 10.5, 'unit': 'PT'},
            'foregroundColor': {'color': {'rgbColor': {'red': 0.45, 'green': 0.45, 'blue': 0.45}}}
        },
        'fields': 'italic,fontSize,foregroundColor'
    }
})

# 3. File titles - bold, link color
for start, end in file_title_ranges:
    fmt_requests.append({
        'updateTextStyle': {
            'range': {'startIndex': start, 'endIndex': end},
            'textStyle': {
                'bold': True,
                'fontSize': {'magnitude': 11, 'unit': 'PT'},
                'foregroundColor': {'color': {'rgbColor': {'red': 0.07, 'green': 0.34, 'blue': 0.73}}}
            },
            'fields': 'bold,fontSize,foregroundColor'
        }
    })

# 4. Hyperlinks on titles
for start, end, url in link_ranges:
    fmt_requests.append({
        'updateTextStyle': {
            'range': {'startIndex': start, 'endIndex': end},
            'textStyle': {
                'link': {'url': url}
            },
            'fields': 'link'
        }
    })

# 5. Type badges - gray, smaller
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

# 6. Date text - gray, smaller
for start, end in date_ranges:
    fmt_requests.append({
        'updateTextStyle': {
            'range': {'startIndex': start, 'endIndex': end},
            'textStyle': {
                'fontSize': {'magnitude': 9, 'unit': 'PT'},
                'foregroundColor': {'color': {'rgbColor': {'red': 0.5, 'green': 0.5, 'blue': 0.5}}}
            },
            'fields': 'fontSize,foregroundColor'
        }
    })

# 7. Summaries - gray, smaller italic
for start, end in summary_ranges:
    fmt_requests.append({
        'updateTextStyle': {
            'range': {'startIndex': start, 'endIndex': end},
            'textStyle': {
                'italic': True,
                'fontSize': {'magnitude': 9.5, 'unit': 'PT'},
                'foregroundColor': {'color': {'rgbColor': {'red': 0.4, 'green': 0.4, 'blue': 0.4}}}
            },
            'fields': 'italic,fontSize,foregroundColor'
        }
    })

# 8. Footer - gray italic small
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

# 9. Set default body font to Inter
fmt_requests.append({
    'updateTextStyle': {
        'range': {'startIndex': 1, 'endIndex': len(all_text)},
        'textStyle': {
            'weightedFontFamily': {'fontFamily': 'Inter', 'weight': 400}
        },
        'fields': 'weightedFontFamily'
    }
})

# Send in batches (400 ops each to stay under API limits)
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
