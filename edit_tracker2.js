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
  // Current columns after deletion (Sheet 1):
  // A: Date, B: Zone ID, C: Zone Type, D: Role, E: Deploy Start, F: Deploy End, G: Days Active
  // H-L: Bookings (Pre-deploy, Today, 7d Avg, Lift vs Baseline, Lift vs Control)
  // M-Q: G1 Checks (Pre-deploy, Today, 7d Avg, Lift vs Baseline, Lift vs Control)
  // R-S: QR Scans (Today, Cumulative)
  // T: Material Cost (Cumulative), U: Incremental Bookings, V: Offline CAC
  // W: Status, X: Notes

  // After col V (Offline CAC, index 21), insert 2 new columns
  // New col W = Offline CPBL (on incremental bookings)
  // New col X = Offline CAC (on incremental installs)

  await sheets.spreadsheets.batchUpdate({
    spreadsheetId: SPREADSHEET_ID,
    resource: {
      requests: [
        {
          insertDimension: {
            range: { sheetId: 0, dimension: 'COLUMNS', startIndex: 22, endIndex: 24 },
            inheritFromBefore: true,
          },
        },
      ],
    },
  });
  console.log('Inserted 2 columns after Offline CAC.');

  // Write headers into the new columns (row 2, index 1)
  await sheets.spreadsheets.values.update({
    spreadsheetId: SPREADSHEET_ID,
    range: "'Zone Daily Tracker'!W2:X2",
    valueInputOption: 'USER_ENTERED',
    resource: {
      values: [['Offline CPBL\n(Incr. Bookings)', 'Offline CAC\n(Incr. Installs)']],
    },
  });
  console.log('Headers written.');

  // Apply same COST & CAC group color to the new columns
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId: SPREADSHEET_ID,
    resource: {
      requests: [
        {
          repeatCell: {
            range: { sheetId: 0, startRowIndex: 1, endRowIndex: 2, startColumnIndex: 22, endColumnIndex: 24 },
            cell: {
              userEnteredFormat: {
                backgroundColor: { red: 0.95, green: 0.95, blue: 0.95 },
                textFormat: { bold: true, fontSize: 10 },
                horizontalAlignment: 'CENTER',
                verticalAlignment: 'MIDDLE',
                wrapStrategy: 'WRAP',
              },
            },
            fields: 'userEnteredFormat(backgroundColor,textFormat,horizontalAlignment,verticalAlignment,wrapStrategy)',
          },
        },
      ],
    },
  });
  console.log('Formatting applied. Done.');
}

main().catch(err => {
  console.error('Error:', err.message);
  if (err.response) console.error(JSON.stringify(err.response.data, null, 2));
  process.exit(1);
});
