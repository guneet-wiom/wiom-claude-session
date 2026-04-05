import os
from dotenv import load_dotenv
load_dotenv(r'C:\credentials\.env')

from docx import Document
from docx.shared import Pt, Inches, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn

doc = Document()

# Style setup
style = doc.styles['Normal']
font = style.font
font.name = 'Arial'
font.size = Pt(10.5)

for i in range(1, 4):
    h = doc.styles[f'Heading {i}']
    h.font.color.rgb = RGBColor(0x1a, 0x1a, 0x1a)
    h.font.name = 'Arial'

def add_table(headers, rows, col_widths=None):
    table = doc.add_table(rows=1 + len(rows), cols=len(headers))
    table.style = 'Light Grid Accent 1'
    table.alignment = WD_TABLE_ALIGNMENT.LEFT

    # Headers
    for i, h in enumerate(headers):
        cell = table.rows[0].cells[i]
        cell.text = h
        for p in cell.paragraphs:
            for run in p.runs:
                run.bold = True
                run.font.size = Pt(9.5)

    # Rows
    for r_idx, row in enumerate(rows):
        for c_idx, val in enumerate(row):
            cell = table.rows[r_idx + 1].cells[c_idx]
            cell.text = str(val)
            for p in cell.paragraphs:
                for run in p.runs:
                    run.font.size = Pt(9.5)
                    if r_idx == len(rows) - 1 and rows[-1][0] in ('Total', 'TOTAL'):
                        run.bold = True

    doc.add_paragraph()
    return table

def bold_para(label, text):
    p = doc.add_paragraph()
    run = p.add_run(label)
    run.bold = True
    p.add_run(text)
    return p

# ============================================================
# TITLE
# ============================================================
title = doc.add_heading('Offline Campaign Plan: Mumbai & UP', level=0)

# ============================================================
# OVERVIEW
# ============================================================
doc.add_heading('Overview', level=1)

doc.add_paragraph(
    'Two offline campaigns for Mumbai and UP, each with a distinct objective, '
    'running on coordinated timelines.'
)
doc.add_paragraph(
    'Online campaigns launch around April 15 and are independent of both offline campaigns.'
)

doc.add_heading('Campaign 1 \u2014 Consumer Demand Experiment', level=2)
doc.add_paragraph(
    'Test whether physical offline presence accelerates the journey from curiosity to booking. '
    'Track the full chain: offline exposure \u2192 G1 check \u2192 app install \u2192 booking \u2192 connection. '
    'This is a controlled experiment with matched test/control zones \u2014 not a scaling decision. '
    'Offline remains a hypothesis until causation is proven.'
)

doc.add_heading('Campaign 2 \u2014 CSP Confidence Play', level=2)
doc.add_paragraph(
    'The revamped Partner App launches April 10. This launch should be accompanied by signals '
    'of a restart of CSP business momentum with Wiom. Consumer-facing messaging deployed across '
    'CSP serviceable areas so that when partners open the new app, they already see Wiom branding '
    'in their neighborhood. The materials say \u201cRecharge-wala Ghar ka Net\u201d \u2014 the timing '
    'and geography say \u201cWiom is investing heavily in your zone.\u201d'
)
doc.add_paragraph(
    'Campaign 2 is not an experiment. No test/control needed. '
    'It is a one-time confidence signal timed to a product milestone.'
)

# ============================================================
# CAMPAIGN 1
# ============================================================
doc.add_heading('Campaign 1: Design', level=1)

bold_para('Status: ', 'Wave 1 approved at Rs 4.27L. Subsequent waves gated on Wave 1 results.')
bold_para('Cities: ', 'Mumbai, Agra, Lucknow, Prayagraj')

bold_para('Design: ', '3 test zones + 3 matched control zones per city (one each of P1/P2/P3)')
bullets = [
    'P1 (Blackout): sunpacks + flyers',
    'P2 (High Digital): flyers only',
    'P3 (Partner-Dense): flyers + stickers',
    'Unique QR/UTM per city, zone type, and material',
]
for b in bullets:
    doc.add_paragraph(b, style='List Bullet')

doc.add_heading('Wave 1 breakdown', level=3)

add_table(
    ['City', 'Deployed Grids', 'Control Grids', 'Sunpacks', 'Flyers', 'Stickers', 'Cost'],
    [
        ['Mumbai', '21', '21', '1,533', '48,349', '4,599', 'Rs 1,81,603'],
        ['Agra', '15', '15', '705', '20,315', '2,115', 'Rs 86,078'],
        ['Prayagraj', '15', '15', '625', '20,315', '1,875', 'Rs 82,350'],
        ['Lucknow', '15', '15', '625', '18,285', '1,875', 'Rs 77,032'],
        ['Total', '66', '66', '3,488', '1,07,264', '10,464', 'Rs 4,27,063'],
    ]
)

doc.add_heading('Pre-conditions (before Campaign 1 goes live)', level=3)
preconditions = [
    'Every deployed grid confirmed serviceable \u2014 CSP can install within 72 hours. Remove grid if not.',
    'Booking expectation screen (\u201cYour technician will visit within 48-72 hours\u201d) live in app. Do not replicate the Delhi backlog problem in new markets.',
    'Test/control zones matched. No blanket deployment.',
]
for pc in preconditions:
    doc.add_paragraph(pc, style='List Bullet')

doc.add_heading('Graduation criteria (locked)', level=3)
doc.add_paragraph('Offline graduates from experiment to channel only if ALL are met:')
grad_criteria = [
    'Statistically significant G1 lift (p<0.05) sustained over ~14 days',
    'Directional signal that G1 \u2192 booking conversion is not weaker than baseline',
    'No serviceability-driven brand damage',
    'Early indication that offline exposure improves conversion vs control',
]
for gc in grad_criteria:
    doc.add_paragraph(gc, style='List Bullet')

bold_para('Kill-switch: ', 'Pause zone type if offline CAC > 3x digital CAC for 5+ consecutive days.')

bold_para(
    'Gating for future waves: ',
    'Wave 2 unlocks only if Wave 1 shows G1 lift at p<0.05 after 14 days. '
    'Wave 3 requires Wave 2 results. Total committed today: Rs 4.27L on experiment only.'
)

# ============================================================
# CAMPAIGN 2
# ============================================================
doc.add_heading('Campaign 2: Design', level=1)

bold_para('Scope:', '')
scope_items = [
    '22 towns: Mumbai + 21 UP towns',
    '321 active CSPs',
    'Deployment across each CSP\u2019s serviceable area (derived from actual serviceability data)',
    'Materials: Sunpacks and stickers. No flyers, no billboards.',
    'Same consumer-facing creative as Delhi',
]
for s in scope_items:
    doc.add_paragraph(s, style='List Bullet')

doc.add_heading('Quantity approach', level=3)
doc.add_paragraph(
    'Material quantities are driven by net serviceable area per city, not partner count. '
    'Pole density was calibrated per market type from Delhi actuals, adjusted for each town\u2019s '
    'urban infrastructure, and 25% deployment density applied \u2014 enough for a CSP to encounter '
    'Wiom branding multiple times in their daily routine without saturating the area. Net serviceable '
    'area accounts for overlap between CSPs sharing territory, measured from 68,148 actual '
    'serviceability points. Full methodology in Appendix.'
)

doc.add_heading('Campaign 2 cost options', level=3)

add_table(
    ['', 'Units', 'Cost'],
    [
        ['Option A: Sunpacks only', '22,612 sunpacks', 'Rs 8.14L'],
        ['Option B: Sunpacks + Stickers', '22,612 sunpacks + 67,652 stickers', 'Rs 9.97L'],
    ]
)

doc.add_paragraph(
    'Stickers add Rs 1.83L for 3x the unit volume \u2014 walls and shop fronts in the CSP\u2019s '
    'immediate vicinity. Sunpacks alone cover poles along main roads.'
)

bold_para('Unit costs: ', 'Sunpacks Rs 36, Stickers Rs 2.7.')

bold_para(
    'Success metric: ',
    'Qualitative \u2014 CSPs in deployed areas report noticing Wiom branding around the app launch, '
    'measured via field team feedback.'
)

# ============================================================
# TIMELINES
# ============================================================
doc.add_heading('Combined Timelines: Three Options', level=1)

doc.add_heading('Option 1: Campaign 2 first, Campaign 1 follows', level=2)

add_table(
    ['Date', 'Event'],
    [
        ['Apr 10', 'Campaign 2 deployed \u2014 all 22 towns, 321 CSPs. Partner App launch.'],
        ['~Apr 15', 'Online campaigns go live (Mumbai/UP)'],
        ['Apr 15-22', 'Online baseline period'],
        ['Apr 23', 'Campaign 1 Wave 1 goes live (Mumbai, Agra, Lucknow, Prayagraj)'],
        ['May 7', 'Campaign 1 14-day checkpoint'],
    ]
)

doc.add_paragraph(
    'Campaign 2 materials have 7-10 day shelf life. By Apr 23, largely degraded. '
    'Campaign 1\u2019s test/control zones launch clean. All 321 CSPs get the confidence play.'
)

doc.add_heading('Option 2: Both campaigns launch together, separate cities', level=2)

add_table(
    ['Date', 'Event'],
    [
        ['Apr 10', 'Campaign 2 deployed in 18 UP towns only (excludes Mumbai, Agra, Lucknow, Prayagraj)'],
        ['Apr 10', 'Campaign 1 Wave 1 goes live (Mumbai, Agra, Lucknow, Prayagraj). Partner App launch.'],
        ['Apr 24', 'Campaign 1 14-day checkpoint'],
    ]
)

p = doc.add_paragraph()
run = p.add_run('Trade-off: ')
run.bold = True
p.add_run(
    '206 of 321 CSPs (64%) \u2014 including all 166 Mumbai CSPs \u2014 do not get Campaign 2. '
    'Beyond test/control contamination, running two campaigns with different deployment logics in '
    'the same city risks inaccurate deployment due to loss in translation across multiple people '
    'in the chain of communication.'
)

doc.add_heading('Option 3: Both campaigns launch April 10, Campaign 1 in smaller cities', level=2)

add_table(
    ['Date', 'Event'],
    [
        ['Apr 10', 'Campaign 1 Wave 1 goes live in Meerut, Bareilly, Gorakhpur, Muzaffarnagar'],
        ['Apr 10', 'Campaign 2 deployed in remaining 18 towns (excludes Campaign 1 cities). Partner App launch.'],
        ['~Apr 15', 'Online campaigns go live (Mumbai/UP)'],
        ['Apr 24', 'Campaign 1 14-day checkpoint'],
    ]
)

doc.add_paragraph(
    'All 321 CSPs get coverage on April 10 \u2014 either Campaign 1 or Campaign 2 materials. '
    'No city runs both campaigns. Trade-off: Campaign 1 runs in smaller markets with fewer grids '
    '(39 deployed + 39 control) \u2014 less data per zone. Campaign 1 city selection and cost would '
    'need re-evaluation for these towns.'
)

doc.add_heading('Options comparison', level=3)

add_table(
    ['Option', 'Camp 1', 'Camp 2 (A)', 'Camp 2 (B)', 'Total (A)', 'Total (B)', 'CSPs with Camp 2'],
    [
        ['Option 1', 'Rs 4.27L', 'Rs 8.14L', 'Rs 9.97L', 'Rs 12.41L', 'Rs 14.24L', '321 (100%)'],
        ['Option 2', 'Rs 4.27L', 'Rs 3.35L', 'Rs 4.11L', 'Rs 7.62L', 'Rs 8.38L', '115 (36%)'],
        ['Option 3', 'Rs 1.93L', 'Rs 6.58L', 'Rs 8.06L', 'Rs 8.51L', 'Rs 9.99L', '274 (85%)'],
    ]
)

# ============================================================
# COST SUMMARY
# ============================================================
doc.add_heading('Cost Summary', level=1)

add_table(
    ['Component', 'Option A (sunpacks)', 'Option B (sunpacks + stickers)'],
    [
        ['Campaign 1 Wave 1 (approved)', 'Rs 4.27L', 'Rs 4.27L'],
        ['Campaign 2 (seeking approval)', 'Rs 8.14L', 'Rs 9.97L'],
        ['Total', 'Rs 12.41L', 'Rs 14.24L'],
    ]
)

p = doc.add_paragraph()
run = p.add_run('Note: ')
run.bold = True
run.font.italic = True
p.add_run('Costs above are for Option 1. For Option 2 and 3 costs, see comparison table.')
p.runs[-1].font.italic = True

# ============================================================
# APPENDIX
# ============================================================
doc.add_heading('Appendix: Campaign 2 Quantity Calculation', level=1)

doc.add_heading('Step 1: Calibrate pole density per market type', level=3)
doc.add_paragraph(
    'Delhi used 213 sunpacks/sq km based on actual pole counts (~1 pole every 40m along roads, '
    '~57% suitable for mounting). Calibrated for other markets by urban infrastructure density:'
)

add_table(
    ['Market', 'Est. road density', 'Suitable poles/sq km', 'Sticker walls (3x)'],
    [
        ['Mumbai suburbs', '~20 km/sq km', '250/sq km', '750/sq km'],
        ['Large UP (10+ CSPs)', '~14 km/sq km', '200/sq km', '600/sq km'],
        ['Medium UP (5-9 CSPs)', '~11 km/sq km', '170/sq km', '510/sq km'],
        ['Small UP (<5 CSPs)', '~9 km/sq km', '140/sq km', '420/sq km'],
    ]
)

doc.add_heading('Step 2: Apply 25% deployment density', level=3)

add_table(
    ['Market', 'Sunpacks/sq km', 'Stickers/sq km'],
    [
        ['Mumbai', '63', '188'],
        ['Large UP', '50', '150'],
        ['Medium UP', '43', '128'],
        ['Small UP', '35', '105'],
    ]
)

doc.add_heading('Step 3: Net serviceable area per city', level=3)
doc.add_paragraph(
    '68,148 actual serviceability points gridded into 200m \u00d7 200m cells, deduplicated per city.'
)

doc.add_heading('Step 4: Town-wise quantities', level=3)

town_data = [
    ['Mumbai', '166', '90.5%', '119.0', '7,497', '22,372', 'Rs 2,69,892', 'Rs 3,30,296'],
    ['Agra', '18', '69.6%', '55.2', '2,760', '8,280', 'Rs 99,360', 'Rs 1,21,716'],
    ['Bareilly', '12', '83.6%', '25.9', '1,295', '3,885', 'Rs 46,620', 'Rs 57,110'],
    ['Meerut', '12', '78.4%', '22.2', '1,110', '3,330', 'Rs 39,960', 'Rs 48,951'],
    ['Muzaffarnagar', '12', '85.0%', '23.7', '1,185', '3,555', 'Rs 42,660', 'Rs 52,258'],
    ['Prayagraj', '12', '68.4%', '26.5', '1,325', '3,975', 'Rs 47,700', 'Rs 58,432'],
    ['Moradabad', '11', '83.6%', '14.6', '730', '2,190', 'Rs 26,280', 'Rs 32,193'],
    ['Gorakhpur', '11', '72.3%', '14.8', '740', '2,220', 'Rs 26,640', 'Rs 32,634'],
    ['Lucknow', '10', '67.5%', '34.3', '1,715', '5,145', 'Rs 61,740', 'Rs 75,632'],
    ['Mathura', '10', '71.0%', '14.0', '602', '1,792', 'Rs 21,672', 'Rs 26,510'],
    ['Modinagar', '9', '60.2%', '11.4', '490', '1,459', 'Rs 17,640', 'Rs 21,579'],
    ['Bijnor', '9', '81.9%', '14.3', '615', '1,830', 'Rs 22,140', 'Rs 27,081'],
    ['Hapur', '6', '86.1%', '7.4', '318', '947', 'Rs 11,448', 'Rs 14,005'],
    ['Firozabad', '5', '89.9%', '8.9', '383', '1,139', 'Rs 13,788', 'Rs 16,863'],
    ['Aligarh', '4', '78.6%', '5.5', '236', '704', 'Rs 8,496', 'Rs 10,397'],
    ['Baraut', '3', '79.8%', '8.1', '284', '850', 'Rs 10,224', 'Rs 12,519'],
    ['Budaun', '3', '77.0%', '8.4', '294', '882', 'Rs 10,584', 'Rs 12,965'],
    ['Shikohabad', '3', '59.6%', '9.7', '340', '1,018', 'Rs 12,240', 'Rs 14,989'],
    ['Shamli', '2', '80.5%', '9.6', '336', '1,008', 'Rs 12,096', 'Rs 14,818'],
    ['Hathras', '1', '72.4%', '3.6', '126', '378', 'Rs 4,536', 'Rs 5,557'],
    ['Saharanpur', '1', '85.7%', '1.4', '49', '147', 'Rs 1,764', 'Rs 2,161'],
    ['Sakoti', '1', '71.7%', '5.2', '182', '546', 'Rs 6,552', 'Rs 8,026'],
    ['TOTAL', '321', '', '443.7', '22,612', '67,652', 'Rs 8,14,032', 'Rs 9,96,692'],
]

add_table(
    ['City', 'CSPs', 'Svc Overlap', 'Net sq km', 'Sunpacks', 'Stickers', 'Option A', 'Option B'],
    town_data
)

doc.add_heading('Data sources', level=3)
sources = [
    'CSP locations: Google My Maps, 22 towns',
    'Serviceability: Kepler.gl dataset, 68,148 service points',
    'Overlap: Grid-based (200m cells) deduplication per city',
    'Unit costs: Sunpacks Rs 36 (Mumbai/UP), Stickers Rs 2.7',
    'Pole density: Delhi actual (213/sq km), scaled by road density per market type',
]
for s in sources:
    doc.add_paragraph(s, style='List Bullet')

# Save
output_path = r'C:\Users\gunee\Downloads\claude code\Offline_Campaign_Plan_Mumbai_UP.docx'
doc.save(output_path)
print(f"Saved: {output_path}")

# Now upload to Google Drive using GENERAL (work) credentials
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build as gbuild
from googleapiclient.http import MediaFileUpload

creds = Credentials(
    token=None,
    refresh_token=os.environ.get('GOOGLE_GENERAL_REFRESH_TOKEN'),
    client_id=os.environ.get('GOOGLE_GENERAL_CLIENT_ID'),
    client_secret=os.environ.get('GOOGLE_GENERAL_CLIENT_SECRET'),
    token_uri='https://oauth2.googleapis.com/token'
)

drive_service = gbuild('drive', 'v3', credentials=creds)

file_metadata = {
    'name': 'Offline Campaign Plan: Mumbai & UP',
    'mimeType': 'application/vnd.google-apps.document'
}
media = MediaFileUpload(output_path, mimetype='application/vnd.openxmlformats-officedocument.wordprocessingml.document', resumable=True)

file = drive_service.files().create(
    body=file_metadata,
    media_body=media,
    fields='id'
).execute()

doc_id = file.get('id')
print(f"Uploaded to work Google Drive!")
print(f"Doc ID: {doc_id}")
print(f"URL: https://docs.google.com/document/d/{doc_id}/edit")
