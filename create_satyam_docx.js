const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
        Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
        ShadingType, PageNumber, LevelFormat, PageBreak } = require('docx');
const fs = require('fs');

// Constants
const PAGE_WIDTH = 12240; // US Letter
const PAGE_HEIGHT = 15840;
const MARGIN = 1440; // 1 inch
const CONTENT_WIDTH = PAGE_WIDTH - 2 * MARGIN; // 9360

// Colors
const BLUE = "1F4E79";
const LIGHT_BLUE = "D6E4F0";
const DARK_GRAY = "333333";
const LIGHT_GRAY = "F2F2F2";
const MEDIUM_GRAY = "666666";
const GREEN = "548235";
const AMBER = "BF8F00";

// Borders
const thinBorder = { style: BorderStyle.SINGLE, size: 1, color: "BFBFBF" };
const borders = { top: thinBorder, bottom: thinBorder, left: thinBorder, right: thinBorder };
const noBorder = { style: BorderStyle.NONE, size: 0 };
const noBorders = { top: noBorder, bottom: noBorder, left: noBorder, right: noBorder };

// Helpers
function headerCell(text, width) {
  return new TableCell({
    borders,
    width: { size: width, type: WidthType.DXA },
    shading: { fill: BLUE, type: ShadingType.CLEAR },
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [new Paragraph({ alignment: AlignmentType.LEFT, children: [
      new TextRun({ text, bold: true, color: "FFFFFF", font: "Arial", size: 20 })
    ]})]
  });
}

function dataCell(text, width, opts = {}) {
  const shading = opts.shaded ? { fill: LIGHT_GRAY, type: ShadingType.CLEAR } : undefined;
  const runs = [];
  if (opts.bold) {
    runs.push(new TextRun({ text, bold: true, font: "Arial", size: 20, color: opts.color || DARK_GRAY }));
  } else {
    runs.push(new TextRun({ text, font: "Arial", size: 20, color: opts.color || DARK_GRAY }));
  }
  return new TableCell({
    borders,
    width: { size: width, type: WidthType.DXA },
    shading,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [new Paragraph({ alignment: opts.align || AlignmentType.LEFT, children: runs })]
  });
}

function para(text, opts = {}) {
  const runs = [];
  if (typeof text === 'string') {
    runs.push(new TextRun({ text, font: "Arial", size: 22, color: opts.color || DARK_GRAY, bold: opts.bold }));
  } else {
    // Array of {text, bold, color} objects
    text.forEach(t => {
      runs.push(new TextRun({ text: t.text, font: "Arial", size: 22, color: t.color || DARK_GRAY, bold: t.bold }));
    });
  }
  return new Paragraph({
    spacing: { after: opts.after !== undefined ? opts.after : 200, before: opts.before || 0, line: opts.line || 276 },
    children: runs,
    alignment: opts.align,
  });
}

function spacer(pts = 100) {
  return new Paragraph({ spacing: { after: pts } });
}

// Build document
const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, font: "Arial", color: BLUE },
        paragraph: { spacing: { before: 360, after: 200 }, outlineLevel: 0,
          border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: BLUE, space: 4 } }
        }
      },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, font: "Arial", color: BLUE },
        paragraph: { spacing: { before: 280, after: 160 }, outlineLevel: 1 }
      },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, font: "Arial", color: DARK_GRAY },
        paragraph: { spacing: { before: 200, after: 120 }, outlineLevel: 2 }
      },
    ]
  },
  numbering: {
    config: [
      { reference: "bullets", levels: [
        { level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }
      ]},
      { reference: "numbers", levels: [
        { level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }
      ]},
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: PAGE_WIDTH, height: PAGE_HEIGHT },
        margin: { top: 1440, right: 1440, bottom: 1080, left: 1440 }
      }
    },
    headers: {
      default: new Header({ children: [
        new Paragraph({
          alignment: AlignmentType.RIGHT,
          border: { bottom: { style: BorderStyle.SINGLE, size: 1, color: "BFBFBF", space: 4 } },
          children: [new TextRun({ text: "Confidential \u2014 For Internal Review", font: "Arial", size: 16, color: MEDIUM_GRAY, italics: true })]
        })
      ]})
    },
    footers: {
      default: new Footer({ children: [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          border: { top: { style: BorderStyle.SINGLE, size: 1, color: "BFBFBF", space: 4 } },
          children: [
            new TextRun({ text: "Wiom Offline Marketing \u2014 Page ", font: "Arial", size: 16, color: MEDIUM_GRAY }),
            new TextRun({ children: [PageNumber.CURRENT], font: "Arial", size: 16, color: MEDIUM_GRAY }),
          ]
        })
      ]})
    },
    children: [
      // ===== TITLE =====
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun({ text: "Offline Marketing", font: "Arial", size: 44, bold: true, color: BLUE })]
      }),
      new Paragraph({
        spacing: { after: 40 },
        children: [new TextRun({ text: "Delhi Learnings & Mumbai/UP Planning", font: "Arial", size: 36, color: BLUE })]
      }),
      new Paragraph({
        spacing: { after: 400 },
        border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: BLUE, space: 8 } },
        children: [new TextRun({ text: "March 27, 2026", font: "Arial", size: 22, color: MEDIUM_GRAY })]
      }),

      // ===== SECTION 1 =====
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("1. Delhi Offline Performance (Phase A, Mar 22\u201325)")] }),

      para("We deployed offline marketing materials across 3 zone types in Delhi, each with a matched control zone (no materials deployed). Each zone is approximately 15 sq km."),
      spacer(),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Zone Types")] }),

      para([
        { text: "P1 (Blackout)", bold: true },
        { text: " \u2014 Areas where Wiom infrastructure exists but digital ad exposure is low. Materials: sunpacks (pole-mounted signage) + QR flyers." }
      ]),
      para([
        { text: "P2 (High Digital)", bold: true },
        { text: " \u2014 Areas with high existing digital ad engagement. Materials: QR flyers only." }
      ]),
      para([
        { text: "P3 (Partner-Dense)", bold: true },
        { text: " \u2014 Areas with high technician/partner activity. Materials: general stickers + QR flyers." }
      ]),
      spacer(),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("G1 Check Performance")] }),
      para("G1 check = first location capture event, which assigns the user to a zone. This is our primary metric for measuring offline campaign impact."),
      spacer(100),

      // G1 Performance Table — with stat sig and absolute numbers
      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [1800, 1700, 1600, 1600, 1200, 1460],
        rows: [
          new TableRow({ children: [
            headerCell("Zone Type", 1800),
            headerCell("Materials", 1700),
            headerCell("G1 Lift (Test vs Control)", 1600),
            headerCell("Incremental G1 Checks", 1600),
            headerCell("QR Scans", 1200),
            headerCell("Stat. Significant?", 1460),
          ]}),
          new TableRow({ children: [
            dataCell("P3 (Partner-Dense)", 1800, { bold: true }),
            dataCell("Stickers + Flyers", 1700),
            dataCell("+72%", 1600),
            dataCell("512", 1600, { align: AlignmentType.CENTER }),
            dataCell("32", 1200, { align: AlignmentType.CENTER }),
            dataCell("Not yet (p=0.007, but insufficient data points)", 1460, { color: AMBER }),
          ]}),
          new TableRow({ children: [
            dataCell("P2 (High Digital)", 1800, { shaded: true }),
            dataCell("Flyers only", 1700, { shaded: true }),
            dataCell("+33%", 1600, { shaded: true }),
            dataCell("172", 1600, { shaded: true, align: AlignmentType.CENTER }),
            dataCell("201", 1200, { shaded: true, align: AlignmentType.CENTER }),
            dataCell("No (p=0.106)", 1460, { shaded: true, color: "C00000" }),
          ]}),
          new TableRow({ children: [
            dataCell("P1 (Blackout)", 1800),
            dataCell("Sunpacks + Flyers", 1700),
            dataCell("+30%", 1600),
            dataCell("63", 1600, { align: AlignmentType.CENTER }),
            dataCell("221", 1200, { align: AlignmentType.CENTER }),
            dataCell("No (p=0.116)", 1460, { color: "C00000" }),
          ]}),
        ]
      }),
      spacer(100),
      para([
        { text: "Note: ", bold: true },
        { text: "None of the above results have achieved statistical significance with the current 4 days of data. All lift figures are directional observations, not proven effects. More daily data points are needed before drawing conclusions." }
      ], { color: MEDIUM_GRAY }),
      spacer(200),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Daily G1 Check Trend (Absolute Numbers)")] }),

      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [1872, 1872, 1872, 1872, 1872],
        rows: [
          new TableRow({ children: [
            headerCell("", 1872), headerCell("Mar 22", 1872), headerCell("Mar 23", 1872), headerCell("Mar 24", 1872), headerCell("Mar 25", 1872),
          ]}),
          new TableRow({ children: [
            dataCell("Test zones (total)", 1872, { bold: true }),
            dataCell("587", 1872, { align: AlignmentType.CENTER }),
            dataCell("786", 1872, { align: AlignmentType.CENTER }),
            dataCell("680", 1872, { align: AlignmentType.CENTER }),
            dataCell("595", 1872, { align: AlignmentType.CENTER }),
          ]}),
          new TableRow({ children: [
            dataCell("Control zones (total)", 1872, { bold: true, shaded: true }),
            dataCell("391", 1872, { shaded: true, align: AlignmentType.CENTER }),
            dataCell("365", 1872, { shaded: true, align: AlignmentType.CENTER }),
            dataCell("392", 1872, { shaded: true, align: AlignmentType.CENTER }),
            dataCell("358", 1872, { shaded: true, align: AlignmentType.CENTER }),
          ]}),
          new TableRow({ children: [
            dataCell("G1 Lift (D vs C)", 1872, { bold: true }),
            dataCell("+30%", 1872, { align: AlignmentType.CENTER }),
            dataCell("+94%", 1872, { align: AlignmentType.CENTER }),
            dataCell("+56%", 1872, { align: AlignmentType.CENTER }),
            dataCell("+44%", 1872, { align: AlignmentType.CENTER }),
          ]}),
          new TableRow({ children: [
            dataCell("Stat. Significant?", 1872, { bold: true, shaded: true }),
            dataCell("Not yet", 1872, { shaded: true, align: AlignmentType.CENTER, color: MEDIUM_GRAY }),
            dataCell("Not yet", 1872, { shaded: true, align: AlignmentType.CENTER, color: MEDIUM_GRAY }),
            dataCell("Not yet", 1872, { shaded: true, align: AlignmentType.CENTER, color: MEDIUM_GRAY }),
            dataCell("Not yet", 1872, { shaded: true, align: AlignmentType.CENTER, color: MEDIUM_GRAY }),
          ]}),
        ]
      }),
      spacer(100),
      para("4 daily data points are insufficient to determine if this represents a real trend or normal variance. Not statistically significant.", { color: MEDIUM_GRAY }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Booking Performance")] }),
      para("Not yet reportable. Daily bookings per zone are 0\u20138, which means normal day-to-day randomness creates 50\u2013100% swings. Bookings are low-frequency events compared to G1 checks (50\u2013300/day/zone), so they need more daily data points to show a reliable pattern. No zone type has shown a statistically meaningful booking lift in 4 days."),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Phase B Update")] }),
      para("Phase B launched on March 27 with 3 additional test + control zone pairs (1 each of P1, P2, P3). This gives us 2 zones per type, doubling our data collection rate and accelerating the path to statistical confidence."),

      // ===== SECTION 2 =====
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("2. Directional Observations")] }),

      para([
        { text: "Important caveat: ", bold: true, color: "C00000" },
        { text: "None of the results below are statistically significant. These are directional patterns from 4 days of data that may or may not hold as more data accumulates. We are sharing them as early signals, not conclusions." }
      ]),
      spacer(100),

      para([{ text: "1. ", bold: true }, { text: "P3 (stickers) shows the largest G1 effect in the data so far \u2014 512 incremental G1 checks vs 172 for P2 and 63 for P1. (Not statistically significant.)" }]),
      para([{ text: "2. ", bold: true }, { text: "P3 had the lowest QR scans (32) vs P1 (221) and P2 (201), yet showed the highest G1 lift. If this holds with more data, it would suggest P3 works through a non-QR channel. (Not statistically significant \u2014 could be coincidence.)" }]),
      para([{ text: "3. ", bold: true }, { text: "P2 (flyers) shows moderate G1 lift in the data so far. (Not statistically significant.)" }]),
      para([{ text: "4. ", bold: true }, { text: "P1 (sunpacks) produced the fewest incremental G1 checks in the data so far despite being the most material-intensive deployment. (Not statistically significant.)" }]),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("What we need more data for")] }),

      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [2800, 3280, 3280],
        rows: [
          new TableRow({ children: [
            headerCell("Question", 2800),
            headerCell("Why We Cannot Answer Yet", 3280),
            headerCell("What We Need", 3280),
          ]}),
          new TableRow({ children: [
            dataCell("Which zone type reliably drives G1 checks?", 2800, { bold: true }),
            dataCell("4 daily data points per zone type is insufficient for statistical confidence. Results are directional but could be noise.", 3280),
            dataCell("Approx. 14\u201321 daily observations. With Phase B doubling our zones, we may reach confidence faster.", 3280),
          ]}),
          new TableRow({ children: [
            dataCell("Does G1 lift convert to bookings?", 2800, { bold: true, shaded: true }),
            dataCell("Bookings are rare events (0\u20138/day/zone). A single extra booking creates a 50%+ swing. Signal has not separated from noise.", 3280, { shaded: true }),
            dataCell("Approx. 21\u201328 daily observations for bookings to accumulate enough volume.", 3280, { shaded: true }),
          ]}),
          new TableRow({ children: [
            dataCell("Is the G1 effect sustained or novelty?", 2800, { bold: true }),
            dataCell("G1 lift declined from +94% to +44% over 3 days. Could be novelty fading or random variance.", 3280),
            dataCell("14+ daily observations to see if lift stabilizes.", 3280),
          ]}),
        ]
      }),
      spacer(200),

      // ===== SECTION 3 =====
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("3. Questions for Decision")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Q1. What is the objective for Mumbai/UP \u2014 run pilots for learning, or repeat what is successful in Delhi?")] }),
      para("This determines everything \u2014 zone mix, measurement design, and budget."),
      spacer(100),

      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [1800, 3780, 3780],
        rows: [
          new TableRow({ children: [
            headerCell("", 1800),
            headerCell("Run Pilots for Learning", 3780),
            headerCell("Repeat What Works in Delhi", 3780),
          ]}),
          new TableRow({ children: [
            dataCell("Assumption", 1800, { bold: true }),
            dataCell("Delhi results may not transfer to new markets. Need to test.", 3780),
            dataCell("Zone types showing results in Delhi will work elsewhere. Scale them.", 3780),
          ]}),
          new TableRow({ children: [
            dataCell("Zone mix", 1800, { bold: true, shaded: true }),
            dataCell("All zone types with matched controls", 3780, { shaded: true }),
            dataCell("Only zone types showing results in Delhi", 3780, { shaded: true }),
          ]}),
          new TableRow({ children: [
            dataCell("Measurement", 1800, { bold: true }),
            dataCell("Test vs control (can prove causation)", 3780),
            dataCell("Pre/post comparison (lighter measurement)", 3780),
          ]}),
          new TableRow({ children: [
            dataCell("Cost estimate", 1800, { bold: true, shaded: true }),
            dataCell("Rs 7.43 lakhs (targeted zones, 12 cities)", 3780, { shaded: true }),
            dataCell("Rs 21.88 lakhs (full coverage, 15 cities)", 3780, { shaded: true }),
          ]}),
        ]
      }),
      spacer(200),

      para("Both options can be deployed immediately or after Delhi reaches statistical significance (approx. Apr 10\u201315). Deploying now means running two experiments in parallel. Waiting means a 2\u20133 week delay but higher confidence in zone type selection."),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Q2. Should we wait for Delhi to reach statistical significance before launching Mumbai/UP?")] }),
      para("We are currently on Day 6 of Phase A (started Mar 22). Phase B started today (Mar 27), doubling our data collection rate."),
      spacer(100),
      para([{ text: "Estimated timeline to statistical confidence:", bold: true }]),
      para([{ text: "G1 lift by zone type: ", bold: true }, { text: "Apr 4\u20138 (with Phase B data contributing)" }]),
      para([{ text: "Booking lift by zone type: ", bold: true }, { text: "Apr 10\u201315" }]),
      spacer(100),
      para("If we wait for booking confidence before deploying Mumbai/UP, we delay by approximately 3 weeks. If we move now, we commit budget before Delhi results are proven \u2014 but we gain speed."),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Q3. For Mumbai/UP, should we plan for all 15 cities or prioritize?")] }),
      para("Top 4 cities (Mumbai, Agra, Lucknow, Prayagraj) represent 56% of serviceable grids and 62% of total cost. Several tail cities have very few serviceable grids (2\u20137) where operational overhead may exceed the value of deployment."),

      // ===== SECTION 4 =====
      new Paragraph({ children: [new PageBreak()] }),
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("4. Mumbai/UP Cost Estimates")] }),

      para("These are planning estimates for budget visibility, not recommendations. The final plan depends on the answers to the questions above."),
      para([
        { text: "Cities covered: ", bold: true },
        { text: "Mumbai + 14 UP cities (Agra, Lucknow, Bareilly, Muzaffarnagar, Prayagraj, Gorakhpur, Moradabad, Bijnor, Mathura, Firozabad, Aligarh, Meerut, Modinagar, Hapur)." }
      ]),
      para([
        { text: "Total serviceable grids: ", bold: true },
        { text: "385 grids across 15 cities (>20% splitter infrastructure coverage). Each grid = 1 sq km." }
      ]),
      para("Material quantities calculated using Delhi-validated formulas. Unit costs based on vendor quotes for each market."),
      spacer(),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Scenario A \u2014 Full City Coverage")] }),
      para("Deploy across all 385 serviceable grids in all 15 cities. No control zones. Measurement via pre/post comparison and QR tracking."),
      spacer(100),

      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [1800, 3000, 1560, 3000],
        rows: [
          new TableRow({ children: [
            headerCell("Wave", 1800), headerCell("Cities", 3000), headerCell("Grids", 1560), headerCell("Cost", 3000),
          ]}),
          new TableRow({ children: [
            dataCell("Wave 1", 1800, { bold: true }),
            dataCell("4 largest cities", 3000),
            dataCell("215", 1560, { align: AlignmentType.CENTER }),
            dataCell("Rs 13.60 lakhs", 3000),
          ]}),
          new TableRow({ children: [
            dataCell("Wave 2", 1800, { bold: true, shaded: true }),
            dataCell("5 mid-size cities", 3000, { shaded: true }),
            dataCell("115", 1560, { shaded: true, align: AlignmentType.CENTER }),
            dataCell("Rs 5.67 lakhs", 3000, { shaded: true }),
          ]}),
          new TableRow({ children: [
            dataCell("Wave 3", 1800, { bold: true }),
            dataCell("6 smaller cities", 3000),
            dataCell("55", 1560, { align: AlignmentType.CENTER }),
            dataCell("Rs 2.60 lakhs", 3000),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders, width: { size: 1800, type: WidthType.DXA }, shading: { fill: LIGHT_BLUE, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 },
              children: [new Paragraph({ children: [new TextRun({ text: "Total", bold: true, font: "Arial", size: 20, color: BLUE })] })] }),
            new TableCell({ borders, width: { size: 3000, type: WidthType.DXA }, shading: { fill: LIGHT_BLUE, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 },
              children: [new Paragraph({ children: [new TextRun({ text: "15 cities", bold: true, font: "Arial", size: 20, color: BLUE })] })] }),
            new TableCell({ borders, width: { size: 1560, type: WidthType.DXA }, shading: { fill: LIGHT_BLUE, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "385", bold: true, font: "Arial", size: 20, color: BLUE })] })] }),
            new TableCell({ borders, width: { size: 3000, type: WidthType.DXA }, shading: { fill: LIGHT_BLUE, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 },
              children: [new Paragraph({ children: [new TextRun({ text: "Rs 21.88 lakhs", bold: true, font: "Arial", size: 20, color: BLUE })] })] }),
          ]}),
        ]
      }),
      spacer(100),
      para([{ text: "Materials: ", bold: true }, { text: "17,492 sunpacks + 5,43,715 flyers + 49,797 stickers." }]),
      spacer(200),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Scenario B \u2014 Targeted Zones with Controls")] }),
      para("Deploy 3 zones per city (1 each of P1, P2, P3) with 3 matched control zones per city. 12 cities (3 smallest excluded \u2014 insufficient grids for test + control design). Can scale to Scenario A after validation."),
      spacer(100),

      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [1800, 3000, 1560, 3000],
        rows: [
          new TableRow({ children: [
            headerCell("Wave", 1800), headerCell("Cities", 3000), headerCell("Deployed Grids", 1560), headerCell("Cost", 3000),
          ]}),
          new TableRow({ children: [
            dataCell("Wave 1", 1800, { bold: true }),
            dataCell("4 largest cities", 3000),
            dataCell("66", 1560, { align: AlignmentType.CENTER }),
            dataCell("Rs 4.27 lakhs", 3000),
          ]}),
          new TableRow({ children: [
            dataCell("Wave 2", 1800, { bold: true, shaded: true }),
            dataCell("4 mid-size cities", 3000, { shaded: true }),
            dataCell("39", 1560, { shaded: true, align: AlignmentType.CENTER }),
            dataCell("Rs 1.93 lakhs", 3000, { shaded: true }),
          ]}),
          new TableRow({ children: [
            dataCell("Wave 3", 1800, { bold: true }),
            dataCell("4 smaller cities", 3000),
            dataCell("27", 1560, { align: AlignmentType.CENTER }),
            dataCell("Rs 1.23 lakhs", 3000),
          ]}),
          new TableRow({ children: [
            new TableCell({ borders, width: { size: 1800, type: WidthType.DXA }, shading: { fill: LIGHT_BLUE, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 },
              children: [new Paragraph({ children: [new TextRun({ text: "Total", bold: true, font: "Arial", size: 20, color: BLUE })] })] }),
            new TableCell({ borders, width: { size: 3000, type: WidthType.DXA }, shading: { fill: LIGHT_BLUE, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 },
              children: [new Paragraph({ children: [new TextRun({ text: "12 cities", bold: true, font: "Arial", size: 20, color: BLUE })] })] }),
            new TableCell({ borders, width: { size: 1560, type: WidthType.DXA }, shading: { fill: LIGHT_BLUE, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 },
              children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "132 (+132 ctrl)", bold: true, font: "Arial", size: 20, color: BLUE })] })] }),
            new TableCell({ borders, width: { size: 3000, type: WidthType.DXA }, shading: { fill: LIGHT_BLUE, type: ShadingType.CLEAR }, margins: { top: 80, bottom: 80, left: 120, right: 120 },
              children: [new Paragraph({ children: [new TextRun({ text: "Rs 7.43 lakhs", bold: true, font: "Arial", size: 20, color: BLUE })] })] }),
          ]}),
        ]
      }),
      spacer(100),
      para([{ text: "Materials: ", bold: true }, { text: "5,795 sunpacks + 1,86,895 flyers + 17,385 stickers." }]),
      spacer(200),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Cost Comparison")] }),
      spacer(100),

      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [2340, 2340, 2340, 2340],
        rows: [
          new TableRow({ children: [
            headerCell("", 2340), headerCell("Scenario A", 2340), headerCell("Scenario B", 2340), headerCell("Scenario B Wave 1", 2340),
          ]}),
          new TableRow({ children: [
            dataCell("Total cost", 2340, { bold: true }),
            dataCell("Rs 21.88 lakhs", 2340),
            dataCell("Rs 7.43 lakhs", 2340),
            dataCell("Rs 4.27 lakhs", 2340),
          ]}),
          new TableRow({ children: [
            dataCell("Grids deployed", 2340, { bold: true, shaded: true }),
            dataCell("385", 2340, { shaded: true }),
            dataCell("132", 2340, { shaded: true }),
            dataCell("66", 2340, { shaded: true }),
          ]}),
          new TableRow({ children: [
            dataCell("Can prove causation", 2340, { bold: true }),
            dataCell("No", 2340, { color: "C00000" }),
            dataCell("Yes", 2340, { color: GREEN }),
            dataCell("Yes", 2340, { color: GREEN }),
          ]}),
          new TableRow({ children: [
            dataCell("Can scale up later", 2340, { bold: true, shaded: true }),
            dataCell("\u2014", 2340, { shaded: true }),
            dataCell("Yes", 2340, { shaded: true, color: GREEN }),
            dataCell("Yes", 2340, { shaded: true, color: GREEN }),
          ]}),
        ]
      }),
    ]
  }]
});

const outPath = 'C:\\Users\\gunee\\Downloads\\satyam_offline_review.docx';
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(outPath, buffer);
  console.log('Written to:', outPath);
});
