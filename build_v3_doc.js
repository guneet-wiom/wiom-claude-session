const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, BorderStyle, AlignmentType, ShadingType, TableLayoutType, convertInchesToTwip } = require('docx');

const BRAND = 'EC4899';
const HEADER_BG = '1F2937';
const WHITE = 'FFFFFF';
const BLACK = '111827';

function heading(text, level = HeadingLevel.HEADING_1) {
  return new Paragraph({ text, heading: level, spacing: { before: 300, after: 150 } });
}
function subheading(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_2, spacing: { before: 250, after: 120 } });
}
function h3(text) {
  return new Paragraph({ text, heading: HeadingLevel.HEADING_3, spacing: { before: 200, after: 100 } });
}
function para(text) {
  const runs = [];
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  for (const part of parts) {
    if (part.startsWith('**') && part.endsWith('**')) {
      runs.push(new TextRun({ text: part.slice(2, -2), bold: true, size: 22, font: 'Calibri' }));
    } else {
      runs.push(new TextRun({ text: part, size: 22, font: 'Calibri' }));
    }
  }
  return new Paragraph({ children: runs, spacing: { after: 80 } });
}
function bullet(text, level = 0) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  const runs = parts.map(p => {
    if (p.startsWith('**') && p.endsWith('**')) {
      return new TextRun({ text: p.slice(2,-2), bold: true, size: 22, font: 'Calibri' });
    }
    return new TextRun({ text: p, size: 22, font: 'Calibri' });
  });
  return new Paragraph({ children: runs, bullet: { level }, spacing: { after: 40 } });
}
function spacer() {
  return new Paragraph({ text: '', spacing: { after: 60 } });
}

function makeTable(headers, rows) {
  const colCount = headers.length;
  const pct = Math.floor(9900 / colCount); // percentage in 1/50ths (9900 = ~99%)
  const cellBorders = {
    top: { style: BorderStyle.SINGLE, size: 1, color: 'D1D5DB' },
    bottom: { style: BorderStyle.SINGLE, size: 1, color: 'D1D5DB' },
    left: { style: BorderStyle.SINGLE, size: 1, color: 'D1D5DB' },
    right: { style: BorderStyle.SINGLE, size: 1, color: 'D1D5DB' },
  };
  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map(h => new TableCell({
      children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, size: 20, font: 'Calibri', color: WHITE })], alignment: AlignmentType.LEFT, spacing: { before: 40, after: 40 } })],
      shading: { fill: HEADER_BG, type: ShadingType.CLEAR },
      borders: cellBorders,
      width: { size: pct, type: WidthType.PCT },
    }))
  });
  const dataRows = rows.map((row, ri) => {
    const isTotal = row.some(c => String(c).includes('Total') || String(c).includes('TOTAL'));
    const bgFill = isTotal ? 'FEF3C7' : (ri % 2 === 0 ? WHITE : 'F9FAFB');
    return new TableRow({
      children: row.map(cell => {
        const txt = String(cell);
        const isBold = txt.startsWith('**') || isTotal;
        const isStrike = txt.startsWith('~~');
        const clean = txt.replace(/\*\*/g, '').replace(/~~/g, '');
        return new TableCell({
          children: [new Paragraph({ children: [new TextRun({ text: clean, bold: isBold, strike: isStrike, size: 20, font: 'Calibri' })], spacing: { before: 30, after: 30 } })],
          shading: { fill: bgFill, type: ShadingType.CLEAR },
          borders: cellBorders,
          width: { size: pct, type: WidthType.PCT },
        });
      })
    });
  });
  const colWidthTwips = Math.floor(convertInchesToTwip(6.5) / colCount);
  return new Table({
    rows: [headerRow, ...dataRows],
    width: { size: 5000, type: WidthType.PCT },
    columnWidths: Array(colCount).fill(colWidthTwips),
  });
}

function calloutBox(text) {
  return new Paragraph({
    children: [new TextRun({ text, size: 22, font: 'Calibri', bold: true, color: 'DC2626' })],
    spacing: { before: 100, after: 100 },
    border: { left: { style: BorderStyle.SINGLE, size: 6, color: 'DC2626' } },
    indent: { left: convertInchesToTwip(0.2) },
    shading: { fill: 'FEF2F2', type: ShadingType.CLEAR },
  });
}

function codeBlock(text) {
  return new Paragraph({
    children: [new TextRun({ text, size: 20, font: 'Consolas' })],
    spacing: { before: 40, after: 40 },
    border: { left: { style: BorderStyle.SINGLE, size: 6, color: BRAND } },
    indent: { left: convertInchesToTwip(0.2) },
    shading: { fill: 'FDF2F8', type: ShadingType.CLEAR },
  });
}

// ========== BUILD ==========
const children = [
  new Paragraph({ children: [new TextRun({ text: 'Wiom Offline Marketing Plan v3', size: 36, bold: true, font: 'Calibri', color: BLACK })], spacing: { after: 40 } }),
  new Paragraph({ children: [new TextRun({ text: 'March 15\u201331, 2026 | Machine-Readable Reference Document', size: 24, font: 'Calibri', color: '6B7280' })], spacing: { after: 20 } }),
  new Paragraph({ children: [new TextRun({ text: 'Updated with Satyam\u2019s revisions (Mar 23)', size: 22, font: 'Calibri', color: BRAND, italics: true })], spacing: { after: 200 } }),

  heading('1. Campaign Context'),
  bullet('**Sprint**: March 15\u201331, 2026 (Growth Acceleration)'),
  bullet('**Market**: Delhi only (confirmed)'),
  bullet('**Delhi geo ceiling**: 80% of activation + offline spend'),
  bullet('**Objective**: Discover which life situation triggers Wiom installs. Teach \u201cJitne din recharge, utne din Net\u201d at scale.'),
  bullet('**Offline starts**: Mar 20\u201321 (supersedes Operating Plan Mar 17)'),
  bullet('**Offline waits for**: 5 days of digital data (Mar 15\u201319)'),
  bullet('**Classification**: Tier 1 (CAC-Responsive) \u2014 budget reallocated at each checkpoint'),
  spacer(),

  heading('2. Zone Structure'),
  bullet('**Grid size**: 1 sq km | **Zone size**: ~15 sq km'),
  bullet('**Total zones**: 25 | **Deployed in March**: 6 (2 per category)'),
  bullet('**Zone map**: https://www.google.com/maps/d/u/0/edit?mid=1NpdcUAJGwiinWhLRNCoPI1JUqNSVYA4'),
  spacer(),
  subheading('Zone Categories (updated Mar 23)'),
  makeTable(['Category', 'Label', 'Selection Criteria', 'Objective', 'Materials'], [
    ['P1', 'Blackout', 'Bottom 25% digital engagement', 'First-time awareness where infra exists but low digital ad exposure', 'Sunpacks + QR Flyers'],
    ['P2', 'High Digital', 'Top 25% digital engagement', 'Reinforce digital ads with physical presence', 'QR Flyers only'],
    ['P3', 'Partner-Dense', 'High partner density', 'Support technician conversations with physical proof', 'Gen Stickers + QR Flyers'],
  ]),
  spacer(),
  h3('v3 Changes from v2'),
  bullet('**P1**: Added QR flyers (20% coverage) \u2014 was sunpacks-only'),
  bullet('**P2**: Reduced flyer coverage 40% \u2192 25%'),
  bullet('**P3**: Removed router stickers. Reduced flyer coverage 40% \u2192 20%'),
  bullet('**All zones**: QR \u2192 Play Store. Unique UTM per zone type.'),
  spacer(),

  heading('3. Phasing'),
  makeTable(['Phase', 'Dates', 'Zones', 'Action'], [
    ['Digital learning', 'Mar 15\u201319', '0 offline', 'Observe which zones generate bookings'],
    ['**Offline Phase 1**', '**Mar 20\u201322**', '**3 (1\u00d7 P1, 1\u00d7 P2, 1\u00d7 P3)**', 'First deployment wave'],
    ['Checkpoint', 'Mar 22', '\u2014', 'Review Phase 1 data'],
    ['**Offline Phase 2**', '**Mar 23\u201325**', '**+3 = 6 total**', 'Starts on schedule regardless of Phase 1'],
    ['Final checkpoint', 'Mar 31', '6', 'Full offline vs digital CAC comparison'],
  ]),
  spacer(),
  h3('Brand Color: Phase B (Mar 20\u201331) = 70:30 Yellow:Brand'),
  spacer(),

  heading('4. Material Quantities'),
  subheading('Per Zone (15 sq km)'),
  makeTable(['Material', 'P1 (Blackout)', 'P2 (High Digital)', 'P3 (Partner-Dense)', 'Formula'], [
    ['Sunpacks', '3,200', '\u2014', '\u2014', 'Flat (pole density calc)'],
    ['Gen Stickers', '\u2014', '\u2014', '9,600', '3\u00d7 sunpack qty'],
    ['~~Router Stickers~~', '~~\u2014~~', '~~\u2014~~', '~~5,000~~', '**DROPPED (Mar 23)**'],
    ['QR Flyers', '33,750', '42,188', '33,750', '15 \u00d7 9,000 \u00d7 coverage% \u00d7 1.25'],
    ['**Total per zone**', '**36,950**', '**42,188**', '**43,350**', ''],
  ]),
  spacer(),
  h3('Flyer Coverage by Zone Type'),
  makeTable(['Zone Type', 'Coverage', 'Rationale'], [
    ['P1', '20%', 'New \u2014 zero prior touchpoint'],
    ['P2', '25%', 'Reduced \u2014 digital already heavy lifting'],
    ['P3', '20%', 'Reduced \u2014 partner conversations are primary'],
  ]),
  spacer(),
  subheading('Full Deployment \u2014 6 Zones'),
  makeTable(['Material', 'P1 \u00d7 2', 'P2 \u00d7 2', 'P3 \u00d7 2', 'Total'], [
    ['Sunpacks', '6,400', '\u2014', '\u2014', '6,400'],
    ['Gen Stickers', '\u2014', '\u2014', '19,200', '19,200'],
    ['QR Flyers', '67,500', '84,376', '67,500', '2,19,376'],
    ['**Total**', '**73,900**', '**84,376**', '**86,700**', '**2,44,976**'],
  ]),
  spacer(),

  heading('5. Unit Costs'),
  makeTable(['Material', 'Print', 'Distribution', 'Total', 'Source'], [
    ['Sunpacks (Mar)', '\u20B933', 'Included', '\u20B933', 'User-defined'],
    ['Sunpacks (Jan)', '\u20B927', 'Included', '\u20B927', 'User-defined'],
    ['Gen Stickers', '\u20B90.7', '\u20B92', '\u20B92.7', 'User-defined'],
    ['QR Flyers', '\u20B90.5', '\u20B92', '\u20B92.5', 'User-defined'],
  ]),
  spacer(),

  heading('6. Cost Tables'),
  subheading('Table 1 \u2014 Per Zone'),
  makeTable(['Zone Type', 'Sunpacks', 'Gen Stickers', 'Flyers (Print)', 'Flyers (Dist)', 'Total Cost'], [
    ['P1', '\u20B91,05,600', '\u2014', '\u20B916,875', '\u20B967,500', '\u20B91,89,975'],
    ['P2', '\u2014', '\u2014', '\u20B921,094', '\u20B984,376', '\u20B91,05,470'],
    ['P3', '\u2014', '\u20B925,920', '\u20B916,875', '\u20B967,500', '\u20B91,10,295'],
  ]),
  spacer(),
  subheading('Table 2 \u2014 Full Deployment (6 zones)'),
  makeTable(['Zone Type', 'Sunpacks', 'Gen Stickers', 'Flyers (Print)', 'Flyers (Dist)', 'Total Cost'], [
    ['P1 \u00d7 2', '\u20B92,11,200', '\u2014', '\u20B933,750', '\u20B91,35,000', '\u20B93,79,950'],
    ['P2 \u00d7 2', '\u2014', '\u2014', '\u20B942,188', '\u20B91,68,752', '\u20B92,10,940'],
    ['P3 \u00d7 2', '\u2014', '\u20B951,840', '\u20B933,750', '\u20B91,35,000', '\u20B92,20,590'],
    ['**Total**', '**\u20B92,11,200**', '**\u20B951,840**', '**\u20B91,09,688**', '**\u20B94,38,752**', '**\u20B98,11,480**'],
  ]),
  spacer(),
  subheading('Table 3 \u2014 Jan vs March Comparison'),
  makeTable(['', 'Jan (Plan)', 'Jan (Actual)', 'March v2', 'March v3'], [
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
  ]),
  spacer(),
  h3('v2 \u2192 v3 Savings: \u20B91,53,560'),
  bullet('Router stickers dropped: \u2212\u20B927,000'),
  bullet('Flyer qty reduced: \u2212\u20B91,26,560'),
  bullet('P1 flyers added: partially offsets'),
  spacer(),

  heading('7. Calculation Formulas'),
  h3('Sunpacks'),
  codeBlock('pole_density = 500\u2013800 usable poles/sq km'),
  codeBlock('saturation = 1:4 poles, buffer = +25%'),
  codeBlock('per_zone = 15 \u00d7 650 \u00f7 4 \u00d7 1.25 = ~3,050 \u2192 3,200 flat'),
  codeBlock('cost = 3,200 \u00d7 \u20B933 = \u20B91,05,600'),
  spacer(),
  h3('General Stickers'),
  codeBlock('ratio = 3\u00d7 sunpack (Jan: 1,10,000 / 35,000 \u2248 3.14\u00d7)'),
  codeBlock('per_zone = 9,600 | cost = \u20B925,920'),
  spacer(),
  h3('QR Flyers'),
  codeBlock('hh_per_sq_km = 9,000 (P90, Delhi Wiom TAM)'),
  codeBlock('P1: 1,35,000 \u00d7 20% \u00d7 1.25 = 33,750'),
  codeBlock('P2: 1,35,000 \u00d7 25% \u00d7 1.25 = 42,188'),
  codeBlock('P3: 1,35,000 \u00d7 20% \u00d7 1.25 = 33,750'),
  spacer(),

  heading('8. QR Code & UTM Setup'),
  bullet('**Destination**: Google Play Store (not website)'),
  bullet('**UTM**: Unique per zone type (P1/P2/P3)'),
  bullet('**Example**: ?utm_source=offline&utm_medium=flyer&utm_campaign=mar26&utm_content=p1_blackout'),
  spacer(),

  heading('9. Measurement Framework'),
  makeTable(['#', 'Metric', 'What It Measures', 'How to Track'], [
    ['1', 'QR scans per zone type', 'Which zone drives most interest', 'UTM-tagged Play Store URLs'],
    ['2', 'Booking lift', 'Does offline increase bookings', 'Deployed vs control zones'],
    ['3', 'Install lift', 'Does offline increase installs', 'Same zone pre vs post'],
  ]),
  spacer(),
  subheading('Dashboard Table'),
  makeTable(['Zone ID', 'Zone Type', 'Deploy Date', 'Pre-deploy bookings/day', 'Post-deploy bookings/day', 'Lift %'], [
    ['\u2014', '\u2014', '\u2014', '(5-day avg)', '(rolling from Day 2)', '\u2014'],
  ]),
  spacer(),
  subheading('Kill-Switch Rule'),
  calloutBox('IF offline CAC > 3\u00d7 digital CAC AFTER 5 days \u2192 PAUSE that zone. Do NOT wait for sprint end.'),
  spacer(),

  heading('10. Message Content'),
  h3('Sunpacks/Stickers (no CTA)'),
  codeBlock('Recharge-wala Ghar ka Net'),
  codeBlock('Jitne din recharge, utne din Net'),
  codeBlock('Wiom'),
  spacer(),
  h3('QR Flyers (has CTA)'),
  codeBlock('Recharge-wala Ghar ka Net'),
  codeBlock('Jitne din recharge, utne din Net'),
  codeBlock('Wiom lagwane ke liye scan karein'),
  codeBlock('[QR \u2192 Play Store]'),
  spacer(),

  heading('11. Assumptions'),
  makeTable(['Variable', 'Value', 'Source', 'Confidence'], [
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
  ]),
  spacer(),

  heading('12. Open Questions'),
  makeTable(['#', 'Question', 'Status'], [
    ['Q1', 'Router Stickers', '**RESOLVED \u2014 Dropped**'],
    ['Q2', 'Phase 2 Sequencing', '**RESOLVED \u2014 Starts on schedule**'],
    ['Q3', 'Vendor capacity for back-to-back phases', 'Open \u2014 Smit'],
    ['Q4', 'UTM naming convention', 'Open \u2014 Marketing'],
    ['Q5', 'QR code generation for Phase B artwork', 'Open \u2014 Design'],
  ]),
  spacer(),

  heading('13. Source Documents'),
  makeTable(['Doc', 'Author', 'Date', 'Role'], [
    ['Operating Plan', 'Satyam', 'Mar 11', 'Base plan'],
    ['Campaign Architecture Addendum', 'Satyam', 'Mar 12', 'Creative-led revision'],
    ['Response to Team Questions', 'Satyam', 'Mar 12', 'Delhi ceiling, dates, zones'],
    ['Q1-Q3 Strategy Note', 'Satyam', 'Dec 26', 'Sunpack calc framework'],
    ['Master Grids CSV', '\u2014', '\u2014', 'HH density (P90=9K)'],
    ['**Plan revisions (Slack)**', '**Satyam**', '**Mar 23**', '**v3 adjustments**'],
  ]),
  para('**Hierarchy**: Mar 23 revisions > Response > Addendum > Dashboard > Operating Plan'),
  spacer(),

  heading('14. Key Changes: v2 \u2192 v3'),
  makeTable(['Item', 'v2', 'v3 (Satyam)'], [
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
  ]),
];

const doc = new Document({
  styles: {
    default: {
      heading1: { run: { size: 32, bold: true, font: 'Calibri', color: BLACK } },
      heading2: { run: { size: 26, bold: true, font: 'Calibri', color: '374151' } },
      heading3: { run: { size: 23, bold: true, font: 'Calibri', color: '4B5563' } },
    }
  },
  sections: [{
    properties: {
      page: { margin: { top: convertInchesToTwip(0.8), bottom: convertInchesToTwip(0.8), left: convertInchesToTwip(0.9), right: convertInchesToTwip(0.9) } }
    },
    children
  }]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync('offline_marketing_v3_styled.docx', buf);
  console.log('Done: ' + buf.length + ' bytes');
});
