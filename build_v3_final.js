const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell,
        WidthType, BorderStyle, AlignmentType, ShadingType, LevelFormat } = require('docx');

// Page: US Letter, 1" margins → content width = 9360 DXA
const CONTENT_WIDTH = 9360;
const HEADER_BG = '1F2937';
const WHITE = 'FFFFFF';
const ACCENT = 'EC4899';

const border = { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' };
const borders = { top: border, bottom: border, left: border, right: border };
const cellMargins = { top: 80, bottom: 80, left: 120, right: 120 };

// Helper: build a table with correct dual widths
function makeTable(headers, dataRows) {
  const colCount = headers.length;
  const colWidth = Math.floor(CONTENT_WIDTH / colCount);
  const colWidths = Array(colCount).fill(colWidth);
  // Adjust last column to absorb rounding remainder
  colWidths[colCount - 1] = CONTENT_WIDTH - colWidth * (colCount - 1);

  const hRow = new TableRow({
    tableHeader: true,
    children: headers.map((h, i) => new TableCell({
      borders,
      width: { size: colWidths[i], type: WidthType.DXA },
      shading: { fill: HEADER_BG, type: ShadingType.CLEAR },
      margins: cellMargins,
      children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, size: 20, font: 'Arial', color: WHITE })] })]
    }))
  });

  const rows = dataRows.map((row, ri) => {
    const isTotal = row.some(c => /\*\*/.test(String(c)));
    const fill = isTotal ? 'FEF3C7' : (ri % 2 === 0 ? WHITE : 'F5F5F5');
    return new TableRow({
      children: row.map((cell, ci) => {
        const txt = String(cell);
        const bold = txt.includes('**') || isTotal;
        const strike = txt.startsWith('~~');
        const clean = txt.replace(/\*\*/g, '').replace(/~~/g, '');
        return new TableCell({
          borders,
          width: { size: colWidths[ci], type: WidthType.DXA },
          shading: { fill, type: ShadingType.CLEAR },
          margins: cellMargins,
          children: [new Paragraph({ children: [new TextRun({ text: clean, bold, strike, size: 20, font: 'Arial' })] })]
        });
      })
    });
  });

  return new Table({
    width: { size: CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: colWidths,
    rows: [hRow, ...rows]
  });
}

function h1(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(text)] });
}
function h2(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(text)] });
}
function h3(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun(text)] });
}
function p(text, opts = {}) {
  return new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text, size: 22, font: 'Arial', ...opts })] });
}
function boldP(label, value) {
  return new Paragraph({ spacing: { after: 60 }, children: [
    new TextRun({ text: label, bold: true, size: 22, font: 'Arial' }),
    new TextRun({ text: value, size: 22, font: 'Arial' }),
  ]});
}
function gap() { return new Paragraph({ spacing: { after: 120 }, children: [] }); }

function codeBlock(lines) {
  return lines.map(line => new Paragraph({
    spacing: { after: 20 },
    indent: { left: 360 },
    shading: { fill: 'FDF2F8', type: ShadingType.CLEAR },
    border: { left: { style: BorderStyle.SINGLE, size: 6, color: ACCENT } },
    children: [new TextRun({ text: line, font: 'Consolas', size: 18 })]
  }));
}

function alertBox(text) {
  return new Paragraph({
    spacing: { before: 120, after: 120 },
    indent: { left: 360 },
    shading: { fill: 'FEF2F2', type: ShadingType.CLEAR },
    border: { left: { style: BorderStyle.SINGLE, size: 6, color: 'DC2626' } },
    children: [new TextRun({ text, font: 'Arial', size: 22, bold: true, color: 'DC2626' })]
  });
}

// ===== DOCUMENT CONTENT =====
const children = [
  // Title block
  new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: 'Wiom Offline Marketing Plan v3', size: 36, bold: true, font: 'Arial' })] }),
  new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: 'March 15\u201331, 2026 | Machine-Readable Reference Document', size: 24, font: 'Arial', color: '6B7280' })] }),
  new Paragraph({ spacing: { after: 240 }, children: [new TextRun({ text: 'Updated with Satyam\u2019s revisions (Mar 23)', size: 22, font: 'Arial', color: ACCENT, italics: true })] }),

  // 1. Campaign Context
  h1('1. Campaign Context'),
  boldP('Sprint: ', 'March 15\u201331, 2026 (Growth Acceleration)'),
  boldP('Market: ', 'Delhi only (confirmed)'),
  boldP('Delhi geo ceiling: ', '80% of activation + offline spend'),
  boldP('Objective: ', 'Discover which life situation triggers Wiom installs. Teach \u201cJitne din recharge, utne din Net\u201d at scale.'),
  boldP('Offline starts: ', 'Mar 20\u201321 (supersedes Operating Plan Mar 17)'),
  boldP('Offline waits for: ', '5 days of digital data (Mar 15\u201319)'),
  boldP('Classification: ', 'Tier 1 (CAC-Responsive) \u2014 budget reallocated at each checkpoint'),
  gap(),

  // 2. Zone Structure
  h1('2. Zone Structure'),
  boldP('Grid size: ', '1 sq km | Zone size: ~15 sq km'),
  boldP('Total zones: ', '25 | Deployed in March: 6 (2 per category)'),
  boldP('Zone map: ', 'https://www.google.com/maps/d/u/0/edit?mid=1NpdcUAJGwiinWhLRNCoPI1JUqNSVYA4'),
  gap(),
  h2('Zone Categories (updated Mar 23)'),
  makeTable(
    ['Category', 'Label', 'Selection Criteria', 'Objective', 'Materials'],
    [
      ['P1', 'Blackout', 'Bottom 25% digital engagement', 'First-time awareness where infra exists but low digital ad exposure', 'Sunpacks + QR Flyers'],
      ['P2', 'High Digital', 'Top 25% digital engagement', 'Reinforce digital ads with physical presence', 'QR Flyers only'],
      ['P3', 'Partner-Dense', 'High partner density', 'Support technician conversations with physical proof', 'Gen Stickers + QR Flyers'],
    ]
  ),
  gap(),
  h3('v3 Changes from v2'),
  boldP('P1: ', 'Added QR flyers (20% coverage) \u2014 was sunpacks-only'),
  boldP('P2: ', 'Reduced flyer coverage 40% \u2192 25%'),
  boldP('P3: ', 'Removed router stickers. Reduced flyer coverage 40% \u2192 20%'),
  boldP('All zones: ', 'QR \u2192 Play Store. Unique UTM per zone type.'),
  gap(),

  // 3. Phasing
  h1('3. Phasing'),
  makeTable(
    ['Phase', 'Dates', 'Zones', 'Action'],
    [
      ['Digital learning', 'Mar 15\u201319', '0 offline', 'Observe which zones generate bookings'],
      ['**Offline Phase 1**', '**Mar 20\u201322**', '**3 (1\u00d7 P1, 1\u00d7 P2, 1\u00d7 P3)**', 'First deployment wave'],
      ['Checkpoint', 'Mar 22', '\u2014', 'Review Phase 1 data'],
      ['**Offline Phase 2**', '**Mar 23\u201325**', '**+3 = 6 total**', 'Starts on schedule regardless of Phase 1'],
      ['Final checkpoint', 'Mar 31', '6', 'Full offline vs digital CAC comparison'],
    ]
  ),
  gap(),
  h3('Brand Color: Phase B (Mar 20\u201331) = 70:30 Yellow:Brand'),
  gap(),

  // 4. Material Quantities
  h1('4. Material Quantities'),
  h2('Per Zone (15 sq km)'),
  makeTable(
    ['Material', 'P1 (Blackout)', 'P2 (High Digital)', 'P3 (Partner-Dense)', 'Formula'],
    [
      ['Sunpacks', '3,200', '\u2014', '\u2014', 'Flat (pole density calc)'],
      ['Gen Stickers', '\u2014', '\u2014', '9,600', '3\u00d7 sunpack qty'],
      ['~~Router Stickers~~', '~~\u2014~~', '~~\u2014~~', '~~5,000~~', '**DROPPED (Mar 23)**'],
      ['QR Flyers', '33,750', '42,188', '33,750', '15 \u00d7 9,000 \u00d7 cov% \u00d7 1.25'],
      ['**Total per zone**', '**36,950**', '**42,188**', '**43,350**', ''],
    ]
  ),
  gap(),
  h3('Flyer Coverage by Zone Type'),
  makeTable(
    ['Zone Type', 'Coverage', 'Rationale'],
    [
      ['P1', '20%', 'New \u2014 zero prior touchpoint'],
      ['P2', '25%', 'Reduced \u2014 digital heavy lifting'],
      ['P3', '20%', 'Reduced \u2014 partner conversations primary'],
    ]
  ),
  gap(),
  h2('Full Deployment \u2014 6 Zones'),
  makeTable(
    ['Material', 'P1 \u00d7 2', 'P2 \u00d7 2', 'P3 \u00d7 2', 'Total'],
    [
      ['Sunpacks', '6,400', '\u2014', '\u2014', '6,400'],
      ['Gen Stickers', '\u2014', '\u2014', '19,200', '19,200'],
      ['QR Flyers', '67,500', '84,376', '67,500', '2,19,376'],
      ['**Total**', '**73,900**', '**84,376**', '**86,700**', '**2,44,976**'],
    ]
  ),
  gap(),

  // 5. Unit Costs
  h1('5. Unit Costs'),
  makeTable(
    ['Material', 'Print', 'Distribution', 'Total', 'Source'],
    [
      ['Sunpacks (Mar)', '\u20B933', 'Included', '\u20B933', 'User-defined'],
      ['Sunpacks (Jan)', '\u20B927', 'Included', '\u20B927', 'User-defined'],
      ['Gen Stickers', '\u20B90.7', '\u20B92', '\u20B92.7', 'User-defined'],
      ['QR Flyers', '\u20B90.5', '\u20B92', '\u20B92.5', 'User-defined'],
    ]
  ),
  gap(),

  // 6. Cost Tables
  h1('6. Cost Tables'),
  h2('Table 1 \u2014 Per Zone'),
  makeTable(
    ['Zone Type', 'Sunpacks', 'Gen Stickers', 'Flyers (Print)', 'Flyers (Dist)', 'Total Cost'],
    [
      ['P1', '\u20B91,05,600', '\u2014', '\u20B916,875', '\u20B967,500', '\u20B91,89,975'],
      ['P2', '\u2014', '\u2014', '\u20B921,094', '\u20B984,376', '\u20B91,05,470'],
      ['P3', '\u2014', '\u20B925,920', '\u20B916,875', '\u20B967,500', '\u20B91,10,295'],
    ]
  ),
  gap(),
  h2('Table 2 \u2014 Full Deployment (6 zones)'),
  makeTable(
    ['Zone Type', 'Sunpacks', 'Gen Stickers', 'Flyers (Print)', 'Flyers (Dist)', 'Total Cost'],
    [
      ['P1 \u00d7 2', '\u20B92,11,200', '\u2014', '\u20B933,750', '\u20B91,35,000', '\u20B93,79,950'],
      ['P2 \u00d7 2', '\u2014', '\u2014', '\u20B942,188', '\u20B91,68,752', '\u20B92,10,940'],
      ['P3 \u00d7 2', '\u2014', '\u20B951,840', '\u20B933,750', '\u20B91,35,000', '\u20B92,20,590'],
      ['**Total**', '**\u20B92,11,200**', '**\u20B951,840**', '**\u20B91,09,688**', '**\u20B94,38,752**', '**\u20B98,11,480**'],
    ]
  ),
  gap(),
  h2('Table 3 \u2014 Jan vs March Comparison'),
  makeTable(
    ['', 'Jan (Plan)', 'Jan (Actual)', 'March v2', 'March v3'],
    [
      ['Zones', '280', '280', '6', '6'],
      ['Sunpacks', '1,10,000', '35,000', '6,400', '6,400'],
      ['Gen Stickers', '3,30,000', '1,10,000', '19,200', '19,200'],
      ['Router Stickers', '\u2014', '\u2014', '10,000', '**0 (dropped)**'],
      ['QR Flyers', '\u2014', '\u2014', '2,70,000', '**2,19,376**'],
      ['**Total qty**', '**4,40,000**', '**1,45,000**', '**3,05,600**', '**2,44,976**'],
      ['Sunpack cost', '\u20B929,70,000 (@\u20B927)', '\u20B99,45,000', '\u20B92,11,200 (@\u20B933)', '\u20B92,11,200'],
      ['Sticker cost', '\u20B92,31,000 (@\u20B90.7)', '\u20B977,000', '\u20B978,840 (@\u20B92.7)', '\u20B951,840'],
      ['Flyer cost', '\u2014', '\u2014', '\u20B96,75,000 (@\u20B92.5)', '\u20B95,48,440'],
      ['**Total cost**', '**\u20B932,01,000**', '**\u20B910,22,000**', '**\u20B99,65,040**', '**\u20B98,11,480**'],
    ]
  ),
  gap(),
  h3('v2 \u2192 v3 Savings: \u20B91,53,560'),
  boldP('Router stickers dropped: ', '\u2212\u20B927,000'),
  boldP('Flyer qty reduced: ', '\u2212\u20B91,26,560'),
  boldP('P1 flyers added: ', 'partially offsets'),
  gap(),

  // 7. Calculation Formulas
  h1('7. Calculation Formulas'),
  h3('Sunpacks'),
  ...codeBlock([
    'pole_density = 500\u2013800 usable poles/sq km',
    'saturation = 1:4 poles, buffer = +25%',
    'per_zone = 15 \u00d7 650 \u00f7 4 \u00d7 1.25 = ~3,050 \u2192 3,200 flat',
    'cost = 3,200 \u00d7 \u20B933 = \u20B91,05,600',
  ]),
  gap(),
  h3('General Stickers'),
  ...codeBlock([
    'ratio = 3\u00d7 sunpack (Jan: 1,10,000 / 35,000 \u2248 3.14\u00d7)',
    'per_zone = 9,600 | cost = \u20B925,920',
  ]),
  gap(),
  h3('QR Flyers'),
  ...codeBlock([
    'hh_per_sq_km = 9,000 (P90, Delhi Wiom TAM)',
    'P1: 1,35,000 \u00d7 20% \u00d7 1.25 = 33,750',
    'P2: 1,35,000 \u00d7 25% \u00d7 1.25 = 42,188',
    'P3: 1,35,000 \u00d7 20% \u00d7 1.25 = 33,750',
  ]),
  gap(),

  // 8. QR Code & UTM
  h1('8. QR Code & UTM Setup'),
  boldP('Destination: ', 'Google Play Store (not website)'),
  boldP('UTM: ', 'Unique per zone type (P1/P2/P3)'),
  boldP('Example: ', '?utm_source=offline&utm_medium=flyer&utm_campaign=mar26&utm_content=p1_blackout'),
  gap(),

  // 9. Measurement
  h1('9. Measurement Framework'),
  makeTable(
    ['#', 'Metric', 'What It Measures', 'How to Track'],
    [
      ['1', 'QR scans per zone type', 'Which zone drives most interest', 'UTM-tagged Play Store URLs'],
      ['2', 'Booking lift', 'Does offline increase bookings', 'Deployed vs control zones'],
      ['3', 'Install lift', 'Does offline increase installs', 'Same zone pre vs post'],
    ]
  ),
  gap(),
  h2('Dashboard Table'),
  makeTable(
    ['Zone ID', 'Zone Type', 'Deploy Date', 'Pre-deploy bookings/day', 'Post-deploy bookings/day', 'Lift %'],
    [['\u2014', '\u2014', '\u2014', '(5-day avg)', '(rolling from Day 2)', '\u2014']],
  ),
  gap(),
  h2('Kill-Switch Rule'),
  alertBox('IF offline CAC > 3\u00d7 digital CAC AFTER 5 days \u2192 PAUSE that zone. Do NOT wait for sprint end.'),
  gap(),

  // 10. Message Content
  h1('10. Message Content'),
  h3('Sunpacks/Stickers (no CTA)'),
  ...codeBlock(['Recharge-wala Ghar ka Net', 'Jitne din recharge, utne din Net', 'Wiom']),
  gap(),
  h3('QR Flyers (has CTA)'),
  ...codeBlock(['Recharge-wala Ghar ka Net', 'Jitne din recharge, utne din Net', 'Wiom lagwane ke liye scan karein', '[QR \u2192 Play Store]']),
  gap(),

  // 11. Assumptions
  h1('11. Assumptions'),
  makeTable(
    ['Variable', 'Value', 'Source', 'Confidence'],
    [
      ['Zone size', '15 sq km', 'Grid clustering', 'Defined'],
      ['Sunpacks/zone', '3,200', 'Satyam calc', 'High'],
      ['Sticker ratio', '3\u00d7 sunpacks', 'Jan actual', 'High'],
      ['Wiom TAM/sq km', '9,000 HH', 'P90 Master Grid', 'High'],
      ['Flyer coverage P1', '20%', 'Satyam (Mar 23)', 'Confirmed'],
      ['Flyer coverage P2', '25%', 'Satyam (Mar 23)', 'Confirmed'],
      ['Flyer coverage P3', '20%', 'Satyam (Mar 23)', 'Confirmed'],
      ['Buffer', '+25%', 'Satyam Q1 calc', 'High'],
      ['Building type', 'G+3, 4 HH/bldg', 'Target audience', 'High'],
      ['Sunpack cost (Mar)', '\u20B933', 'Vendor rate', 'Confirmed'],
      ['Sunpack cost (Jan)', '\u20B927', 'Vendor rate', 'Confirmed'],
      ['Sticker cost', '\u20B92.7', 'Vendor rate', 'Confirmed'],
      ['Flyer cost', '\u20B92.5', 'Vendor rate', 'Confirmed'],
      ['QR destination', 'Play Store', 'Satyam (Mar 23)', 'Confirmed'],
      ['Kill-switch', '3\u00d7 digital CAC / 5d', 'Satyam (Mar 23)', 'Confirmed'],
    ]
  ),
  gap(),

  // 12. Open Questions
  h1('12. Open Questions'),
  makeTable(
    ['#', 'Question', 'Status'],
    [
      ['Q1', 'Router Stickers', '**RESOLVED \u2014 Dropped**'],
      ['Q2', 'Phase 2 Sequencing', '**RESOLVED \u2014 Starts on schedule**'],
      ['Q3', 'Vendor capacity for back-to-back phases', 'Open \u2014 Smit'],
      ['Q4', 'UTM naming convention', 'Open \u2014 Marketing'],
      ['Q5', 'QR code generation for Phase B artwork', 'Open \u2014 Design'],
    ]
  ),
  gap(),

  // 13. Source Documents
  h1('13. Source Documents'),
  makeTable(
    ['Doc', 'Author', 'Date', 'Role'],
    [
      ['Operating Plan', 'Satyam', 'Mar 11', 'Base plan'],
      ['Campaign Architecture Addendum', 'Satyam', 'Mar 12', 'Creative-led revision'],
      ['Response to Team Questions', 'Satyam', 'Mar 12', 'Delhi ceiling, dates, zones'],
      ['Q1-Q3 Strategy Note', 'Satyam', 'Dec 26', 'Sunpack calc framework'],
      ['Master Grids CSV', '\u2014', '\u2014', 'HH density (P90=9K)'],
      ['**Plan revisions (Slack)**', '**Satyam**', '**Mar 23**', '**v3 adjustments**'],
    ]
  ),
  p('Hierarchy: Mar 23 revisions > Response > Addendum > Dashboard > Operating Plan', { bold: true }),
  gap(),

  // 14. Key Changes
  h1('14. Key Changes: v2 \u2192 v3'),
  makeTable(
    ['Item', 'v2', 'v3 (Satyam)'],
    [
      ['Router stickers', '10,000 (P3)', '**Dropped**'],
      ['P1 materials', 'Sunpacks only', '**+ QR flyers (20%)**'],
      ['P2 coverage', '40%', '**25%**'],
      ['P3 coverage', '40%', '**20%**'],
      ['P3 flyer type', 'Door flyers', '**QR flyers**'],
      ['QR destination', 'Play Store', '**Confirmed**'],
      ['UTM', 'Not specified', '**Unique per zone type**'],
      ['Flyer CTA', 'Scan to get Wiom', '**Wiom lagwane ke liye scan karein**'],
      ['Measurement', 'None', '**3 metrics + dashboard + kill-switch**'],
      ['Phase 2', 'Open question', '**Starts on schedule**'],
      ['Total qty', '3,05,600', '**2,44,976**'],
      ['Total cost', '\u20B99,65,040', '**\u20B98,11,480**'],
    ]
  ),
  gap(),

  // 15. Conflicts Resolved
  h1('15. Conflicts Resolved'),
  makeTable(
    ['Item', 'Operating Plan', 'Response/Satyam (wins)'],
    [
      ['Offline start date', 'Mar 17', '**Mar 20\u201321**'],
      ['Zone selection', 'Fixed priority', '**Data-driven (top booking pin codes)**'],
      ['Delhi ceiling', '60%', '**80%**'],
      ['CTA label', 'Get Wiom', '**Learn More**'],
      ['Campaign structure', 'Geo-led', '**Creative-led**'],
      ['Warm audience', '2 signals', '**4 signals (OR logic)**'],
      ['Travel/Return launch', 'Mar 25', '**Mar 27**'],
      ['Router stickers', 'In scope (v2)', '**Dropped (v3)**'],
      ['Phase 2 timing', 'Dependent on Phase 1', '**Independent**'],
    ]
  ),
];

const doc = new Document({
  styles: {
    default: { document: { run: { font: 'Arial', size: 22 } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 32, bold: true, font: 'Arial' },
        paragraph: { spacing: { before: 360, after: 180 } } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 26, bold: true, font: 'Arial', color: '374151' },
        paragraph: { spacing: { before: 240, after: 120 } } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 23, bold: true, font: 'Arial', color: '4B5563' },
        paragraph: { spacing: { before: 180, after: 100 } } },
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    children
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync('offline_marketing_v3_final.docx', buf);
  console.log('Created: ' + buf.length + ' bytes');
});
