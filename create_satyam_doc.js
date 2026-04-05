const { google } = require('googleapis');
require('dotenv').config({ path: 'C:/credentials/.env' });

const auth = new google.auth.OAuth2(
  process.env.GOOGLE_GENERAL_CLIENT_ID,
  process.env.GOOGLE_GENERAL_CLIENT_SECRET
);
auth.setCredentials({ refresh_token: process.env.GOOGLE_GENERAL_REFRESH_TOKEN });
const docs = google.docs({ version: 'v1', auth });

async function main() {
  const createRes = await docs.documents.create({
    requestBody: { title: 'Offline Marketing \u2014 Delhi Learnings & Mumbai/UP Planning' }
  });
  const docId = createRes.data.documentId;
  console.log('Doc created:', docId);
  console.log('URL: https://docs.google.com/document/d/' + docId + '/edit');

  const requests = [];
  let idx = 1;

  function heading(text, level) {
    const ns = level === 1 ? 'HEADING_1' : level === 2 ? 'HEADING_2' : 'HEADING_3';
    const s = idx;
    requests.push({ insertText: { location: { index: idx }, text: text + '\n' } });
    idx += text.length + 1;
    requests.push({ updateParagraphStyle: { range: { startIndex: s, endIndex: idx }, paragraphStyle: { namedStyleType: ns }, fields: 'namedStyleType' } });
  }

  function para(text) {
    requests.push({ insertText: { location: { index: idx }, text: text + '\n' } });
    idx += text.length + 1;
  }

  function bold(label, rest) {
    const s = idx;
    requests.push({ insertText: { location: { index: idx }, text: label } });
    idx += label.length;
    requests.push({ updateTextStyle: { range: { startIndex: s, endIndex: idx }, textStyle: { bold: true }, fields: 'bold' } });
    requests.push({ insertText: { location: { index: idx }, text: rest + '\n' } });
    idx += rest.length + 1;
  }

  function insertTable(rows, cols, data) {
    requests.push({ insertTable: { rows, columns: cols, location: { index: idx } } });
    // Table takes structural space: table start + (for each row: row start + (for each cell: cell start + paragraph start))
    // Skip past table structure to fill cells
    idx += 1; // table start
    for (let r = 0; r < rows; r++) {
      idx += 1; // row start
      for (let c = 0; c < cols; c++) {
        idx += 1; // cell start
        idx += 1; // paragraph start
        const text = data[r][c] || '';
        if (text) {
          requests.push({ insertText: { location: { index: idx }, text } });
          idx += text.length;
        }
        idx += 1; // paragraph end (newline)
        idx += 1; // cell end
      }
      idx += 1; // row end
    }
    idx += 1; // table end
  }

  // ===== DOCUMENT CONTENT =====

  para('Date: March 27, 2026');
  para('');

  heading('1. Delhi Offline Performance (Phase A, Mar 22\u201325)', 1);
  para('');
  para('We deployed offline marketing materials across 3 zone types in Delhi, each with a matched control zone (no materials deployed). Each zone is approximately 15 sq km.');
  para('');

  heading('Zone Types', 2);
  bold('P1 (Blackout)', ' \u2014 Areas where Wiom infrastructure exists but digital ad exposure is low. Materials: sunpacks (pole-mounted signage) + QR flyers.');
  bold('P2 (High Digital)', ' \u2014 Areas with high existing digital ad engagement. Materials: QR flyers only.');
  bold('P3 (Partner-Dense)', ' \u2014 Areas with high technician/partner activity. Materials: general stickers + QR flyers.');
  para('');

  heading('G1 Check Performance', 2);
  para('G1 check = first location capture event, which assigns the user to a zone. This is our primary metric for measuring offline campaign impact.');
  para('');

  // G1 performance table
  insertTable(4, 4, [
    ['Zone Type', 'Materials', 'G1 Lift\n(Test vs Control)', 'Incremental\nG1 Checks'],
    ['P3 (Partner-Dense)', 'Stickers + Flyers', '+72%', '512'],
    ['P2 (High Digital)', 'Flyers only', '+33%', '172'],
    ['P1 (Blackout)', 'Sunpacks + Flyers', '+30%', '63'],
  ]);

  para('');

  heading('Daily G1 Lift Trend (all zones combined, test vs control)', 3);
  para('');

  insertTable(2, 4, [
    ['Mar 22', 'Mar 23', 'Mar 24', 'Mar 25'],
    ['+30%', '+94%', '+56%', '+44%'],
  ]);

  para('');
  para('G1 lift was positive every day but the declining trend from Day 2 onward needs monitoring \u2014 we do not yet know if this is novelty wear-off or normal variance.');
  para('');

  heading('Booking Performance', 2);
  para('Not yet reportable. Daily bookings per zone are 0\u20138, which means normal day-to-day randomness creates 50\u2013100% swings. Bookings are low-frequency events compared to G1 checks (50\u2013300/day/zone), so they need more daily data points to show a reliable pattern. No zone type has shown a statistically meaningful booking lift in 4 days.');
  para('');

  heading('Phase B Update', 3);
  para('Phase B launched on March 27 with 3 additional test + control zone pairs (1 each of P1, P2, P3). This gives us 2 zones per type, doubling our data collection rate and accelerating the path to statistical confidence.');
  para('');

  heading('2. Key Learnings', 1);
  para('');

  heading('What the data shows (directional, not yet statistically significant)', 2);
  para('');
  para('1. P3 (stickers) shows the largest G1 effect and highest incremental volume \u2014 512 incremental G1 checks vs 172 for P2 and 63 for P1.');
  para('');
  para('2. P3 works through brand awareness and partner reinforcement, NOT through QR scans. P3 had only 32 QR scans vs 221 for P1, yet drove the highest G1 lift. Measuring P3 by QR scans alone would make it look ineffective when it appears to be the strongest treatment.');
  para('');
  para('3. P2 (flyers) shows moderate lift \u2014 a reasonable middle ground.');
  para('');
  para('4. P1 (sunpacks) produced the fewest incremental G1 checks despite being the most material-intensive deployment.');
  para('');

  heading('What we need more data for', 2);
  para('');

  insertTable(4, 3, [
    ['Question', 'Why We Cannot Answer Yet', 'What We Need'],
    ['Which zone type reliably\ndrives G1 checks?', '4 daily data points per zone type is\ninsufficient for statistical confidence.\nResults are directional but could be noise.', 'Approx. 14\u201321 daily observations.\nWith Phase B doubling our zones,\nwe may reach confidence faster.'],
    ['Does G1 lift convert\nto bookings?', 'Bookings are rare events (0\u20138/day/zone).\nA single extra booking creates a 50%+\nswing. Signal has not separated from noise.', 'Approx. 21\u201328 daily observations\nfor bookings to accumulate\nenough volume.'],
    ['Is the G1 effect sustained\nor novelty?', 'G1 lift declined from +94% to +44%\nover 3 days. Could be novelty fading\nor random variance.', '14+ daily observations to see\nif lift stabilizes at a positive\nlevel or continues declining.'],
  ]);

  para('');

  heading('3. Questions for Decision', 1);
  para('');

  heading('Q1. What is the objective for Mumbai/UP \u2014 run pilots for learning, or repeat what is successful in Delhi?', 2);
  para('');
  para('This determines everything \u2014 zone mix, measurement design, and budget.');
  para('');

  insertTable(5, 3, [
    ['', 'Run Pilots for Learning', 'Repeat What Works in Delhi'],
    ['Assumption', 'Delhi results may not transfer\nto new markets. Need to test.', 'Zone types showing results in Delhi\nwill work elsewhere. Scale them.'],
    ['Zone mix', 'All zone types with matched controls', 'Only zone types showing results\nin Delhi'],
    ['Measurement', 'Test vs control\n(can prove causation)', 'Pre/post comparison\n(lighter measurement)'],
    ['Cost estimate', 'Rs 7.43 lakhs\n(targeted zones, 12 cities)', 'Rs 21.88 lakhs\n(full coverage, 15 cities)'],
  ]);

  para('');
  para('Both options can be deployed immediately or after Delhi reaches statistical significance (approx. Apr 10\u201315). Deploying now means running two experiments in parallel. Waiting means a 2\u20133 week delay but higher confidence in zone type selection.');
  para('');

  heading('Q2. Should we wait for Delhi to reach statistical significance before launching Mumbai/UP?', 2);
  para('');
  para('We are currently on Day 6 of Phase A (started Mar 22). Phase B started today (Mar 27), doubling our data collection rate.');
  para('');
  para('Estimated timeline to statistical confidence:');
  bold('G1 lift by zone type: ', 'Apr 4\u20138 (with Phase B data contributing)');
  bold('Booking lift by zone type: ', 'Apr 10\u201315');
  para('');
  para('If we wait for booking confidence before deploying Mumbai/UP, we delay by approximately 3 weeks. If we move now, we commit budget before Delhi results are proven \u2014 but we gain speed.');
  para('');

  heading('Q3. For Mumbai/UP, should we plan for all 15 cities or prioritize?', 2);
  para('');
  para('Top 4 cities (Mumbai, Agra, Lucknow, Prayagraj) represent 56% of serviceable grids and 62% of total cost. Several tail cities have very few serviceable grids (2\u20137) where operational overhead may exceed the value of deployment.');
  para('');

  heading('4. Mumbai/UP Cost Estimates', 1);
  para('');
  para('These are planning estimates for budget visibility, not recommendations. The final plan depends on the answers to the questions above.');
  para('');
  para('Cities covered: Mumbai + 14 UP cities (Agra, Lucknow, Bareilly, Muzaffarnagar, Prayagraj, Gorakhpur, Moradabad, Bijnor, Mathura, Firozabad, Aligarh, Meerut, Modinagar, Hapur).');
  para('');
  para('Total serviceable grids (>20% splitter infrastructure coverage): 385 grids across 15 cities. Each grid = 1 sq km.');
  para('');
  para('Material quantities calculated using Delhi-validated formulas: sunpacks = pole density per sq km / 4 x 1.25 buffer, flyers = household density x coverage % x 1.25 buffer, stickers = 3x sunpack quantity. Unit costs based on vendor quotes for each market (Mumbai rates differ from UP rates).');
  para('');

  heading('Scenario A \u2014 Full City Coverage', 2);
  para('');
  para('Deploy across all 385 serviceable grids in all 15 cities. No control zones. Measurement via pre/post comparison and QR tracking.');
  para('');

  insertTable(5, 4, [
    ['Wave', 'Cities', 'Grids', 'Cost'],
    ['Wave 1', '4 largest cities', '215', 'Rs 13.60 lakhs'],
    ['Wave 2', '5 mid-size cities', '115', 'Rs 5.67 lakhs'],
    ['Wave 3', '6 smaller cities', '55', 'Rs 2.60 lakhs'],
    ['Total', '15 cities', '385', 'Rs 21.88 lakhs'],
  ]);

  para('');
  para('Materials: 17,492 sunpacks + 5,43,715 flyers + 49,797 stickers.');
  para('');

  heading('Scenario B \u2014 Targeted Zones with Controls', 2);
  para('');
  para('Deploy 3 zones per city (1 each of P1, P2, P3) with 3 matched control zones per city. 12 cities (3 smallest excluded \u2014 insufficient grids for test + control design). Can scale to Scenario A after validation.');
  para('');

  insertTable(5, 4, [
    ['Wave', 'Cities', 'Deployed Grids', 'Cost'],
    ['Wave 1', '4 largest cities', '66', 'Rs 4.27 lakhs'],
    ['Wave 2', '4 mid-size cities', '39', 'Rs 1.93 lakhs'],
    ['Wave 3', '4 smaller cities', '27', 'Rs 1.23 lakhs'],
    ['Total', '12 cities', '132 (+ 132 control)', 'Rs 7.43 lakhs'],
  ]);

  para('');
  para('Materials: 5,795 sunpacks + 1,86,895 flyers + 17,385 stickers.');
  para('');

  heading('Cost Comparison', 3);
  para('');

  insertTable(5, 4, [
    ['', 'Scenario A', 'Scenario B', 'Scenario B\nWave 1 only'],
    ['Total cost', 'Rs 21.88 lakhs', 'Rs 7.43 lakhs', 'Rs 4.27 lakhs'],
    ['Grids deployed', '385', '132', '66'],
    ['Can prove causation', 'No', 'Yes', 'Yes'],
    ['Can scale up later', '\u2014', 'Yes', 'Yes'],
  ]);

  para('');

  await docs.documents.batchUpdate({
    documentId: docId,
    requestBody: { requests }
  });

  console.log('Content written successfully.');
}

main().catch(e => {
  console.error('ERROR:', e.message);
  if (e.response) console.error(JSON.stringify(e.response.data, null, 2));
  process.exit(1);
});
