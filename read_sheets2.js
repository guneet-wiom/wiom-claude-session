const { google } = require('googleapis');
require('dotenv').config({ path: 'C:\credentials\.env' });

const auth = new google.auth.OAuth2(
  process.env.GOOGLE_SHEETS_CLIENT_ID || process.env.GOOGLE_GENERAL_CLIENT_ID,
  process.env.GOOGLE_SHEETS_CLIENT_SECRET || process.env.GOOGLE_GENERAL_CLIENT_SECRET
);
auth.setCredentials({ 
  refresh_token: process.env.GOOGLE_SHEETS_REFRESH_TOKEN || process.env.GOOGLE_GENERAL_REFRESH_TOKEN 
});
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

main().catch(e => { console.error(e.message); if(e.response) console.error(JSON.stringify(e.response.data)); process.exit(1); });
