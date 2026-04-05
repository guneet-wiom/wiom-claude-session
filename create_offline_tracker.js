const { google } = require('googleapis');
require('dotenv').config({ path: 'C:\\credentials\\.env' });

const CLIENT_ID = process.env.GOOGLE_GENERAL_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_GENERAL_CLIENT_SECRET;
const REFRESH_TOKEN = process.env.GOOGLE_GENERAL_REFRESH_TOKEN;

if (!CLIENT_ID || !CLIENT_SECRET || !REFRESH_TOKEN) {
  console.error('Missing Google OAuth credentials in C:\\credentials\\.env');
  process.exit(1);
}

const auth = new google.auth.OAuth2(CLIENT_ID, CLIENT_SECRET);
auth.setCredentials({ refresh_token: REFRESH_TOKEN });

const sheets = google.sheets({ version: 'v4', auth });
const drive = google.drive({ version: 'v3', auth });

// Zone data
const ZONES = [
  { id: 'Z1', type: 'P1', role: 'Deployed' },
  { id: 'Z1-C', type: 'P1', role: 'Control' },
  { id: 'Z2', type: 'P1', role: 'Deployed' },
  { id: 'Z2-C', type: 'P1', role: 'Control' },
  { id: 'Z3', type: 'P2', role: 'Deployed' },
  { id: 'Z3-C', type: 'P2', role: 'Control' },
  { id: 'Z4', type: 'P2', role: 'Deployed' },
  { id: 'Z4-C', type: 'P2', role: 'Control' },
  { id: 'Z5', type: 'P3', role: 'Deployed' },
  { id: 'Z5-C', type: 'P3', role: 'Control' },
  { id: 'Z6', type: 'P3', role: 'Deployed' },
  { id: 'Z6-C', type: 'P3', role: 'Control' },
];

const DATES = [];
for (let d = 20; d <= 31; d++) {
  DATES.push(`2026-03-${d < 10 ? '0' + d : d}`);
}

async function main() {
  // 1. Create spreadsheet with 3 sheets
  const spreadsheet = await sheets.spreadsheets.create({
    resource: {
      properties: { title: 'Offline Campaign Tracker — March 2026' },
      sheets: [
        {
          properties: { sheetId: 0, title: 'Zone Daily Tracker', gridProperties: { frozenRowCount: 2, frozenColumnCount: 4 } },
        },
        {
          properties: { sheetId: 1, title: 'Daily Summary', gridProperties: { frozenRowCount: 1, frozenColumnCount: 1 } },
        },
        {
          properties: { sheetId: 2, title: 'Zone Type Comparison', gridProperties: { frozenRowCount: 1, frozenColumnCount: 2 } },
        },
      ],
    },
  });

  const spreadsheetId = spreadsheet.data.spreadsheetId;
  console.log('Created spreadsheet:', spreadsheetId);
  console.log('URL:', spreadsheet.data.spreadsheetUrl);

  // ===== SHEET 1: Zone Daily Tracker =====
  const s1Headers1 = [
    '', '', '', '', '', '', '',
    'BOOKINGS', '', '', '', '',
    'G1 CHECKS', '', '', '', '',
    'QR SCANS', '',
    'COST & CAC', '', '', '', '',
    '', ''
  ];
  const s1Headers2 = [
    'Date', 'Zone ID', 'Zone Type', 'Role', 'Deploy Start', 'Deploy End', 'Days Active',
    'Pre-deploy\n(5d avg)', 'Today', '7d Rolling Avg', 'Lift vs Baseline %', 'Lift vs Control %',
    'Pre-deploy\n(5d avg)', 'Today', '7d Rolling Avg', 'Lift vs Baseline %', 'Lift vs Control %',
    'Today', 'Cumulative',
    'Material Cost\n(Cumulative)', 'Incremental\nBookings', 'Offline CAC', 'Digital CAC\n(Same Geo)', 'Offline/Digital\nCAC Ratio',
    'Status', 'Notes'
  ];

  // Pre-fill rows for each date × zone combo
  const s1Data = [s1Headers1, s1Headers2];
  for (const date of DATES) {
    for (let i = 0; i < ZONES.length; i++) {
      const z = ZONES[i];
      const row = [
        date, z.id, z.type, z.role,
        '', '', // deploy start/end — to be filled
        '', // days active — formula later
        '', '', '', '', '', // bookings
        '', '', '', '', '', // g1 checks
        '', '', // qr scans
        '', '', '', '', '', // cost & cac
        z.role === 'Control' ? 'Control' : 'Active', // status
        ''
      ];
      s1Data.push(row);
    }
    // Add empty separator row between dates
    s1Data.push(Array(26).fill(''));
  }

  // ===== SHEET 2: Daily Summary =====
  const s2Headers = [
    'Date', 'Active Deployed Zones', 'Active Control Zones',
    'Bookings\nDeployed Avg', 'Bookings\nControl Avg', 'Booking Lift\n(D vs C) %',
    'G1 Checks\nDeployed Avg', 'G1 Checks\nControl Avg', 'G1 Check Lift\n(D vs C) %',
    'Total QR Scans', 'Blended\nOffline CAC', 'Digital CAC',
    'Kill-Switch\nZones Flagged'
  ];
  const s2Data = [s2Headers];
  for (const date of DATES) {
    s2Data.push([date, '', '', '', '', '', '', '', '', '', '', '', '']);
  }

  // ===== SHEET 3: Zone Type Comparison =====
  const s3Headers = [
    'Date', 'Zone Type',
    'Avg QR Scans\n/Zone', 'Avg Booking Lift %\n(D vs C)', 'Avg G1 Check Lift %\n(D vs C)',
    'Avg Offline CAC', 'Best Zone', 'Worst Zone'
  ];
  const s3Data = [s3Headers];
  for (const date of DATES) {
    for (const type of ['P1', 'P2', 'P3']) {
      s3Data.push([date, type, '', '', '', '', '', '']);
    }
    s3Data.push(Array(8).fill('')); // separator
  }

  // Write all data
  await sheets.spreadsheets.values.batchUpdate({
    spreadsheetId,
    resource: {
      valueInputOption: 'USER_ENTERED',
      data: [
        { range: "'Zone Daily Tracker'!A1", values: s1Data },
        { range: "'Daily Summary'!A1", values: s2Data },
        { range: "'Zone Type Comparison'!A1", values: s3Data },
      ],
    },
  });
  console.log('Data written.');

  // ===== FORMATTING =====
  const requests = [];

  // --- Sheet 1 formatting ---

  // Merge group headers (row 1)
  const groupMerges = [
    { start: 7, end: 12, label: 'BOOKINGS' },
    { start: 12, end: 17, label: 'G1 CHECKS' },
    { start: 17, end: 19, label: 'QR SCANS' },
    { start: 19, end: 24, label: 'COST & CAC' },
  ];

  for (const g of groupMerges) {
    requests.push({
      mergeCells: {
        range: { sheetId: 0, startRowIndex: 0, endRowIndex: 1, startColumnIndex: g.start, endColumnIndex: g.end },
        mergeType: 'MERGE_ALL',
      },
    });
  }

  // Color the group headers
  const groupColors = [
    { start: 7, end: 12, color: { red: 0.85, green: 0.92, blue: 0.98 } },   // blue — bookings
    { start: 12, end: 17, color: { red: 0.89, green: 0.95, blue: 0.84 } },  // green — g1 checks
    { start: 17, end: 19, color: { red: 1, green: 0.95, blue: 0.8 } },      // orange — qr
    { start: 19, end: 24, color: { red: 0.96, green: 0.87, blue: 0.87 } },  // red — cost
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

  // Header row 2 formatting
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

  // Auto-resize and set column widths
  const colWidths = [
    { col: 0, px: 100 }, // date
    { col: 1, px: 70 },  // zone id
    { col: 2, px: 70 },  // zone type
    { col: 3, px: 80 },  // role
    { col: 4, px: 100 }, // deploy start
    { col: 5, px: 100 }, // deploy end
    { col: 6, px: 80 },  // days active
    { col: 25, px: 80 }, // status
    { col: 25, px: 200 }, // notes (col Z, index 25)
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

  // Highlight Control rows in light gray
  // We'll use conditional formatting for Role = Control
  requests.push({
    addConditionalFormatRule: {
      rule: {
        ranges: [{ sheetId: 0, startRowIndex: 2, startColumnIndex: 0, endColumnIndex: 26 }],
        booleanRule: {
          condition: { type: 'CUSTOM_FORMULA', values: [{ userEnteredValue: '=$D3="Control"' }] },
          format: { backgroundColor: { red: 0.96, green: 0.96, blue: 0.96 } },
        },
      },
      index: 0,
    },
  });

  // Highlight Deployed rows with role coloring by zone type
  // P1 = light blue tint, P2 = light green tint, P3 = light orange tint
  const zoneTypeColors = [
    { type: 'P1', color: { red: 0.92, green: 0.95, blue: 1 } },
    { type: 'P2', color: { red: 0.92, green: 1, blue: 0.92 } },
    { type: 'P3', color: { red: 1, green: 0.96, blue: 0.9 } },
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

  // KILL SWITCH — Red highlight when CAC ratio > 3 and days >= 5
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
            backgroundColor: { red: 1, green: 0.8, blue: 0.8 },
            textFormat: { bold: true },
          },
        },
      },
      index: 0,
    },
  });

  // Status column — "Kill-switched" in red
  requests.push({
    addConditionalFormatRule: {
      rule: {
        ranges: [{ sheetId: 0, startRowIndex: 2, startColumnIndex: 25, endColumnIndex: 26 }],
        booleanRule: {
          condition: { type: 'TEXT_EQ', values: [{ userEnteredValue: 'Kill-switched' }] },
          format: {
            backgroundColor: { red: 0.9, green: 0.2, blue: 0.2 },
            textFormat: { bold: true, foregroundColor: { red: 1, green: 1, blue: 1 } },
          },
        },
      },
      index: 0,
    },
  });

  // --- Sheet 2 formatting ---
  requests.push({
    repeatCell: {
      range: { sheetId: 1, startRowIndex: 0, endRowIndex: 1, startColumnIndex: 0, endColumnIndex: 13 },
      cell: {
        userEnteredFormat: {
          backgroundColor: { red: 0.2, green: 0.2, blue: 0.3 },
          textFormat: { bold: true, fontSize: 11, foregroundColor: { red: 1, green: 1, blue: 1 } },
          horizontalAlignment: 'CENTER',
          verticalAlignment: 'MIDDLE',
          wrapStrategy: 'WRAP',
        },
      },
      fields: 'userEnteredFormat(backgroundColor,textFormat,horizontalAlignment,verticalAlignment,wrapStrategy)',
    },
  });

  // Row height for header
  requests.push({
    updateDimensionProperties: {
      range: { sheetId: 1, dimension: 'ROWS', startIndex: 0, endIndex: 1 },
      properties: { pixelSize: 50 },
      fields: 'pixelSize',
    },
  });

  // Lift columns — green if positive, red if negative
  for (const col of [5, 8]) { // booking lift, g1 lift
    requests.push({
      addConditionalFormatRule: {
        rule: {
          ranges: [{ sheetId: 1, startRowIndex: 1, startColumnIndex: col, endColumnIndex: col + 1 }],
          booleanRule: {
            condition: { type: 'NUMBER_GREATER', values: [{ userEnteredValue: '0' }] },
            format: { textFormat: { foregroundColor: { red: 0.13, green: 0.55, blue: 0.13 } } },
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
            format: { textFormat: { foregroundColor: { red: 0.8, green: 0.13, blue: 0.13 } } },
          },
        },
        index: 0,
      },
    });
  }

  // --- Sheet 3 formatting ---
  requests.push({
    repeatCell: {
      range: { sheetId: 2, startRowIndex: 0, endRowIndex: 1, startColumnIndex: 0, endColumnIndex: 8 },
      cell: {
        userEnteredFormat: {
          backgroundColor: { red: 0.2, green: 0.2, blue: 0.3 },
          textFormat: { bold: true, fontSize: 11, foregroundColor: { red: 1, green: 1, blue: 1 } },
          horizontalAlignment: 'CENTER',
          verticalAlignment: 'MIDDLE',
          wrapStrategy: 'WRAP',
        },
      },
      fields: 'userEnteredFormat(backgroundColor,textFormat,horizontalAlignment,verticalAlignment,wrapStrategy)',
    },
  });

  // Zone type color coding in Sheet 3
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

  // Apply all formatting
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId,
    resource: { requests },
  });
  console.log('Formatting applied.');

  // Share with user
  await drive.permissions.create({
    fileId: spreadsheetId,
    resource: {
      type: 'user',
      role: 'writer',
      emailAddress: 'guneet.singh@wiom.in',
    },
    sendNotificationEmail: false,
  });
  console.log('Shared with guneet.singh@wiom.in');

  console.log('\nDONE. Sheet URL:', spreadsheet.data.spreadsheetUrl);
}

main().catch(err => {
  console.error('Error:', err.message);
  if (err.response) console.error('Response:', JSON.stringify(err.response.data, null, 2));
  process.exit(1);
});
