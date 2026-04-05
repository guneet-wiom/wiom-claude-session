const { google } = require('googleapis');
require('dotenv').config({ path: 'C:\\credentials\\.env' });

const auth = new google.auth.OAuth2(
  process.env.GOOGLE_GENERAL_CLIENT_ID,
  process.env.GOOGLE_GENERAL_CLIENT_SECRET
);
auth.setCredentials({ refresh_token: process.env.GOOGLE_GENERAL_REFRESH_TOKEN });

const sheets = google.sheets({ version: 'v4', auth });
const SPREADSHEET_ID = '1GJc1VCFy4p5UdiHuDnX3B8BJD8cNxqMaY8s80nEmL80';

async function main() {
  // Delete columns W and X (indices 22 and 23) — Digital CAC and Offline/Digital CAC Ratio
  // Delete from right to left so indices don't shift
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId: SPREADSHEET_ID,
    resource: {
      requests: [
        {
          deleteDimension: {
            range: { sheetId: 0, dimension: 'COLUMNS', startIndex: 23, endIndex: 24 }, // col X
          },
        },
        {
          deleteDimension: {
            range: { sheetId: 0, dimension: 'COLUMNS', startIndex: 22, endIndex: 23 }, // col W
          },
        },
      ],
    },
  });
  console.log('Deleted Digital CAC and Offline/Digital CAC Ratio columns.');
}

main().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
