const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, PageNumber, PageBreak, ExternalHyperlink, ImageRun
} = require("docx");

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };
const headerBorder = { style: BorderStyle.SINGLE, size: 1, color: "1F4E79" };
const headerBorders = { top: headerBorder, bottom: headerBorder, left: headerBorder, right: headerBorder };
const margins = { top: 80, bottom: 80, left: 120, right: 120 };
const CONTENT_WIDTH = 9360;

function headerCell(text, width) {
  return new TableCell({
    borders: headerBorders,
    width: { size: width, type: WidthType.DXA },
    shading: { fill: "1F4E79", type: ShadingType.CLEAR },
    margins,
    verticalAlign: "center",
    children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text, bold: true, color: "FFFFFF", font: "Arial", size: 18 })] })],
  });
}

function cell(text, width, opts = {}) {
  const { bold, align, fill, size } = opts;
  return new TableCell({
    borders,
    width: { size: width, type: WidthType.DXA },
    shading: fill ? { fill, type: ShadingType.CLEAR } : undefined,
    margins,
    children: [new Paragraph({
      alignment: align || AlignmentType.LEFT,
      children: [new TextRun({ text: String(text), bold: bold || false, font: "Arial", size: size || 18 })],
    })],
  });
}

function rightCell(text, width, opts = {}) {
  return cell(text, width, { ...opts, align: AlignmentType.RIGHT });
}

function para(text, opts = {}) {
  const { bold, size, color, after, before, bullet } = opts;
  return new Paragraph({
    spacing: { after: after || 120, before: before || 0 },
    children: [new TextRun({ text, bold: bold || false, font: "Arial", size: size || 22, color: color || "000000" })],
  });
}

const mapImage = fs.readFileSync("C:/Users/gunee/Downloads/claude code/map_zones_all.png");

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
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 23, bold: true, font: "Arial", color: "4472C4" },
        paragraph: { spacing: { before: 200, after: 100 }, outlineLevel: 2 } },
    ]
  },
  numbering: {
    config: [
      { reference: "bullets",
        levels: [{ level: 0, format: "bullet", text: "\u2022", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
      { reference: "numbers",
        levels: [{ level: 0, format: "decimal", text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } }] },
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
            new TextRun({ text: "WIOM  |  Offline Marketing Execution Plan  |  March 15\u201331, 2026", font: "Arial", size: 18, color: "666666" }),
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
        spacing: { after: 80 },
        children: [new TextRun({ text: "Wiom Offline Marketing Execution Plan", bold: true, font: "Arial", size: 40, color: "1F4E79" })],
      }),
      new Paragraph({
        spacing: { after: 60 },
        children: [new TextRun({ text: "March 15\u201331, 2026  |  Delhi Only", font: "Arial", size: 22, color: "666666" })],
      }),
      new Paragraph({
        spacing: { after: 300 },
        children: [new TextRun({ text: "For CEO Review & Approval", font: "Arial", size: 22, color: "999999", italics: true })],
      }),

      // === SECTION 1: OVERALL CAMPAIGN OBJECTIVE ===
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("1. Overall Campaign Objective")] }),
      para("The meaning phase is complete \u2014 \u201CRecharge-wala Ghar ka Net\u201D has landed as category vocabulary. What remains is the rule gap: users know the name but don\u2019t yet understand the operating logic \u201CJitne din recharge, utne din Net.\u201D"),
      para("The objective of this sprint is to discover which life situation triggers Wiom installs and teach the rule at scale. Install volume is the output of that discovery, not the objective."),

      // === SECTION 2: OFFLINE OBJECTIVE ===
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("2. Offline Campaign Objective")] }),
      para("Offline marketing converts geographic demand that digital has already identified. Digital cannot target at locality level \u2014 offline fills that precision gap by placing Wiom\u2019s message in the exact neighbourhoods where partners can install and where bookings are happening. This prevents demand-supply mismatch."),
      para("The objective varies by zone category:", { bold: true }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 },
        children: [new TextRun({ text: "P1 (Blackout): ", bold: true, size: 22 }), new TextRun({ text: "Generate first-time awareness where Wiom infrastructure exists but people have low digital ad exposure.", size: 22 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 },
        children: [new TextRun({ text: "P2 (High Digital): ", bold: true, size: 22 }), new TextRun({ text: "Reinforce digital ads with physical presence to push digitally-exposed users to install.", size: 22 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 120 },
        children: [new TextRun({ text: "P3 (Partner-Dense): ", bold: true, size: 22 }), new TextRun({ text: "Support technician conversations with physical proof to build neighbourhood credibility.", size: 22 })] }),

      // === SECTION 3: ZONE STRUCTURE ===
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("3. Zone Structure")] }),
      para("Delhi has been divided into grids of 1 sq km each. Grids with less than 20% Wiom TAM coverage have been removed. The remaining grids are combined into zones of approximately 15 sq km each. The map below shows all 25 zones:"),

      // Map image
      new Paragraph({
        spacing: { after: 100 },
        alignment: AlignmentType.CENTER,
        children: [new ImageRun({
          type: "png",
          data: mapImage,
          transformation: { width: 580, height: 420 },
          altText: { title: "25 Zones Map", description: "Delhi zones map showing Top 25%, Mid 50%, and Bottom 25% zones", name: "zones-map" },
        })],
      }),

      // Map link
      new Paragraph({
        spacing: { after: 200 },
        alignment: AlignmentType.CENTER,
        children: [
          new ExternalHyperlink({
            children: [new TextRun({ text: "View interactive map on Google Maps", style: "Hyperlink", font: "Arial", size: 20 })],
            link: "https://www.google.com/maps/d/u/0/edit?mid=1NpdcUAJGwiinWhLRNCoPI1JUqNSVYA4&ll=28.562332725477184%2C77.2442&z=10",
          }),
        ],
      }),

      // === SECTION 4: ZONE CATEGORISATION ===
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("4. Zone Categorisation")] }),
      para("Zones will be categorised based on digital engagement data collected during March 15\u201320 (5 days of digital learning). On March 21, zones are classified into three tiers:"),

      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [2000, 2200, 2800, 2360],
        rows: [
          new TableRow({ children: [
            headerCell("Category", 2000), headerCell("Selection", 2200),
            headerCell("Objective", 2800), headerCell("Zones", 2360),
          ]}),
          new TableRow({ children: [
            cell("P1 \u2014 Blackout", 2000, { bold: true }),
            cell("Bottom 25% digital engagement", 2200),
            cell("Create awareness where digital can\u2019t reach. Infra exists, low ad exposure.", 2800),
            cell("2 zones", 2360),
          ]}),
          new TableRow({ children: [
            cell("P2 \u2014 High Digital", 2000, { bold: true }),
            cell("Top 25% digital engagement", 2200),
            cell("Reinforce digital ads with physical presence. Push users to install via QR.", 2800),
            cell("2 zones", 2360),
          ]}),
          new TableRow({ children: [
            cell("P3 \u2014 Partner-Dense", 2000, { bold: true }),
            cell("High partner density (any percentile)", 2200),
            cell("Support technician conversations in neighbourhood with physical proof.", 2800),
            cell("2 zones", 2360),
          ]}),
        ],
      }),

      new Paragraph({ spacing: { after: 200 }, children: [] }),

      // Materials per zone type
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Materials by Zone Type")] }),
      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [2000, 3500, 1800, 2060],
        rows: [
          new TableRow({ children: [
            headerCell("Zone Type", 2000), headerCell("Materials", 3500),
            headerCell("CTA", 1800), headerCell("Message", 2060),
          ]}),
          new TableRow({ children: [
            cell("P1 (Blackout)", 2000, { bold: true }),
            cell("Sunpacks, building posters", 3500),
            cell("No", 1800),
            cell("Memory only", 2060),
          ]}),
          new TableRow({ children: [
            cell("P2 (High Digital)", 2000, { bold: true }),
            cell("QR flyers (QR \u2192 Play Store)", 3500),
            cell("Yes \u2014 QR code", 1800),
            cell("Action", 2060),
          ]}),
          new TableRow({ children: [
            cell("P3 (Partner-Dense)", 2000, { bold: true }),
            cell("General stickers, router stickers, door flyers", 3500),
            cell("No", 1800),
            cell("Memory", 2060),
          ]}),
        ],
      }),

      new Paragraph({ spacing: { after: 200 }, children: [] }),

      // === SECTION 5: TIMELINE ===
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("5. Timeline")] }),
      para("Mar 14: Phase A artwork (90:10 yellow) locked for print. All assets updated with new rule.", { bold: true }),
      para("Mar 15\u201319: No offline deployment. Digital learning phase \u2014 observe which zones generate bookings."),
      para("Mar 17\u201318: Phase B artwork (70:30 yellow:brand) sent to print."),
      para("Offline Phase 1 (Mar 20\u201322): Deploy 3 zones \u2014 1 each from P1, P2, and P3. Brand color Phase B begins (70:30).", { bold: true }),
      para("Mar 22 (CP#2): Review data."),
      para("Offline Phase 2 (Mar 23\u201325): Add remaining 3 zones \u2014 1 each from P1, P2, and P3. Phase B materials deployed. 6 zones total.", { bold: true }),
      para("Mar 31: Final checkpoint \u2014 full offline vs digital CAC comparison."),

      // PAGE BREAK
      new Paragraph({ children: [new PageBreak()] }),

      // === SECTION 6: COSTS ===
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("6. Deployment Plan & Costs")] }),

      // TABLE 1 - Per zone
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Table 1 \u2014 Quantity & Cost Per Zone (1 zone, 15 sq km)")] }),

      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [1600, 1100, 1100, 1060, 1100, 1100, 1100, 1200],
        rows: [
          new TableRow({ children: [
            headerCell("Zone Type", 1600),
            headerCell("Sunpacks", 1100),
            headerCell("Gen Stickers", 1100),
            headerCell("Router Stickers", 1060),
            headerCell("Flyers", 1100),
            headerCell("Total Qty", 1100),
            headerCell("Total Cost", 1100),
            headerCell("Dist Cost", 1200),
          ]}),
          // P1
          new TableRow({ children: [
            cell("P1 (Blackout)", 1600, { bold: true }),
            rightCell("3,200", 1100),
            rightCell("\u2014", 1100),
            rightCell("\u2014", 1060),
            rightCell("\u2014", 1100),
            rightCell("3,200", 1100, { bold: true }),
            rightCell("\u20B91,05,600", 1100, { bold: true }),
            rightCell("\u2014", 1200),
          ]}),
          // P2
          new TableRow({ children: [
            cell("P2 (High Digital)", 1600, { bold: true }),
            rightCell("\u2014", 1100),
            rightCell("\u2014", 1100),
            rightCell("\u2014", 1060),
            rightCell("67,500", 1100),
            rightCell("67,500", 1100, { bold: true }),
            rightCell("\u20B91,68,750", 1100, { bold: true }),
            rightCell("\u20B91,35,000", 1200),
          ]}),
          // P3
          new TableRow({ children: [
            cell("P3 (Partner-Dense)", 1600, { bold: true }),
            rightCell("\u2014", 1100),
            rightCell("9,600", 1100),
            rightCell("5,000", 1060),
            rightCell("67,500", 1100),
            rightCell("82,100", 1100, { bold: true }),
            rightCell("\u20B92,08,170", 1100, { bold: true }),
            rightCell("\u20B91,64,200", 1200),
          ]}),
        ],
      }),

      new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "Unit costs: Sunpack \u20B933 | Sticker \u20B92.7 (0.7 print + 2 dist) | Flyer \u20B92.5 (0.5 print + 2 dist)", font: "Arial", size: 18, color: "666666" })] }),
      new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: "Dist Cost = distribution cost of flyers + stickers only (sunpack cost includes deployment)", font: "Arial", size: 18, color: "666666" })] }),

      // TABLE 2 - 2 zones each
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Table 2 \u2014 Total Deployment (2 zones per category, 6 zones)")] }),

      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [1600, 1100, 1100, 1060, 1100, 1100, 1100, 1200],
        rows: [
          new TableRow({ children: [
            headerCell("Zone Type", 1600),
            headerCell("Sunpacks", 1100),
            headerCell("Gen Stickers", 1100),
            headerCell("Router Stickers", 1060),
            headerCell("Flyers", 1100),
            headerCell("Total Qty", 1100),
            headerCell("Total Cost", 1100),
            headerCell("Dist Cost", 1200),
          ]}),
          // P1 x2
          new TableRow({ children: [
            cell("P1 (Blackout) \u00D7 2", 1600, { bold: true }),
            rightCell("6,400", 1100),
            rightCell("\u2014", 1100),
            rightCell("\u2014", 1060),
            rightCell("\u2014", 1100),
            rightCell("6,400", 1100, { bold: true }),
            rightCell("\u20B92,11,200", 1100, { bold: true }),
            rightCell("\u2014", 1200),
          ]}),
          // P2 x2
          new TableRow({ children: [
            cell("P2 (High Digital) \u00D7 2", 1600, { bold: true }),
            rightCell("\u2014", 1100),
            rightCell("\u2014", 1100),
            rightCell("\u2014", 1060),
            rightCell("1,35,000", 1100),
            rightCell("1,35,000", 1100, { bold: true }),
            rightCell("\u20B93,37,500", 1100, { bold: true }),
            rightCell("\u20B92,70,000", 1200),
          ]}),
          // P3 x2
          new TableRow({ children: [
            cell("P3 (Partner-Dense) \u00D7 2", 1600, { bold: true }),
            rightCell("\u2014", 1100),
            rightCell("19,200", 1100),
            rightCell("10,000", 1060),
            rightCell("1,35,000", 1100),
            rightCell("1,64,200", 1100, { bold: true }),
            rightCell("\u20B94,16,340", 1100, { bold: true }),
            rightCell("\u20B93,28,400", 1200),
          ]}),
          // Total Qty
          new TableRow({ children: [
            cell("Total Qty", 1600, { bold: true, fill: "E8F0FE" }),
            rightCell("6,400", 1100, { bold: true, fill: "E8F0FE" }),
            rightCell("19,200", 1100, { bold: true, fill: "E8F0FE" }),
            rightCell("10,000", 1060, { bold: true, fill: "E8F0FE" }),
            rightCell("2,70,000", 1100, { bold: true, fill: "E8F0FE" }),
            rightCell("3,05,600", 1100, { bold: true, fill: "E8F0FE" }),
            rightCell("", 1100, { fill: "E8F0FE" }),
            rightCell("", 1200, { fill: "E8F0FE" }),
          ]}),
          // Total Cost
          new TableRow({ children: [
            cell("Total Cost", 1600, { bold: true, fill: "D6E4F0" }),
            rightCell("\u20B92,11,200", 1100, { bold: true, fill: "D6E4F0" }),
            rightCell("\u20B951,840", 1100, { bold: true, fill: "D6E4F0" }),
            rightCell("\u20B927,000", 1060, { bold: true, fill: "D6E4F0" }),
            rightCell("\u20B96,75,000", 1100, { bold: true, fill: "D6E4F0" }),
            rightCell("", 1100, { fill: "D6E4F0" }),
            rightCell("\u20B99,65,040", 1100, { bold: true, fill: "D6E4F0" }),
            rightCell("\u20B95,98,400", 1200, { bold: true, fill: "D6E4F0" }),
          ]}),
        ],
      }),

      new Paragraph({ spacing: { after: 300 }, children: [] }),

      // TABLE 3 - Jan vs March
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Table 3 \u2014 January vs March Comparison")] }),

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

      new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: "Note: Sunpack per-unit cost was \u20B927 in January vs \u20B933 in March (vendor rate increase). Sticker cost in Jan was print-only (\u20B90.7/unit, no distribution cost). March sticker cost includes distribution (\u20B92.7/unit).", font: "Arial", size: 18, color: "666666" })] }),

      new Paragraph({ spacing: { after: 300 }, children: [] }),

      // === SECTION 7: OPEN QUESTIONS ===
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("7. Open Questions")] }),

      para("Router Stickers \u2014 Deployment Clarity Needed", { bold: true, size: 24 }),
      para("The Operating Plan (Section 8.1) lists router stickers as a material for P3 (partner-dense) zones. The message is memory-only: \u201CRecharge-wala Ghar ka Net / Jitne din recharge, utne din Net / Wiom.\u201D No CTA."),
      para("What the documents define:"),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 },
        children: [new TextRun({ text: "Router stickers are assigned to P3 zones only", size: 22 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 },
        children: [new TextRun({ text: "1 sticker per active Wiom router (placed on the device itself)", size: 22 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 },
        children: [new TextRun({ text: "Purpose: customer sees the brand daily on their own device \u2014 constant reminder", size: 22 })] }),
      para("What the documents do NOT define:"),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 },
        children: [new TextRun({ text: "Quantity per zone \u2014 depends on active installations (assumed 5,000/zone in this plan, needs ops data)", size: 22 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 },
        children: [new TextRun({ text: "When to deploy \u2014 at installation time by technician? Or retroactively on existing routers?", size: 22 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 },
        children: [new TextRun({ text: "Who deploys \u2014 technician during installation, or separate offline deployment team?", size: 22 })] }),
      new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 80 },
        children: [new TextRun({ text: "Sticker design \u2014 does it follow the same brand color phase (90:10 \u2192 70:30) or a separate design?", size: 22 })] }),

      para("Offline Phase 2 Sequencing", { bold: true, size: 24 }),
      para("The 20\u201322 March window (Offline Phase 1) is sufficient for deploying sunpacks, but flyer and sticker distribution may require more days depending on the final quantities and vendor capacity. If Phase 1 distribution is not complete by March 22, should Offline Phase 2 (Mar 23\u201325) begin on schedule regardless, or should it wait until Phase 1 deployment is fully complete? Vendor capacity for printing and distributing flyers and stickers could become a bottleneck for Phase 2 if both phases overlap."),

      // PAGE BREAK
      new Paragraph({ children: [new PageBreak()] }),

      // === APPENDIX ===
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("Appendix: Calculation Methodology")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("A1. Sunpacks / Pole Posters")] }),
      para("Based on Satyam\u2019s Q1\u2013Q3 Strategy Note (Dec 26, 2025) calculation framework:"),
      para("Pole density in dense unplanned Delhi lanes: 500\u2013800 usable poles per sq km."),
      para("Saturation rule: 1 poster per 4 usable poles."),
      para("Buffer: +25% for removals, overposting, and tears."),
      para("For a 15 sq km zone: 15 \u00D7 650 avg poles/sq km \u00F7 4 \u00D7 1.25 = ~3,050. Rounded to 3,200 per zone (flat)."),
      para("Cost: \u20B933 per unit (includes print + deployment)."),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("A2. General Stickers")] }),
      para("January actual deployment used a 3\u00D7 ratio: 1,10,000 stickers vs 35,000 sunpacks."),
      para("Applied same ratio: 3,200 sunpacks \u00D7 3 = 9,600 general stickers per zone."),
      para("Cost: \u20B92.7 per unit (\u20B90.7 print + \u20B92 distribution)."),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("A3. Router Stickers")] }),
      para("1 sticker per active Wiom router. Assumed 5,000 active routers per P3 zone."),
      para("Cost: \u20B92.7 per unit (\u20B90.7 print + \u20B92 distribution)."),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("A4. QR Flyers / Door Flyers")] }),
      para("Wiom TAM density: 9,000 households per sq km (P90 from Master Grid data, Delhi only)."),
      para("Per zone: 15 sq km \u00D7 9,000 HH/sq km = 1,35,000 total households."),
      para("Coverage: 40% of households targeted."),
      para("Buffer: +25%."),
      para("Per zone: 1,35,000 \u00D7 40% \u00D7 1.25 = 67,500 flyers."),
      para("Cost: \u20B92.5 per unit (\u20B90.5 print + \u20B92 distribution)."),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("A5. Assumptions Summary")] }),

      new Table({
        width: { size: CONTENT_WIDTH, type: WidthType.DXA },
        columnWidths: [3200, 2400, 3760],
        rows: [
          new TableRow({ children: [
            headerCell("Item", 3200), headerCell("Value", 2400), headerCell("Source", 3760),
          ]}),
          new TableRow({ children: [
            cell("Zone size", 3200), cell("15 sq km", 2400), cell("Grid clustering from 1 sq km grids", 3760),
          ]}),
          new TableRow({ children: [
            cell("Sunpacks per zone", 3200), cell("3,200", 2400), cell("Satyam\u2019s pole density calc, rounded", 3760),
          ]}),
          new TableRow({ children: [
            cell("General sticker qty", 3200), cell("3\u00D7 sunpack qty", 2400), cell("January plan ratio", 3760),
          ]}),
          new TableRow({ children: [
            cell("Active routers per zone", 3200), cell("5,000", 2400), cell("Assumption \u2014 needs ops data", 3760),
          ]}),
          new TableRow({ children: [
            cell("Wiom TAM / sq km", 3200), cell("9,000 HH", 2400), cell("P90 from Master Grid (Delhi)", 3760),
          ]}),
          new TableRow({ children: [
            cell("Flyer coverage", 3200), cell("40% of households", 2400), cell("Defined for this plan", 3760),
          ]}),
          new TableRow({ children: [
            cell("Buffer (all materials)", 3200), cell("+25%", 2400), cell("Satyam\u2019s Q1 calculation", 3760),
          ]}),
          new TableRow({ children: [
            cell("Building type", 3200), cell("G+3, 1 HH per floor", 2400), cell("Target audience profile", 3760),
          ]}),
          new TableRow({ children: [
            cell("Sunpack cost", 3200), cell("\u20B933/unit", 2400), cell("Current vendor rate", 3760),
          ]}),
          new TableRow({ children: [
            cell("Sticker cost", 3200), cell("\u20B92.7/unit (0.7 print + 2 dist)", 2400), cell("Current vendor rate", 3760),
          ]}),
          new TableRow({ children: [
            cell("Flyer cost", 3200), cell("\u20B92.5/unit (0.5 print + 2 dist)", 2400), cell("Current vendor rate", 3760),
          ]}),
          new TableRow({ children: [
            cell("Sunpack cost (Jan)", 3200), cell("\u20B927/unit", 2400), cell("January vendor rate", 3760),
          ]}),
          new TableRow({ children: [
            cell("Sticker cost (Jan)", 3200), cell("\u20B90.7/unit (print only, no dist)", 2400), cell("January \u2014 no distribution cost", 3760),
          ]}),
        ],
      }),
    ],
  }],
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("C:/Users/gunee/Downloads/Wiom_March_Offline_Plan_v2.docx", buffer);
  fs.copyFileSync("C:/Users/gunee/Downloads/Wiom_March_Offline_Plan_v2.docx", "C:/Users/gunee/Downloads/claude code/Wiom_March_Offline_Plan_v2.docx");
  console.log("Document created: C:/Users/gunee/Downloads/Wiom_March_Offline_Plan_v2.docx");
});
