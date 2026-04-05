const { google } = require('googleapis');
const dotenv = require('dotenv');
const result = dotenv.config({ path: 'C:\credentials\.env' });

// Debug: check which vars loaded
const cid = process.env.GOOGLE_GENERAL_CLIENT_ID;
const csec = process.env.GOOGLE_GENERAL_CLIENT_SECRET;
const rtok = process.env.GOOGLE_GENERAL_REFRESH_TOKEN;
console.log('CID loaded:', !!cid, cid ? cid.substring(0,10)+'...' : 'MISSING');
console.log('CSEC loaded:', !!csec, csec ? 'YES' : 'MISSING');
console.log('RTOK loaded:', !!rtok, rtok ? 'YES' : 'MISSING');

if (!cid || !csec || !rtok) {
  console.error('Missing credentials');
  process.exit(1);
}

const auth = new google.auth.OAuth2(cid, csec);
auth.setCredentials({ refresh_token: rtok });

const sheets = google.sheets({ version: 'v4', auth });

async function readSheet(spreadsheetId, label) {
  const meta = await sheets.spreadsheets.get({ spreadsheetId });
  const sheetNames = meta.data.sheets.map(s => s.properties.title);
  console.log(`\n=== ${label} ===`);
  console.log(`Sheets: ${sheetNames.join(', ')}`);
  
  for (const name of sheetNames) {
    try {
      const res = await sheets.spreadsheets.values.get({
        spreadsheetId,
        range: `'${name}'!A1:AZ200`,
      });
      const rows = res.data.values || [];
      console.log(`\n--- ${name} (${rows.length} rows) ---`);
      rows.forEach((r, i) => console.log(`R${i+1}: ${r.join(' | ')}`));
    } catch(e) {
      console.log(`Error reading ${name}: ${e.message}`);
    }
  }
}

async function main() {
  await readSheet('1Z6lvVldEsC8E9719boQc9tjXB35t8wa30__v6lBJORY', "SMIT QTY & COST SHEET");
  await readSheet('1GJc1VCFy4p5UdiHuDnX3B8BJD8cNxqMaY8s80nEmL80', "DELHI ZONE PERFORMANCE");
}

main().catch(e => { 
  console.error('ERROR:', e.message); 
  if(e.response) console.error(JSON.stringify(e.response.data, null, 2)); 
  process.exit(1); 
});
