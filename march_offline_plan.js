const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, PageNumber, PageBreak
} = require("docx");

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };
const headerBorder = { style: BorderStyle.SINGLE, size: 1, color: "1F4E79" };
const headerBorders = { top: headerBorder, bottom: headerBorder, left: headerBorder, right: headerBorder };
const margins = { top: 80, bottom: 80, left: 120, right: 120 };

const CONTENT_WIDTH = 9360; // US Letter with 1" margins

function headerCell(text, width) {
  return new TableCell({
    borders: headerBorders,
    width: { size: width, type: WidthType.DXA },
    shading: { fill: "1F4E79", type: ShadingType.CLEAR },
    margins,
    verticalAlign: "center",
    children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text, bold: true, color: "FFFFFF", font: "Arial", size: 20 })] })],
  });
}

function cell(text, width, opts = {}) {
  const { bold, align, fill } = opts;
  return new TableCell({
    borders,
    width: { size: width, type: WidthType.DXA },
    shading: fill ? { fill, type: ShadingType.CLEAR } : undefined,
    margins,
    children: [new Paragraph({
      alignment: align || AlignmentType.LEFT,
      children: [new TextRun({ text: String(text), bold: bold || false, font: "Arial", size: 20 })],
    })],
  });
}

function rightCell(text, width, opts = {}) {
  return cell(text, width, { ...opts, align: AlignmentType.RIGHT });
}

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 22 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, font: "Arial", color: "1F4E79" },
        paragraph: { spacing: { before: 360, after: 200 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, font: "Arial", color: "2E75B6" },
        paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 1 } },
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
      },
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "1F4E79", space: 1 } },
          spacing: { after: 120 },
          children: [
            new TextRun({ text: "WIOM  |  Offline Marketing Plan  |  March 15\u201331, 2026", font: "Arial", size: 18, color: "666666" }),
          ],
        })],
      }),
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          border: { top: { style: BorderStyle.SINGLE, size: 4, color: "CCCCCC", space: 1 } },
          children: [
            new TextRun({ text: "Page ", font: "Arial", size: 16, color: "999999" }),
            new TextRun({ children: [PageNumber.CURRENT], font: "Arial", size: 16, color: "999999" }),
          ],
        })],
      }),
    },
    children: [
      // TITLE
      new Paragraph({
        alignment: AlignmentType.LEFT,
        spacing: { after: 80 },
        children: [new TextRun({ text: "Wiom Offline Marketing Plan", bold: true, font: "Arial", size: 40, color: "1F4E79" })],
      }),
      new Paragraph({
        spacing: { after: 300 },
        children: [new TextRun({ text: "March 15\u201331, 2026  |  Delhi Only  |  6 Zones (2 per type)", font: "Arial", size: 22, color: "666666" })],
      }),

      // SECTION 1 - Overall Campaign Objective
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("1. Overall Campaign Objective (March 15\u201331)")] }),
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: "The March 15\u201331 Growth Acceleration Sprint is Wiom\u2019s first performance push after the category reset (Jan 10\u201326). The core objective is to scale from 50 to 100 installs per day in Delhi by making the system rule \u2014 \u201CJitne din recharge, utne din Net\u201D \u2014 the central narrative across 6 activation films, supported by rule declarations, reassurance, and offline deployment.", size: 22 })],
      }),
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: "The campaign system has six layers working together: Activation Films (drive installs via life-situation stories), YouTube Meaning (TVF film for category authority), Rule Declarations (AI shorts reinforcing the system rule), Structural Contrast (maintenance of \u201Cghar ka kaam mobile se nahi hota\u201D), Memory Statics (phrase recall), and Reassurance (post-install confidence). Total digital budget ramps from \u20B91\u20131.2L/day in Week 1 to \u20B91.5\u20131.8L/day in Week 2.", size: 22 })],
      }),
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: "Delhi is the only activation market for this sprint given current partner capacity. Mumbai and Bharat continue receiving category-building spend (meaning, SC, memory) but no activation or offline deployment. The Delhi geo ceiling is 80% of activation + offline spend.", size: 22 })],
      }),

      // SECTION 2 - Offline Objective
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("2. Offline Campaign Objective")] }),
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: "Offline marketing serves a precision role that digital cannot: locality-level targeting. Digital targets at city level (Delhi); it cannot go neighbourhood-level. Offline fills that gap by placing Wiom\u2019s message in the exact neighbourhoods where partners can install and where digital bookings are already happening.", size: 22 })],
      }),
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: "The three specific objectives by zone type are: (1) Generate new awareness in blackout zones where Wiom infrastructure exists but people haven\u2019t seen digital ads; (2) Reinforce digital ads with physical presence in high digital engagement zones, creating the offline-digital double-tap that pushes users to install; (3) Support technician conversations in partner-dense zones where word-of-mouth is already happening.", size: 22 })],
      }),
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: "Offline is classified as Tier 1 (CAC-Responsive) alongside activation films. Its budget gets reallocated at each checkpoint based on cost-per-booking performance. High-density partner grids typically generate 50\u201360% of installs from 20% of areas \u2014 both digital geo-targeting and offline deployment prioritise these zones to prevent demand-supply mismatch.", size: 22 })],
      }),
      new Paragraph({
        spacing: { after: 120 },
        children: [new TextRun({ text: "Offline starts March 20\u201321, after 5 days of digital learning (March 15\u201319). Zone selection is based on top booking pin codes from digital data \u2014 data-driven, not predetermined.", size: 22 })],
      }),

      // SECTION 2
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("3. Zone Types & Materials")] }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "Each zone is classified by its relationship to digital exposure and partner presence. The zone type determines what materials are deployed:", size: 22 })],
      }),

      // Zone type table
      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [1800, 2200, 2800, 2560],
        rows: [
          new TableRow({ children: [
            headerCell("Zone Type", 1800), headerCell("Objective", 2200),
            headerCell("Materials", 2800), headerCell("CTA", 2560),
          ]}),
          new TableRow({ children: [
            cell("P1 \u2014 Blackout", 1800, { bold: true }),
            cell("Create awareness where digital can\u2019t reach", 2200),
            cell("Sunpacks, building posters", 2800),
            cell("No", 2560),
          ]}),
          new TableRow({ children: [
            cell("P2 \u2014 High Digital", 1800, { bold: true }),
            cell("Push digital-exposed users to install via QR", 2200),
            cell("QR flyers with Play Store link, small posters", 2800),
            cell("Yes \u2014 QR code", 2560),
          ]}),
          new TableRow({ children: [
            cell("P3 \u2014 Partner-Dense", 1800, { bold: true }),
            cell("Support technician conversations in neighbourhood", 2200),
            cell("General stickers, router stickers, door flyers", 2800),
            cell("No", 2560),
          ]}),
        ],
      }),

      new Paragraph({ spacing: { after: 200 }, children: [] }),

      // SECTION 3
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("4. Timeline")] }),
      new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "Mar 13\u201314: Face-to-face session to finalize zones, quantities, logistics. Phase A artwork (90:10 yellow) locked for print.", size: 22, bold: true })] }),
      new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "Mar 14: All offline assets updated with new rule \u2014 \u201CJitne din recharge, utne din Net\u201D replacing old rule.", size: 22 })] }),
      new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "Mar 15\u201319: No offline deployment. Digital learning phase \u2014 observe which pin codes generate bookings.", size: 22 })] }),
      new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "Mar 17\u201318: Phase B artwork (70:30 yellow:brand) sent to print.", size: 22 })] }),
      new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "Mar 20\u201321: Offline deployment begins. 2\u20133 zones selected from top booking pin codes. Budget \u20B910\u201312K/day.", size: 22, bold: true })] }),
      new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "Mar 22 (CP#2): Review data. Decide zone expansion from 2\u20133 to 5\u20136 zones.", size: 22 })] }),
      new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "Mar 23\u201324: Phase B materials deployed (70:30 brand color). Expand to 5\u20136 zones. Budget \u20B920\u201325K/day.", size: 22, bold: true })] }),
      new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: "Mar 31: Final checkpoint \u2014 full offline vs digital CAC comparison.", size: 22 })] }),

      // SECTION 4
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("5. Brand Color Evolution")] }),
      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [1500, 2800, 2200, 2860],
        rows: [
          new TableRow({ children: [
            headerCell("Phase", 1500), headerCell("Period", 2800),
            headerCell("Yellow : Brand", 2200), headerCell("Brand Appears In", 2860),
          ]}),
          new TableRow({ children: [
            cell("A", 1500, { bold: true }), cell("Now \u2192 Mar 20", 2800),
            cell("90 : 10", 2200), cell("Logo only", 2860),
          ]}),
          new TableRow({ children: [
            cell("B", 1500, { bold: true }), cell("Mar 20\u201331", 2800),
            cell("70 : 30", 2200), cell("Rule underline, QR frame, accents", 2860),
          ]}),
          new TableRow({ children: [
            cell("C", 1500, { bold: true }), cell("Post-March", 2800),
            cell("40 : 60", 2200), cell("Full brand ownership (not in March)", 2860),
          ]}),
        ],
      }),

      // PAGE BREAK
      new Paragraph({ children: [new PageBreak()] }),

      // SECTION 5 - TABLE 1 (2 zones each)
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("6. March Plan \u2014 Quantity & Cost by Zone Type")] }),
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("6a. Scenario A \u2014 2 zones per type (6 zones total)")] }),
      new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "15 sq km per zone. All costs include print + distribution.", size: 20, color: "666666" })] }),

      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [1500, 1100, 1100, 1060, 1100, 1100, 1200, 1200],
        rows: [
          new TableRow({ children: [
            headerCell("Zone Type", 1500),
            headerCell("Sunpacks", 1100),
            headerCell("Gen Stickers", 1100),
            headerCell("Router Stickers", 1060),
            headerCell("Flyers", 1100),
            headerCell("Total Qty", 1100),
            headerCell("Total Cost", 1200),
            headerCell("Dist Cost (F+S)", 1200),
          ]}),
          new TableRow({ children: [
            cell("P1 (Blackout) \u00D7 2", 1500, { bold: true }),
            rightCell("6,400", 1100),
            rightCell("\u2014", 1100),
            rightCell("\u2014", 1060),
            rightCell("\u2014", 1100),
            rightCell("6,400", 1100, { bold: true }),
            rightCell("\u20B92,11,200", 1200, { bold: true }),
            rightCell("\u2014", 1200),
          ]}),
          new TableRow({ children: [
            cell("P2 (High Digital) \u00D7 2", 1500, { bold: true }),
            rightCell("\u2014", 1100),
            rightCell("\u2014", 1100),
            rightCell("\u2014", 1060),
            rightCell("1,35,000", 1100),
            rightCell("1,35,000", 1100, { bold: true }),
            rightCell("\u20B93,37,500", 1200, { bold: true }),
            rightCell("\u20B92,70,000", 1200),
          ]}),
          new TableRow({ children: [
            cell("P3 (Partner-Dense) \u00D7 2", 1500, { bold: true }),
            rightCell("\u2014", 1100),
            rightCell("19,200", 1100),
            rightCell("10,000", 1060),
            rightCell("1,35,000", 1100),
            rightCell("1,64,200", 1100, { bold: true }),
            rightCell("\u20B94,16,340", 1200, { bold: true }),
            rightCell("\u20B93,28,400", 1200),
          ]}),
          new TableRow({ children: [
            cell("Total Qty", 1500, { bold: true, fill: "E8F0FE" }),
            rightCell("6,400", 1100, { bold: true, fill: "E8F0FE" }),
            rightCell("19,200", 1100, { bold: true, fill: "E8F0FE" }),
            rightCell("10,000", 1060, { bold: true, fill: "E8F0FE" }),
            rightCell("2,70,000", 1100, { bold: true, fill: "E8F0FE" }),
            rightCell("3,05,600", 1100, { bold: true, fill: "E8F0FE" }),
            rightCell("", 1200, { fill: "E8F0FE" }),
            rightCell("", 1200, { fill: "E8F0FE" }),
          ]}),
          new TableRow({ children: [
            cell("Total Cost", 1500, { bold: true, fill: "D6E4F0" }),
            rightCell("\u20B92,11,200", 1100, { bold: true, fill: "D6E4F0" }),
            rightCell("\u20B951,840", 1100, { bold: true, fill: "D6E4F0" }),
            rightCell("\u20B927,000", 1060, { bold: true, fill: "D6E4F0" }),
            rightCell("\u20B96,75,000", 1100, { bold: true, fill: "D6E4F0" }),
            rightCell("", 1100, { fill: "D6E4F0" }),
            rightCell("\u20B99,65,040", 1200, { bold: true, fill: "D6E4F0" }),
            rightCell("\u20B95,98,400", 1200, { bold: true, fill: "D6E4F0" }),
          ]}),
        ],
      }),

      new Paragraph({ spacing: { after: 200 }, children: [] }),

      // TABLE 1b (1 zone each)
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("6b. Scenario B \u2014 1 zone per type (3 zones total)")] }),
      new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "15 sq km per zone. All costs include print + distribution.", size: 20, color: "666666" })] }),

      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [1500, 1100, 1100, 1060, 1100, 1100, 1200, 1200],
        rows: [
          new TableRow({ children: [
            headerCell("Zone Type", 1500),
            headerCell("Sunpacks", 1100),
            headerCell("Gen Stickers", 1100),
            headerCell("Router Stickers", 1060),
            headerCell("Flyers", 1100),
            headerCell("Total Qty", 1100),
            headerCell("Total Cost", 1200),
            headerCell("Dist Cost (F+S)", 1200),
          ]}),
          new TableRow({ children: [
            cell("P1 (Blackout) \u00D7 1", 1500, { bold: true }),
            rightCell("3,200", 1100),
            rightCell("\u2014", 1100),
            rightCell("\u2014", 1060),
            rightCell("\u2014", 1100),
            rightCell("3,200", 1100, { bold: true }),
            rightCell("\u20B91,05,600", 1200, { bold: true }),
            rightCell("\u2014", 1200),
          ]}),
          new TableRow({ children: [
            cell("P2 (High Digital) \u00D7 1", 1500, { bold: true }),
            rightCell("\u2014", 1100),
            rightCell("\u2014", 1100),
            rightCell("\u2014", 1060),
            rightCell("67,500", 1100),
            rightCell("67,500", 1100, { bold: true }),
            rightCell("\u20B91,68,750", 1200, { bold: true }),
            rightCell("\u20B91,35,000", 1200),
          ]}),
          new TableRow({ children: [
            cell("P3 (Partner-Dense) \u00D7 1", 1500, { bold: true }),
            rightCell("\u2014", 1100),
            rightCell("9,600", 1100),
            rightCell("5,000", 1060),
            rightCell("67,500", 1100),
            rightCell("82,100", 1100, { bold: true }),
            rightCell("\u20B92,08,170", 1200, { bold: true }),
            rightCell("\u20B91,64,200", 1200),
          ]}),
          new TableRow({ children: [
            cell("Total Qty", 1500, { bold: true, fill: "E8F0FE" }),
            rightCell("3,200", 1100, { bold: true, fill: "E8F0FE" }),
            rightCell("9,600", 1100, { bold: true, fill: "E8F0FE" }),
            rightCell("5,000", 1060, { bold: true, fill: "E8F0FE" }),
            rightCell("1,35,000", 1100, { bold: true, fill: "E8F0FE" }),
            rightCell("1,52,800", 1100, { bold: true, fill: "E8F0FE" }),
            rightCell("", 1200, { fill: "E8F0FE" }),
            rightCell("", 1200, { fill: "E8F0FE" }),
          ]}),
          new TableRow({ children: [
            cell("Total Cost", 1500, { bold: true, fill: "D6E4F0" }),
            rightCell("\u20B91,05,600", 1100, { bold: true, fill: "D6E4F0" }),
            rightCell("\u20B925,920", 1100, { bold: true, fill: "D6E4F0" }),
            rightCell("\u20B913,500", 1060, { bold: true, fill: "D6E4F0" }),
            rightCell("\u20B93,37,500", 1100, { bold: true, fill: "D6E4F0" }),
            rightCell("", 1100, { fill: "D6E4F0" }),
            rightCell("\u20B94,82,520", 1200, { bold: true, fill: "D6E4F0" }),
            rightCell("\u20B92,99,200", 1200, { bold: true, fill: "D6E4F0" }),
          ]}),
        ],
      }),

      new Paragraph({ spacing: { after: 300 }, children: [] }),

      // SECTION 6 - TABLE 2
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("7. January vs March Comparison")] }),

      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [2200, 2400, 2400, 2360],
        rows: [
          new TableRow({ children: [
            headerCell("", 2200),
            headerCell("Jan (Plan)", 2400),
            headerCell("Jan (Actual)", 2400),
            headerCell("March (Plan)", 2360),
          ]}),
          new TableRow({ children: [
            cell("Zones", 2200, { bold: true }), rightCell("280", 2400), rightCell("280", 2400), rightCell("6", 2360),
          ]}),
          new TableRow({ children: [
            cell("Sunpacks", 2200, { bold: true }), rightCell("1,10,000", 2400), rightCell("35,000", 2400), rightCell("6,400", 2360),
          ]}),
          new TableRow({ children: [
            cell("Gen Stickers", 2200, { bold: true }), rightCell("3,30,000", 2400), rightCell("1,10,000", 2400), rightCell("19,200", 2360),
          ]}),
          new TableRow({ children: [
            cell("Router Stickers", 2200, { bold: true }), rightCell("\u2014", 2400), rightCell("\u2014", 2400), rightCell("10,000", 2360),
          ]}),
          new TableRow({ children: [
            cell("Flyers", 2200, { bold: true }), rightCell("\u2014", 2400), rightCell("\u2014", 2400), rightCell("2,70,000", 2360),
          ]}),
          // Total Qty
          new TableRow({ children: [
            cell("Total Qty", 2200, { bold: true, fill: "E8F0FE" }),
            rightCell("4,40,000", 2400, { bold: true, fill: "E8F0FE" }),
            rightCell("1,45,000", 2400, { bold: true, fill: "E8F0FE" }),
            rightCell("3,05,600", 2360, { bold: true, fill: "E8F0FE" }),
          ]}),
          // Cost breakdown
          new TableRow({ children: [
            cell("Sunpack Cost", 2200, { bold: true }), rightCell("\u20B929,70,000", 2400), rightCell("\u20B99,45,000", 2400), rightCell("\u20B92,11,200", 2360),
          ]}),
          new TableRow({ children: [
            cell("Sticker Cost (print only in Jan)", 2200, { bold: true }), rightCell("\u20B92,31,000", 2400), rightCell("\u20B977,000", 2400), rightCell("\u20B978,840", 2360),
          ]}),
          new TableRow({ children: [
            cell("Flyer Cost", 2200, { bold: true }), rightCell("\u2014", 2400), rightCell("\u2014", 2400), rightCell("\u20B96,75,000", 2360),
          ]}),
          // Total Cost
          new TableRow({ children: [
            cell("Total Cost", 2200, { bold: true, fill: "D6E4F0" }),
            rightCell("\u20B932,01,000", 2400, { bold: true, fill: "D6E4F0" }),
            rightCell("\u20B910,22,000", 2400, { bold: true, fill: "D6E4F0" }),
            rightCell("\u20B99,65,040", 2360, { bold: true, fill: "D6E4F0" }),
          ]}),
        ],
      }),

      new Paragraph({ spacing: { after: 300 }, children: [] }),

      // SECTION 7 - Assumptions
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("8. Key Assumptions")] }),

      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [3200, 2400, 3760],
        rows: [
          new TableRow({ children: [
            headerCell("Item", 3200), headerCell("Value", 2400), headerCell("Source", 3760),
          ]}),
          new TableRow({ children: [
            cell("Zone size", 3200), cell("15 sq km", 2400), cell("User-defined", 3760),
          ]}),
          new TableRow({ children: [
            cell("Sunpacks per zone", 3200), cell("3,200", 2400), cell("User-defined (flat)", 3760),
          ]}),
          new TableRow({ children: [
            cell("Sticker qty", 3200), cell("3\u00D7 sunpack qty", 2400), cell("Jan ratio", 3760),
          ]}),
          new TableRow({ children: [
            cell("Active routers per zone", 3200), cell("5,000", 2400), cell("User-defined", 3760),
          ]}),
          new TableRow({ children: [
            cell("Wiom TAM / sq km", 3200), cell("9,000 HH", 2400), cell("P90 from Master Grid (Delhi)", 3760),
          ]}),
          new TableRow({ children: [
            cell("Flyer coverage", 3200), cell("40% of households", 2400), cell("User-defined", 3760),
          ]}),
          new TableRow({ children: [
            cell("Buffer", 3200), cell("+25%", 2400), cell("Satyam\u2019s Q1 calculation", 3760),
          ]}),
          new TableRow({ children: [
            cell("Building type", 3200), cell("G+3, 1 HH per floor", 2400), cell("User-defined", 3760),
          ]}),
          new TableRow({ children: [
            cell("Sunpack cost (March)", 3200), cell("\u20B933/unit", 2400), cell("User-defined", 3760),
          ]}),
          new TableRow({ children: [
            cell("Sunpack cost (Jan)", 3200), cell("\u20B927/unit", 2400), cell("User-defined", 3760),
          ]}),
          new TableRow({ children: [
            cell("Sticker cost", 3200), cell("\u20B92.7/unit (0.7 print + 2 dist)", 2400), cell("User-defined", 3760),
          ]}),
          new TableRow({ children: [
            cell("Flyer cost", 3200), cell("\u20B92.5/unit (0.5 print + 2 dist)", 2400), cell("User-defined", 3760),
          ]}),
        ],
      }),
    ],
  }],
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("C:/Users/gunee/Downloads/Wiom_March_Offline_Plan.docx", buffer);
  console.log("Document created: C:/Users/gunee/Downloads/Wiom_March_Offline_Plan.docx");
});
