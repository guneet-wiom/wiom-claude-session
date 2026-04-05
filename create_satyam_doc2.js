const { google } = require('googleapis');
require('dotenv').config({ path: 'C:/credentials/.env' });

const auth = new google.auth.OAuth2(
  process.env.GOOGLE_GENERAL_CLIENT_ID,
  process.env.GOOGLE_GENERAL_CLIENT_SECRET
);
auth.setCredentials({ refresh_token: process.env.GOOGLE_GENERAL_REFRESH_TOKEN });
const docs = google.docs({ version: 'v1', auth });

async function main() {
  // Use the already-created doc
  const docId = '14WYSdNxbQ_Zggz76Y-88dPCN3sJN_L8h-zWi975vIK4';

  // First, clear any existing content
  const doc = await docs.documents.get({ documentId: docId });
  const endIdx = doc.data.body.content[doc.data.body.content.length - 1].endIndex - 1;

  const clearReqs = [];
  if (endIdx > 1) {
    clearReqs.push({ deleteContentRange: { range: { startIndex: 1, endIndex: endIdx } } });
  }
  if (clearReqs.length) {
    await docs.documents.batchUpdate({ documentId: docId, requestBody: { requests: clearReqs } });
  }

  // Build plain text content with markers, then apply formatting
  const lines = [];

  lines.push({ text: 'Date: March 27, 2026\n\n', style: 'normal' });

  lines.push({ text: '1. Delhi Offline Performance (Phase A, Mar 22\u201325)\n', style: 'h1' });
  lines.push({ text: '\nWe deployed offline marketing materials across 3 zone types in Delhi, each with a matched control zone (no materials deployed). Each zone is approximately 15 sq km.\n\n', style: 'normal' });

  lines.push({ text: 'Zone Types\n', style: 'h2' });
  lines.push({ text: '\nP1 (Blackout)', style: 'bold' });
  lines.push({ text: ' \u2014 Areas where Wiom infrastructure exists but digital ad exposure is low. Materials: sunpacks (pole-mounted signage) + QR flyers.\n\n', style: 'normal' });
  lines.push({ text: 'P2 (High Digital)', style: 'bold' });
  lines.push({ text: ' \u2014 Areas with high existing digital ad engagement. Materials: QR flyers only.\n\n', style: 'normal' });
  lines.push({ text: 'P3 (Partner-Dense)', style: 'bold' });
  lines.push({ text: ' \u2014 Areas with high technician/partner activity. Materials: general stickers + QR flyers.\n\n', style: 'normal' });

  lines.push({ text: 'G1 Check Performance\n', style: 'h2' });
  lines.push({ text: '\nG1 check = first location capture event, which assigns the user to a zone. This is our primary metric for measuring offline campaign impact.\n\n', style: 'normal' });

  // Table as aligned text
  lines.push({ text: 'Zone Type                  G1 Lift (Test vs Control)    Incremental G1 Checks\n', style: 'bold' });
  lines.push({ text: 'P3 (Partner-Dense)         +72%                         512\n', style: 'normal' });
  lines.push({ text: 'P2 (High Digital)          +33%                         172\n', style: 'normal' });
  lines.push({ text: 'P1 (Blackout)              +30%                         63\n\n', style: 'normal' });

  lines.push({ text: 'P3 materials: stickers + flyers. P2 materials: flyers only. P1 materials: sunpacks + flyers.\n\n', style: 'normal' });

  lines.push({ text: 'QR Scan Note:', style: 'bold' });
  lines.push({ text: ' P3 had only 32 QR scans vs 221 for P1 and 201 for P2. Despite the lowest QR engagement, P3 drove the highest G1 lift. This means P3 works through brand awareness and partner reinforcement, not direct QR response. Measuring P3 by QR scans alone would make it look ineffective.\n\n', style: 'normal' });

  lines.push({ text: 'Daily G1 Lift Trend\n', style: 'h3' });
  lines.push({ text: '\nMar 22: +30%   |   Mar 23: +94%   |   Mar 24: +56%   |   Mar 25: +44%\n\n', style: 'normal' });
  lines.push({ text: 'G1 lift was positive every day but the declining trend from Day 2 onward needs monitoring \u2014 we do not yet know if this is novelty wear-off or normal variance.\n\n', style: 'normal' });

  lines.push({ text: 'Booking Performance\n', style: 'h2' });
  lines.push({ text: '\nNot yet reportable. Daily bookings per zone are 0\u20138, which means normal day-to-day randomness creates 50\u2013100% swings. Bookings are low-frequency events compared to G1 checks (50\u2013300/day/zone), so they need more daily data points to show a reliable pattern. No zone type has shown a statistically meaningful booking lift in 4 days.\n\n', style: 'normal' });

  lines.push({ text: 'Phase B Update\n', style: 'h3' });
  lines.push({ text: '\nPhase B launched on March 27 with 3 additional test + control zone pairs (1 each of P1, P2, P3). This gives us 2 zones per type, doubling our data collection rate and accelerating the path to statistical confidence.\n\n', style: 'normal' });

  // Section 2
  lines.push({ text: '2. Key Learnings\n', style: 'h1' });

  lines.push({ text: '\nWhat the data shows (directional, not yet statistically significant)\n', style: 'h2' });
  lines.push({ text: '\n1. P3 (stickers) shows the largest G1 effect and highest incremental volume \u2014 512 incremental G1 checks vs 172 for P2 and 63 for P1.\n\n', style: 'normal' });
  lines.push({ text: '2. P3 works through brand awareness and partner reinforcement, NOT through QR scans.\n\n', style: 'normal' });
  lines.push({ text: '3. P2 (flyers) shows moderate lift \u2014 a reasonable middle ground.\n\n', style: 'normal' });
  lines.push({ text: '4. P1 (sunpacks) produced the fewest incremental G1 checks despite being the most material-intensive deployment.\n\n', style: 'normal' });

  lines.push({ text: 'What we need more data for\n', style: 'h2' });
  lines.push({ text: '\nWhich zone type reliably drives G1 checks?\n', style: 'bold' });
  lines.push({ text: '4 daily data points per zone type is insufficient for statistical confidence. Results are directional but could be noise. We need approximately 14\u201321 daily observations. With Phase B doubling our zones, we may reach confidence faster.\n\n', style: 'normal' });
  lines.push({ text: 'Does G1 lift convert to bookings?\n', style: 'bold' });
  lines.push({ text: 'Bookings are rare events (0\u20138/day/zone). At this volume, a single extra booking creates a 50%+ swing. The signal has not had enough data points to separate from noise. We need approximately 21\u201328 daily observations.\n\n', style: 'normal' });
  lines.push({ text: 'Is the G1 effect sustained or novelty?\n', style: 'bold' });
  lines.push({ text: 'G1 lift declined from +94% to +44% over 3 days. Could be novelty fading or random variance \u2014 4 data points cannot tell us. We need 14+ daily observations to see if the lift stabilizes.\n\n', style: 'normal' });

  // Section 3
  lines.push({ text: '3. Questions for Decision\n', style: 'h1' });

  lines.push({ text: '\nQ1. What is the objective for Mumbai/UP \u2014 run pilots for learning, or repeat what is successful in Delhi?\n', style: 'h2' });
  lines.push({ text: '\nThis determines everything \u2014 zone mix, measurement design, and budget.\n\n', style: 'normal' });

  lines.push({ text: 'Option A: Run Pilots for Learning\n', style: 'bold' });
  lines.push({ text: 'Assumption: Delhi results may not transfer to new markets. Need to test.\nZone mix: All zone types with matched controls.\nMeasurement: Test vs control (can prove causation).\nCost estimate: Rs 7.43 lakhs (targeted zones, 12 cities).\n\n', style: 'normal' });

  lines.push({ text: 'Option B: Repeat What Works in Delhi\n', style: 'bold' });
  lines.push({ text: 'Assumption: Zone types showing results in Delhi will work elsewhere. Scale them.\nZone mix: Only zone types showing results in Delhi.\nMeasurement: Pre/post comparison (lighter measurement).\nCost estimate: Rs 21.88 lakhs (full coverage, 15 cities).\n\n', style: 'normal' });

  lines.push({ text: 'Both options can be deployed immediately or after Delhi reaches statistical significance (approx. Apr 10\u201315). Deploying now means running two experiments in parallel. Waiting means a 2\u20133 week delay but higher confidence in zone type selection.\n\n', style: 'normal' });

  lines.push({ text: 'Q2. Should we wait for Delhi to reach statistical significance before launching Mumbai/UP?\n', style: 'h2' });
  lines.push({ text: '\nWe are currently on Day 6 of Phase A (started Mar 22). Phase B started today (Mar 27), doubling our data collection rate.\n\n', style: 'normal' });
  lines.push({ text: 'Estimated timeline to statistical confidence:\n', style: 'normal' });
  lines.push({ text: 'G1 lift by zone type: ', style: 'bold' });
  lines.push({ text: 'Apr 4\u20138 (with Phase B data contributing)\n', style: 'normal' });
  lines.push({ text: 'Booking lift by zone type: ', style: 'bold' });
  lines.push({ text: 'Apr 10\u201315\n\n', style: 'normal' });
  lines.push({ text: 'If we wait for booking confidence before deploying Mumbai/UP, we delay by approximately 3 weeks. If we move now, we commit budget before Delhi results are proven \u2014 but we gain speed.\n\n', style: 'normal' });

  lines.push({ text: 'Q3. For Mumbai/UP, should we plan for all 15 cities or prioritize?\n', style: 'h2' });
  lines.push({ text: '\nTop 4 cities (Mumbai, Agra, Lucknow, Prayagraj) represent 56% of serviceable grids and 62% of total cost. Several tail cities have very few serviceable grids (2\u20137) where operational overhead may exceed the value of deployment.\n\n', style: 'normal' });

  // Section 4
  lines.push({ text: '4. Mumbai/UP Cost Estimates\n', style: 'h1' });
  lines.push({ text: '\nThese are planning estimates for budget visibility, not recommendations. The final plan depends on the answers to the questions above.\n\n', style: 'normal' });
  lines.push({ text: 'Cities covered: Mumbai + 14 UP cities (Agra, Lucknow, Bareilly, Muzaffarnagar, Prayagraj, Gorakhpur, Moradabad, Bijnor, Mathura, Firozabad, Aligarh, Meerut, Modinagar, Hapur).\n\n', style: 'normal' });
  lines.push({ text: 'Total serviceable grids (>20% splitter infrastructure coverage): 385 grids across 15 cities. Each grid = 1 sq km.\n\n', style: 'normal' });
  lines.push({ text: 'Material quantities calculated using Delhi-validated formulas. Unit costs based on vendor quotes for each market.\n\n', style: 'normal' });

  lines.push({ text: 'Scenario A \u2014 Full City Coverage\n', style: 'h2' });
  lines.push({ text: '\nDeploy across all 385 serviceable grids in all 15 cities. No control zones. Measurement via pre/post comparison and QR tracking.\n\n', style: 'normal' });

  lines.push({ text: 'Wave 1: ', style: 'bold' });
  lines.push({ text: '4 largest cities \u2014 215 grids \u2014 Rs 13.60 lakhs\n', style: 'normal' });
  lines.push({ text: 'Wave 2: ', style: 'bold' });
  lines.push({ text: '5 mid-size cities \u2014 115 grids \u2014 Rs 5.67 lakhs\n', style: 'normal' });
  lines.push({ text: 'Wave 3: ', style: 'bold' });
  lines.push({ text: '6 smaller cities \u2014 55 grids \u2014 Rs 2.60 lakhs\n', style: 'normal' });
  lines.push({ text: 'Total: 15 cities \u2014 385 grids \u2014 Rs 21.88 lakhs\n\n', style: 'bold' });
  lines.push({ text: 'Materials: 17,492 sunpacks + 5,43,715 flyers + 49,797 stickers.\n\n', style: 'normal' });

  lines.push({ text: 'Scenario B \u2014 Targeted Zones with Controls\n', style: 'h2' });
  lines.push({ text: '\nDeploy 3 zones per city (1 each of P1, P2, P3) with 3 matched control zones per city. 12 cities (3 smallest excluded \u2014 insufficient grids for test + control design). Can scale to Scenario A after validation.\n\n', style: 'normal' });

  lines.push({ text: 'Wave 1: ', style: 'bold' });
  lines.push({ text: '4 largest cities \u2014 66 deployed grids \u2014 Rs 4.27 lakhs\n', style: 'normal' });
  lines.push({ text: 'Wave 2: ', style: 'bold' });
  lines.push({ text: '4 mid-size cities \u2014 39 deployed grids \u2014 Rs 1.93 lakhs\n', style: 'normal' });
  lines.push({ text: 'Wave 3: ', style: 'bold' });
  lines.push({ text: '4 smaller cities \u2014 27 deployed grids \u2014 Rs 1.23 lakhs\n', style: 'normal' });
  lines.push({ text: 'Total: 12 cities \u2014 132 deployed grids (+ 132 control) \u2014 Rs 7.43 lakhs\n\n', style: 'bold' });
  lines.push({ text: 'Materials: 5,795 sunpacks + 1,86,895 flyers + 17,385 stickers.\n\n', style: 'normal' });

  lines.push({ text: 'Cost Comparison\n', style: 'h3' });
  lines.push({ text: '\n                              Scenario A        Scenario B        Scenario B Wave 1\n', style: 'bold' });
  lines.push({ text: 'Total cost                    Rs 21.88L         Rs 7.43L          Rs 4.27L\n', style: 'normal' });
  lines.push({ text: 'Grids deployed                385               132               66\n', style: 'normal' });
  lines.push({ text: 'Can prove causation           No                Yes               Yes\n', style: 'normal' });
  lines.push({ text: 'Can scale up later            \u2014                 Yes               Yes\n', style: 'normal' });

  // Now build the actual requests
  const requests = [];
  let currentIdx = 1;
  const boldRanges = [];
  const headings = [];

  for (const line of lines) {
    const start = currentIdx;
    requests.push({ insertText: { location: { index: currentIdx }, text: line.text } });
    currentIdx += line.text.length;

    if (line.style === 'bold') {
      boldRanges.push({ startIndex: start, endIndex: currentIdx });
    } else if (line.style === 'h1' || line.style === 'h2' || line.style === 'h3') {
      const ns = line.style === 'h1' ? 'HEADING_1' : line.style === 'h2' ? 'HEADING_2' : 'HEADING_3';
      headings.push({ startIndex: start, endIndex: currentIdx, ns });
    }
  }

  // Apply headings
  for (const h of headings) {
    requests.push({
      updateParagraphStyle: {
        range: { startIndex: h.startIndex, endIndex: h.endIndex },
        paragraphStyle: { namedStyleType: h.ns },
        fields: 'namedStyleType'
      }
    });
  }

  // Apply bold
  for (const b of boldRanges) {
    requests.push({
      updateTextStyle: {
        range: { startIndex: b.startIndex, endIndex: b.endIndex },
        textStyle: { bold: true },
        fields: 'bold'
      }
    });
  }

  await docs.documents.batchUpdate({
    documentId: docId,
    requestBody: { requests }
  });

  console.log('Doc updated:', 'https://docs.google.com/document/d/' + docId + '/edit');
}

main().catch(e => {
  console.error('ERROR:', e.message);
  if (e.response) console.error(JSON.stringify(e.response.data, null, 2));
  process.exit(1);
});
