import os
from dotenv import load_dotenv
load_dotenv(r'C:\credentials\.env')

from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build

creds = Credentials(
    token=None,
    refresh_token=os.environ.get('GOOGLE_PERSONAL_REFRESH_TOKEN'),
    client_id=os.environ.get('GOOGLE_PERSONAL_CLIENT_ID'),
    client_secret=os.environ.get('GOOGLE_PERSONAL_CLIENT_SECRET'),
    token_uri='https://oauth2.googleapis.com/token'
)

docs_service = build('docs', 'v1', credentials=creds)
doc_id = '1mAb5UW6m3fIIkyBE6jkUmH_bj20_VSLD8bx8MtBBFVA'

full_text = (
    "Overview\n\n"
    "Two offline campaigns for Mumbai and UP, each with a distinct objective, running on coordinated timelines.\n\n"
    "Online campaigns launch around April 15 and are independent of both offline campaigns.\n\n"

    "Campaign 1 \u2014 Consumer Demand Experiment\n\n"
    "Test whether physical offline presence accelerates the journey from curiosity to booking. Track the full chain: offline exposure \u2192 G1 check \u2192 app install \u2192 booking \u2192 connection. This is a controlled experiment with matched test/control zones \u2014 not a scaling decision. Offline remains a hypothesis until causation is proven.\n\n"

    "Campaign 2 \u2014 CSP Confidence Play\n\n"
    "The revamped Partner App launches April 10. This launch should be accompanied by signals of a restart of CSP business momentum with Wiom. Consumer-facing messaging deployed across CSP serviceable areas so that when partners open the new app, they already see Wiom branding in their neighborhood. The materials say \u201cRecharge-wala Ghar ka Net\u201d \u2014 the timing and geography say \u201cWiom is investing heavily in your zone.\u201d\n\n"
    "Campaign 2 is not an experiment. No test/control needed. It is a one-time confidence signal timed to a product milestone.\n\n"

    "Campaign 1: Design\n\n"
    "Status: Wave 1 approved at Rs 4.27L. Subsequent waves gated on Wave 1 results.\n\n"
    "Cities: Mumbai, Agra, Lucknow, Prayagraj\n\n"
    "Design: 3 test zones + 3 matched control zones per city (one each of P1/P2/P3)\n"
    "\u2022 P1 (Blackout): sunpacks + flyers\n"
    "\u2022 P2 (High Digital): flyers only\n"
    "\u2022 P3 (Partner-Dense): flyers + stickers\n"
    "\u2022 Unique QR/UTM per city, zone type, and material\n\n"

    "Wave 1 breakdown:\n\n"
    "City\tDeployed Grids\tControl Grids\tSunpacks\tFlyers\tStickers\tCost\n"
    "Mumbai\t21\t21\t1,533\t48,349\t4,599\tRs 1,81,603\n"
    "Agra\t15\t15\t705\t20,315\t2,115\tRs 86,078\n"
    "Prayagraj\t15\t15\t625\t20,315\t1,875\tRs 82,350\n"
    "Lucknow\t15\t15\t625\t18,285\t1,875\tRs 77,032\n"
    "Total\t66\t66\t3,488\t1,07,264\t10,464\tRs 4,27,063\n\n"

    "Pre-conditions (before Campaign 1 goes live):\n"
    "\u2022 Every deployed grid confirmed serviceable \u2014 CSP can install within 72 hours. Remove grid if not.\n"
    "\u2022 Booking expectation screen (\u201cYour technician will visit within 48-72 hours\u201d) live in app. Do not replicate the Delhi backlog problem in new markets.\n"
    "\u2022 Test/control zones matched. No blanket deployment.\n\n"

    "Graduation criteria (locked):\n"
    "Offline graduates from experiment to channel only if ALL are met:\n"
    "\u2022 Statistically significant G1 lift (p<0.05) sustained over ~14 days\n"
    "\u2022 Directional signal that G1 \u2192 booking conversion is not weaker than baseline\n"
    "\u2022 No serviceability-driven brand damage\n"
    "\u2022 Early indication that offline exposure improves conversion vs control\n\n"

    "Kill-switch: Pause zone type if offline CAC > 3x digital CAC for 5+ consecutive days.\n\n"

    "Gating for future waves: Wave 2 unlocks only if Wave 1 shows G1 lift at p<0.05 after 14 days. Wave 3 requires Wave 2 results. Total committed today: Rs 4.27L on experiment only.\n\n"

    "Campaign 2: Design\n\n"
    "Scope:\n"
    "\u2022 22 towns: Mumbai + 21 UP towns\n"
    "\u2022 321 active CSPs\n"
    "\u2022 Deployment across each CSP\u2019s serviceable area (derived from actual serviceability data)\n"
    "\u2022 Materials: Sunpacks and stickers. No flyers, no billboards.\n"
    "\u2022 Same consumer-facing creative as Delhi\n\n"

    "Quantity approach:\n"
    "Material quantities are driven by net serviceable area per city, not partner count. Pole density was calibrated per market type from Delhi actuals, adjusted for each town\u2019s urban infrastructure, and 25% deployment density applied \u2014 enough for a CSP to encounter Wiom branding multiple times in their daily routine without saturating the area. Net serviceable area accounts for overlap between CSPs sharing territory, measured from 68,148 actual serviceability points. Full methodology in Appendix.\n\n"

    "Campaign 2 cost options:\n\n"
    "Option A: Sunpacks only \u2014 22,612 sunpacks \u2014 Rs 8.14L\n"
    "Option B: Sunpacks + Stickers \u2014 22,612 sunpacks + 67,652 stickers \u2014 Rs 9.97L\n\n"
    "Stickers add Rs 1.83L for 3x the unit volume \u2014 walls and shop fronts in the CSP\u2019s immediate vicinity. Sunpacks alone cover poles along main roads.\n\n"
    "Unit costs: Sunpacks Rs 36, Stickers Rs 2.7.\n\n"

    "Success metric:\n"
    "Qualitative \u2014 CSPs in deployed areas report noticing Wiom branding around the app launch, measured via field team feedback.\n\n"

    "Combined Timelines: Three Options\n\n"

    "Option 1: Campaign 2 first, Campaign 1 follows\n\n"
    "Date\tEvent\n"
    "Apr 10\tCampaign 2 deployed \u2014 all 22 towns, 321 CSPs. Partner App launch.\n"
    "~Apr 15\tOnline campaigns go live (Mumbai/UP)\n"
    "Apr 15-22\tOnline baseline period\n"
    "Apr 23\tCampaign 1 Wave 1 goes live (Mumbai, Agra, Lucknow, Prayagraj)\n"
    "May 7\tCampaign 1 14-day checkpoint\n\n"
    "Campaign 2 materials have 7-10 day shelf life. By Apr 23, largely degraded. Campaign 1\u2019s test/control zones launch clean. All 321 CSPs get the confidence play.\n\n"

    "Option 2: Both campaigns launch together, separate cities\n\n"
    "Date\tEvent\n"
    "Apr 10\tCampaign 2 deployed in 18 UP towns only (excludes Mumbai, Agra, Lucknow, Prayagraj)\n"
    "Apr 10\tCampaign 1 Wave 1 goes live (Mumbai, Agra, Lucknow, Prayagraj). Partner App launch.\n"
    "Apr 24\tCampaign 1 14-day checkpoint\n\n"
    "Trade-off: 206 of 321 CSPs (64%) \u2014 including all 166 Mumbai CSPs \u2014 do not get Campaign 2. Beyond test/control contamination, running two campaigns with different deployment logics in the same city risks inaccurate deployment due to loss in translation across multiple people in the chain of communication.\n\n"

    "Option 3: Both campaigns launch April 10, Campaign 1 in smaller cities\n\n"
    "Date\tEvent\n"
    "Apr 10\tCampaign 1 Wave 1 goes live in Meerut, Bareilly, Gorakhpur, Muzaffarnagar\n"
    "Apr 10\tCampaign 2 deployed in remaining 18 towns (excludes Campaign 1 cities). Partner App launch.\n"
    "~Apr 15\tOnline campaigns go live (Mumbai/UP)\n"
    "Apr 24\tCampaign 1 14-day checkpoint\n\n"
    "All 321 CSPs get coverage on April 10 \u2014 either Campaign 1 or Campaign 2 materials. No city runs both campaigns. Trade-off: Campaign 1 runs in smaller markets with fewer grids (39 deployed + 39 control) \u2014 less data per zone. Campaign 1 city selection and cost would need re-evaluation for these towns.\n\n"

    "Options comparison:\n\n"
    "Option\tCamp 1\tCamp 2 (A)\tCamp 2 (B)\tTotal (A)\tTotal (B)\tCSPs with Camp 2\n"
    "Option 1\tRs 4.27L\tRs 8.14L\tRs 9.97L\tRs 12.41L\tRs 14.24L\t321 (100%)\n"
    "Option 2\tRs 4.27L\tRs 3.35L\tRs 4.11L\tRs 7.62L\tRs 8.38L\t115 (36%)\n"
    "Option 3\tRs 1.93L\tRs 6.58L\tRs 8.06L\tRs 8.51L\tRs 9.99L\t274 (85%)\n\n"

    "Cost Summary\n\n"
    "Component\tOption A (sunpacks)\tOption B (sunpacks + stickers)\n"
    "Campaign 1 Wave 1 (approved)\tRs 4.27L\tRs 4.27L\n"
    "Campaign 2 (seeking approval)\tRs 8.14L\tRs 9.97L\n"
    "Total\tRs 12.41L\tRs 14.24L\n\n"
    "Note: Costs above are for Option 1. For Option 2 and 3 costs, see comparison table.\n\n"

    "Appendix: Campaign 2 Quantity Calculation\n\n"

    "Step 1: Calibrate pole density per market type\n\n"
    "Delhi used 213 sunpacks/sq km based on actual pole counts (~1 pole every 40m along roads, ~57% suitable for mounting). Calibrated for other markets by urban infrastructure density:\n\n"
    "Market\tEst. road density\tSuitable poles/sq km\tSticker walls (3x)\n"
    "Mumbai suburbs\t~20 km/sq km\t250/sq km\t750/sq km\n"
    "Large UP (10+ CSPs)\t~14 km/sq km\t200/sq km\t600/sq km\n"
    "Medium UP (5-9 CSPs)\t~11 km/sq km\t170/sq km\t510/sq km\n"
    "Small UP (<5 CSPs)\t~9 km/sq km\t140/sq km\t420/sq km\n\n"

    "Step 2: Apply 25% deployment density\n\n"
    "Market\tSunpacks/sq km\tStickers/sq km\n"
    "Mumbai\t63\t188\n"
    "Large UP\t50\t150\n"
    "Medium UP\t43\t128\n"
    "Small UP\t35\t105\n\n"

    "Step 3: Net serviceable area per city\n\n"
    "68,148 actual serviceability points gridded into 200m x 200m cells, deduplicated per city.\n\n"

    "Step 4: Town-wise quantities\n\n"
    "City\tCSPs\tSvc Overlap\tNet sq km\tSunpacks\tStickers\tOption A\tOption B\n"
    "Mumbai\t166\t90.5%\t119.0\t7,497\t22,372\tRs 2,69,892\tRs 3,30,296\n"
    "Agra\t18\t69.6%\t55.2\t2,760\t8,280\tRs 99,360\tRs 1,21,716\n"
    "Bareilly\t12\t83.6%\t25.9\t1,295\t3,885\tRs 46,620\tRs 57,110\n"
    "Meerut\t12\t78.4%\t22.2\t1,110\t3,330\tRs 39,960\tRs 48,951\n"
    "Muzaffarnagar\t12\t85.0%\t23.7\t1,185\t3,555\tRs 42,660\tRs 52,258\n"
    "Prayagraj\t12\t68.4%\t26.5\t1,325\t3,975\tRs 47,700\tRs 58,432\n"
    "Moradabad\t11\t83.6%\t14.6\t730\t2,190\tRs 26,280\tRs 32,193\n"
    "Gorakhpur\t11\t72.3%\t14.8\t740\t2,220\tRs 26,640\tRs 32,634\n"
    "Lucknow\t10\t67.5%\t34.3\t1,715\t5,145\tRs 61,740\tRs 75,632\n"
    "Mathura\t10\t71.0%\t14.0\t602\t1,792\tRs 21,672\tRs 26,510\n"
    "Modinagar\t9\t60.2%\t11.4\t490\t1,459\tRs 17,640\tRs 21,579\n"
    "Bijnor\t9\t81.9%\t14.3\t615\t1,830\tRs 22,140\tRs 27,081\n"
    "Hapur\t6\t86.1%\t7.4\t318\t947\tRs 11,448\tRs 14,005\n"
    "Firozabad\t5\t89.9%\t8.9\t383\t1,139\tRs 13,788\tRs 16,863\n"
    "Aligarh\t4\t78.6%\t5.5\t236\t704\tRs 8,496\tRs 10,397\n"
    "Baraut\t3\t79.8%\t8.1\t284\t850\tRs 10,224\tRs 12,519\n"
    "Budaun\t3\t77.0%\t8.4\t294\t882\tRs 10,584\tRs 12,965\n"
    "Shikohabad\t3\t59.6%\t9.7\t340\t1,018\tRs 12,240\tRs 14,989\n"
    "Shamli\t2\t80.5%\t9.6\t336\t1,008\tRs 12,096\tRs 14,818\n"
    "Hathras\t1\t72.4%\t3.6\t126\t378\tRs 4,536\tRs 5,557\n"
    "Saharanpur\t1\t85.7%\t1.4\t49\t147\tRs 1,764\tRs 2,161\n"
    "Sakoti\t1\t71.7%\t5.2\t182\t546\tRs 6,552\tRs 8,026\n"
    "TOTAL\t321\t\t443.7\t22,612\t67,652\tRs 8,14,032\tRs 9,96,692\n\n"

    "Data sources:\n"
    "\u2022 CSP locations: Google My Maps, 22 towns\n"
    "\u2022 Serviceability: Kepler.gl dataset, 68,148 service points\n"
    "\u2022 Overlap: Grid-based (200m cells) deduplication per city\n"
    "\u2022 Unit costs: Sunpacks Rs 36 (Mumbai/UP), Stickers Rs 2.7\n"
    "\u2022 Pole density: Delhi actual (213/sq km), scaled by road density per market type\n"
)

# Insert text
docs_service.documents().batchUpdate(
    documentId=doc_id,
    body={'requests': [{'insertText': {'location': {'index': 1}, 'text': full_text}}]}
).execute()
print("Text inserted.")

# Now apply formatting
headings = [
    ("Overview\n", 'HEADING_1'),
    ("Campaign 1 \u2014 Consumer Demand Experiment\n", 'HEADING_2'),
    ("Campaign 2 \u2014 CSP Confidence Play\n", 'HEADING_2'),
    ("Campaign 1: Design\n", 'HEADING_1'),
    ("Campaign 2: Design\n", 'HEADING_1'),
    ("Combined Timelines: Three Options\n", 'HEADING_1'),
    ("Option 1: Campaign 2 first, Campaign 1 follows\n", 'HEADING_2'),
    ("Option 2: Both campaigns launch together, separate cities\n", 'HEADING_2'),
    ("Option 3: Both campaigns launch April 10, Campaign 1 in smaller cities\n", 'HEADING_2'),
    ("Options comparison:\n", 'HEADING_2'),
    ("Cost Summary\n", 'HEADING_1'),
    ("Appendix: Campaign 2 Quantity Calculation\n", 'HEADING_1'),
    ("Step 1: Calibrate pole density per market type\n", 'HEADING_3'),
    ("Step 2: Apply 25% deployment density\n", 'HEADING_3'),
    ("Step 3: Net serviceable area per city\n", 'HEADING_3'),
    ("Step 4: Town-wise quantities\n", 'HEADING_3'),
    ("Data sources:\n", 'HEADING_3'),
]

bold_texts = [
    "Status:", "Cities:", "Design:", "Scope:", "Quantity approach:",
    "Success metric:", "Kill-switch:", "Gating for future waves:",
    "Wave 1 breakdown:", "Pre-conditions (before Campaign 1 goes live):",
    "Graduation criteria (locked):", "Campaign 2 cost options:",
    "Trade-off:", "Note:",
    "Option A: Sunpacks only", "Option B: Sunpacks + Stickers",
]

format_requests = []

for text, style in headings:
    idx = full_text.find(text)
    if idx >= 0:
        format_requests.append({
            'updateParagraphStyle': {
                'range': {'startIndex': idx + 1, 'endIndex': idx + 1 + len(text)},
                'paragraphStyle': {'namedStyleType': style},
                'fields': 'namedStyleType'
            }
        })

for text in bold_texts:
    idx = full_text.find(text)
    if idx >= 0:
        format_requests.append({
            'updateTextStyle': {
                'range': {'startIndex': idx + 1, 'endIndex': idx + 1 + len(text)},
                'textStyle': {'bold': True},
                'fields': 'bold'
            }
        })

docs_service.documents().batchUpdate(
    documentId=doc_id,
    body={'requests': format_requests}
).execute()
print(f"Applied {len(format_requests)} formatting requests.")
print(f"Done! https://docs.google.com/document/d/{doc_id}/edit")
