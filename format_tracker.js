const { google } = require('googleapis');
require('dotenv').config({ path: 'C:\\credentials\\.env' });

const auth = new google.auth.OAuth2(
  process.env.GOOGLE_GENERAL_CLIENT_ID,
  process.env.GOOGLE_GENERAL_CLIENT_SECRET
);
auth.setCredentials({ refresh_token: process.env.GOOGLE_GENERAL_REFRESH_TOKEN });

const sheets = google.sheets({ version: 'v4', auth });
const drive = google.drive({ version: 'v3', auth });

const SPREADSHEET_ID = '1GJc1VCFy4p5UdiHuDnX3B8BJD8cNxqMaY8s80nEmL80';

async function main() {
  const requests = [];

  // --- Sheet 1: Zone Daily Tracker ---

  // Merge group headers (row 1)
  const groupMerges = [
    { start: 7, end: 12 },
    { start: 12, end: 17 },
    { start: 17, end: 19 },
    { start: 19, end: 24 },
  ];
  for (const g of groupMerges) {
    requests.push({
      mergeCells: {
        range: { sheetId: 0, startRowIndex: 0, endRowIndex: 1, startColumnIndex: g.start, endColumnIndex: g.end },
        mergeType: 'MERGE_ALL',
      },
    });
  }

  // Color group headers
  const groupColors = [
    { start: 7, end: 12, color: { red: 0.85, green: 0.92, blue: 0.98 } },
    { start: 12, end: 17, color: { red: 0.89, green: 0.95, blue: 0.84 } },
    { start: 17, end: 19, color: { red: 1, green: 0.95, blue: 0.8 } },
    { start: 19, end: 24, color: { red: 0.96, green: 0.87, blue: 0.87 } },
  ];
  for (const g of groupColors) {
    requests.push({
      repeatCell: {
        range: { sheetId: 0, startRowIndex: 0, endRowIndex: 1, startColumnIndex: g.start, endColumnIndex: g.end },
        cell: {
          userEnteredFormat: {
            backgroundColor: g.color,
            textFormat: { bold: true, fontSize: 11 },
            horizontalAlignment: 'CENTER',
            verticalAlignment: 'MIDDLE',
          },
        },
        fields: 'userEnteredFormat(backgroundColor,textFormat,horizontalAlignment,verticalAlignment)',
      },
    });
  }

  // Row 1 height
  requests.push({
    updateDimensionProperties: {
      range: { sheetId: 0, dimension: 'ROWS', startIndex: 0, endIndex: 1 },
      properties: { pixelSize: 35 },
      fields: 'pixelSize',
    },
  });

  // Sub-header row formatting (row 2)
  requests.push({
    repeatCell: {
      range: { sheetId: 0, startRowIndex: 1, endRowIndex: 2, startColumnIndex: 0, endColumnIndex: 26 },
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
  });

  // Row 2 height for wrapped headers
  requests.push({
    updateDimensionProperties: {
      range: { sheetId: 0, dimension: 'ROWS', startIndex: 1, endIndex: 2 },
      properties: { pixelSize: 50 },
      fields: 'pixelSize',
    },
  });

  // Column widths
  const colWidths = [
    { col: 0, px: 100 },
    { col: 1, px: 70 },
    { col: 2, px: 70 },
    { col: 3, px: 80 },
    { col: 4, px: 100 },
    { col: 5, px: 100 },
    { col: 6, px: 70 },
    { col: 24, px: 80 },
    { col: 25, px: 200 },
  ];
  for (const c of colWidths) {
    requests.push({
      updateDimensionProperties: {
        range: { sheetId: 0, dimension: 'COLUMNS', startIndex: c.col, endIndex: c.col + 1 },
        properties: { pixelSize: c.px },
        fields: 'pixelSize',
      },
    });
  }

  // Conditional formatting: Control rows = light gray
  requests.push({
    addConditionalFormatRule: {
      rule: {
        ranges: [{ sheetId: 0, startRowIndex: 2, startColumnIndex: 0, endColumnIndex: 26 }],
        booleanRule: {
          condition: { type: 'CUSTOM_FORMULA', values: [{ userEnteredValue: '=$D3="Control"' }] },
          format: { backgroundColor: { red: 0.95, green: 0.95, blue: 0.95 } },
        },
      },
      index: 0,
    },
  });

  // Deployed row zone type coloring
  const zoneTypeColors = [
    { type: 'P1', color: { red: 0.93, green: 0.96, blue: 1 } },
    { type: 'P2', color: { red: 0.93, green: 1, blue: 0.93 } },
    { type: 'P3', color: { red: 1, green: 0.96, blue: 0.91 } },
  ];
  for (const zt of zoneTypeColors) {
    requests.push({
      addConditionalFormatRule: {
        rule: {
          ranges: [{ sheetId: 0, startRowIndex: 2, startColumnIndex: 0, endColumnIndex: 26 }],
          booleanRule: {
            condition: {
              type: 'CUSTOM_FORMULA',
              values: [{ userEnteredValue: `=AND($C3="${zt.type}",$D3="Deployed")` }],
            },
            format: { backgroundColor: zt.color },
          },
        },
        index: 0,
      },
    });
  }

  // KILL SWITCH: Red when CAC ratio > 3 AND days >= 5
  requests.push({
    addConditionalFormatRule: {
      rule: {
        ranges: [{ sheetId: 0, startRowIndex: 2, startColumnIndex: 0, endColumnIndex: 26 }],
        booleanRule: {
          condition: {
            type: 'CUSTOM_FORMULA',
            values: [{ userEnteredValue: '=AND($G3>=5,$X3>3,$D3="Deployed")' }],
          },
          format: {
            backgroundColor: { red: 1, green: 0.78, blue: 0.78 },
            textFormat: { bold: true },
          },
        },
      },
      index: 0,
    },
  });

  // Status "Kill-switched" = red text
  requests.push({
    addConditionalFormatRule: {
      rule: {
        ranges: [{ sheetId: 0, startRowIndex: 2, startColumnIndex: 24, endColumnIndex: 25 }],
        booleanRule: {
          condition: { type: 'TEXT_EQ', values: [{ userEnteredValue: 'Kill-switched' }] },
          format: {
            backgroundColor: { red: 0.85, green: 0.15, blue: 0.15 },
            textFormat: { bold: true, foregroundColor: { red: 1, green: 1, blue: 1 } },
          },
        },
      },
      index: 0,
    },
  });

  // --- Sheet 2: Daily Summary ---
  requests.push({
    repeatCell: {
      range: { sheetId: 1, startRowIndex: 0, endRowIndex: 1, startColumnIndex: 0, endColumnIndex: 13 },
      cell: {
        userEnteredFormat: {
          backgroundColor: { red: 0.18, green: 0.2, blue: 0.28 },
          textFormat: { bold: true, fontSize: 11, foregroundColor: { red: 1, green: 1, blue: 1 } },
          horizontalAlignment: 'CENTER',
          verticalAlignment: 'MIDDLE',
          wrapStrategy: 'WRAP',
        },
      },
      fields: 'userEnteredFormat(backgroundColor,textFormat,horizontalAlignment,verticalAlignment,wrapStrategy)',
    },
  });

  requests.push({
    updateDimensionProperties: {
      range: { sheetId: 1, dimension: 'ROWS', startIndex: 0, endIndex: 1 },
      properties: { pixelSize: 55 },
      fields: 'pixelSize',
    },
  });

  // Lift columns green/red
  for (const col of [5, 8]) {
    requests.push({
      addConditionalFormatRule: {
        rule: {
          ranges: [{ sheetId: 1, startRowIndex: 1, startColumnIndex: col, endColumnIndex: col + 1 }],
          booleanRule: {
            condition: { type: 'NUMBER_GREATER', values: [{ userEnteredValue: '0' }] },
            format: { textFormat: { bold: true, foregroundColor: { red: 0.13, green: 0.55, blue: 0.13 } } },
          },
        },
        index: 0,
      },
    });
    requests.push({
      addConditionalFormatRule: {
        rule: {
          ranges: [{ sheetId: 1, startRowIndex: 1, startColumnIndex: col, endColumnIndex: col + 1 }],
          booleanRule: {
            condition: { type: 'NUMBER_LESS', values: [{ userEnteredValue: '0' }] },
            format: { textFormat: { bold: true, foregroundColor: { red: 0.8, green: 0.13, blue: 0.13 } } },
          },
        },
        index: 0,
      },
    });
  }

  // --- Sheet 3: Zone Type Comparison ---
  requests.push({
    repeatCell: {
      range: { sheetId: 2, startRowIndex: 0, endRowIndex: 1, startColumnIndex: 0, endColumnIndex: 8 },
      cell: {
        userEnteredFormat: {
          backgroundColor: { red: 0.18, green: 0.2, blue: 0.28 },
          textFormat: { bold: true, fontSize: 11, foregroundColor: { red: 1, green: 1, blue: 1 } },
          horizontalAlignment: 'CENTER',
          verticalAlignment: 'MIDDLE',
          wrapStrategy: 'WRAP',
        },
      },
      fields: 'userEnteredFormat(backgroundColor,textFormat,horizontalAlignment,verticalAlignment,wrapStrategy)',
    },
  });

  // Zone type row coloring
  for (const zt of zoneTypeColors) {
    requests.push({
      addConditionalFormatRule: {
        rule: {
          ranges: [{ sheetId: 2, startRowIndex: 1, startColumnIndex: 0, endColumnIndex: 8 }],
          booleanRule: {
            condition: {
              type: 'CUSTOM_FORMULA',
              values: [{ userEnteredValue: `=$B2="${zt.type}"` }],
            },
            format: { backgroundColor: zt.color },
          },
        },
        index: 0,
      },
    });
  }

  // Apply all
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId: SPREADSHEET_ID,
    resource: { requests },
  });
  console.log('All formatting applied.');

  // Share
  try {
    await drive.permissions.create({
      fileId: SPREADSHEET_ID,
      resource: { type: 'user', role: 'writer', emailAddress: 'guneet.singh@wiom.in' },
      sendNotificationEmail: false,
    });
    console.log('Shared with guneet.singh@wiom.in');
  } catch (e) {
    console.log('Share note:', e.message);
  }

  console.log('\nDONE:', `https://docs.google.com/spreadsheets/d/${SPREADSHEET_ID}/edit`);
}

main().catch(err => {
  console.error('Error:', err.message);
  if (err.response) console.error(JSON.stringify(err.response.data, null, 2));
  process.exit(1);
});
