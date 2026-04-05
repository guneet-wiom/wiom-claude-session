const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, HeadingLevel, BorderStyle, WidthType, ShadingType,
  LevelFormat, PageBreak
} = require("docx");

const border = { style: BorderStyle.SINGLE, size: 1, color: "999999" };
const borders = { top: border, bottom: border, left: border, right: border };
const cellMargins = { top: 40, bottom: 40, left: 80, right: 80 };
const sz = 20; // 10pt

function makeTable(headers, rows, colWidths) {
  const tw = colWidths.reduce((a, b) => a + b, 0);
  return new Table({
    width: { size: tw, type: WidthType.DXA },
    columnWidths: colWidths,
    rows: [
      new TableRow({
        tableHeader: true,
        children: headers.map((h, i) => new TableCell({
          borders, width: { size: colWidths[i], type: WidthType.DXA },
          shading: { fill: "E0E0E0", type: ShadingType.CLEAR },
          margins: cellMargins,
          children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, font: "Consolas", size: sz })] })]
        }))
      }),
      ...rows.map(row => new TableRow({
        children: row.map((val, i) => new TableCell({
          borders, width: { size: colWidths[i], type: WidthType.DXA },
          margins: cellMargins,
          children: [new Paragraph({ children: [new TextRun({ text: String(val), font: "Consolas", size: sz })] })]
        }))
      }))
    ]
  });
}

function h1(text) { return new Paragraph({ heading: HeadingLevel.HEADING_1, spacing: { before: 300, after: 120 }, children: [new TextRun({ text, font: "Arial", bold: true })] }); }
function h2(text) { return new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 240, after: 100 }, children: [new TextRun({ text, font: "Arial", bold: true })] }); }
function h3(text) { return new Paragraph({ heading: HeadingLevel.HEADING_3, spacing: { before: 180, after: 80 }, children: [new TextRun({ text, font: "Arial", bold: true })] }); }
function p(text) { return new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text, font: "Arial", size: 21 })] }); }
function kv(key, val) { return new Paragraph({ spacing: { after: 80 }, children: [new TextRun({ text: key + ": ", bold: true, font: "Arial", size: 21 }), new TextRun({ text: val, font: "Arial", size: 21 })] }); }
function bullet(text) { return new Paragraph({ numbering: { reference: "bullets", level: 0 }, spacing: { after: 60 }, children: [new TextRun({ text, font: "Arial", size: 21 })] }); }
function spacer() { return new Paragraph({ spacing: { after: 40 }, children: [] }); }

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 21 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 28, bold: true, font: "Arial" }, paragraph: { spacing: { before: 300, after: 120 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 24, bold: true, font: "Arial" }, paragraph: { spacing: { before: 240, after: 100 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true, run: { size: 22, bold: true, font: "Arial" }, paragraph: { spacing: { before: 180, after: 80 }, outlineLevel: 2 } },
    ]
  },
  numbering: { config: [{ reference: "bullets", levels: [{ level: 0, format: LevelFormat.BULLET, text: "-", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 360 } } } }] }] },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    children: [

      // === CONTEXT FOR AGENT ===
      h1("CONTEXT FOR AI AGENT"),
      p("This document contains two offline marketing campaign plans for Mumbai and UP markets. It is structured for machine parsing. All costs are in Indian Rupees (Rs). 1 Lakh (L) = 100,000. The reader (an AI agent) is expected to advise a CEO on which timeline option and cost option to approve."),
      spacer(),
      kv("Document date", "April 3, 2026"),
      kv("Markets", "Mumbai (Maharashtra) + 21 UP towns"),
      kv("Total CSPs (Channel Sales Partners)", "321 across 22 towns"),
      kv("Key event", "Revamped Partner App launches April 10, 2026"),
      kv("Campaign 1 status", "Wave 1 approved at Rs 4.27L. Waves 2/3 gated."),
      kv("Campaign 2 status", "Seeking approval. Two cost options presented."),
      kv("Decisions needed", "1) Approve Campaign 2 budget (Option A or B). 2) Choose timeline (Option 1, 2, or 3)."),

      // === CAMPAIGN 1 ===
      new Paragraph({ children: [new PageBreak()] }),
      h1("CAMPAIGN 1: CONSUMER DEMAND EXPERIMENT"),

      h2("Objective"),
      p("Test whether physical offline presence accelerates the journey from curiosity to booking. Track: offline exposure > G1 check > app install > booking > connection. This is an experiment, not a scaling decision. Offline is a hypothesis until causation is proven."),

      h2("Parameters"),
      kv("Status", "Wave 1 approved"),
      kv("Budget committed", "Rs 4,27,063 (Rs 4.27L)"),
      kv("Cities", "Mumbai, Agra, Lucknow, Prayagraj"),
      kv("Design", "3 test zones + 3 matched control zones per city (P1/P2/P3)"),
      kv("Zone types", "P1 (Blackout) = sunpacks + flyers; P2 (High Digital) = flyers only; P3 (Partner-Dense) = flyers + stickers"),
      kv("Total deployed grids", "66"),
      kv("Total control grids", "66"),

      h2("Wave 1 city-wise cost"),
      makeTable(
        ["City", "Deployed", "Control", "Sunpacks", "Flyers", "Stickers", "Cost (Rs)"],
        [
          ["Mumbai", "21", "21", "1,533", "48,349", "4,599", "1,81,603"],
          ["Agra", "15", "15", "705", "20,315", "2,115", "86,078"],
          ["Prayagraj", "15", "15", "625", "20,315", "1,875", "82,350"],
          ["Lucknow", "15", "15", "625", "18,285", "1,875", "77,032"],
          ["TOTAL", "66", "66", "3,488", "1,07,264", "10,464", "4,27,063"],
        ],
        [1600, 1100, 1100, 1200, 1200, 1100, 1340]
      ),

      h2("Pre-conditions (must be met before launch)"),
      bullet("Every deployed grid confirmed serviceable. CSP can install within 72 hours. Remove grid if not serviceable."),
      bullet("Booking expectation screen (\"Your technician will visit within 48-72 hours\") must be live in app before offline goes live. Prevents Delhi backlog problem."),
      bullet("Test/control zones matched. No blanket deployment."),

      h2("Graduation criteria (locked, all must be met)"),
      bullet("Statistically significant G1 lift (p<0.05) sustained over ~14 days"),
      bullet("Directional signal that G1-to-booking conversion is not weaker than baseline"),
      bullet("No serviceability-driven brand damage (no backlog build-up from offline zones)"),
      bullet("Early indication that offline exposure improves conversion vs control"),
      spacer(),
      kv("Kill-switch", "Pause zone type if offline CAC > 3x digital CAC for 5+ consecutive days"),
      kv("Wave 2 gate", "Wave 1 G1 lift at p<0.05 after 14 days"),
      kv("Wave 3 gate", "Wave 2 results required"),
      kv("Total committed now", "Rs 4.27L only. Not Rs 7.43L. Not Rs 21.88L."),

      // === CAMPAIGN 2 ===
      new Paragraph({ children: [new PageBreak()] }),
      h1("CAMPAIGN 2: CSP CONFIDENCE PLAY"),

      h2("Objective"),
      p("The revamped Partner App launches April 10. This launch should be accompanied by signals of a restart of CSP business momentum with Wiom. Consumer-facing messaging deployed across CSP serviceable areas so that when partners open the new app, they already see Wiom branding in their neighborhood. The materials say \"Recharge-wala Ghar ka Net\" -- the timing and geography say \"Wiom is investing heavily in your zone.\""),
      p("This is NOT an experiment. No test/control needed. It is a one-time confidence signal timed to a product milestone."),

      h2("Parameters"),
      kv("Towns", "22 (Mumbai + 21 UP towns)"),
      kv("Total CSPs", "321"),
      kv("Materials", "Sunpacks + stickers only. No flyers. No billboards."),
      kv("Creative", "Same consumer-facing messaging as Delhi campaign"),
      kv("Deployment area", "Each CSP's serviceable area, derived from actual serviceability data (not assumed radius)"),
      kv("Success metric", "Qualitative -- CSPs report noticing Wiom branding around app launch. Field team feedback."),

      h2("Quantity methodology"),
      p("Step 1: Pole density calibrated per market type from Delhi actuals (213 sunpacks/sq km based on pole counts). Step 2: 25% deployment density applied (1 in 4 suitable poles). Step 3: Net serviceable area calculated per city using 68,148 actual serviceability points, gridded into 200m x 200m cells, deduplicated to remove CSP territory overlap. Step 4: Quantity = density x net area."),

      h3("Density inputs"),
      makeTable(
        ["Market type", "Full pole density", "25% deployment", "Stickers/sqkm (3x)"],
        [
          ["Mumbai suburbs", "250/sqkm", "63/sqkm", "188/sqkm"],
          ["Large UP (10+ CSPs)", "200/sqkm", "50/sqkm", "150/sqkm"],
          ["Medium UP (5-9 CSPs)", "170/sqkm", "43/sqkm", "128/sqkm"],
          ["Small UP (<5 CSPs)", "140/sqkm", "35/sqkm", "105/sqkm"],
        ],
        [2400, 1800, 2000, 2640]
      ),

      h3("Unit costs"),
      kv("Sunpacks", "Rs 36 per unit (Mumbai/UP vendor)"),
      kv("Stickers", "Rs 2.7 per unit (Rs 0.7 print + Rs 2 distribution)"),

      h2("Cost options (seeking approval)"),
      makeTable(
        ["Option", "Sunpacks", "Stickers", "Total cost"],
        [
          ["A: Sunpacks only", "22,612 units", "0", "Rs 8,14,032 (Rs 8.14L)"],
          ["B: Sunpacks + Stickers", "22,612 units", "67,652 units", "Rs 9,96,692 (Rs 9.97L)"],
        ],
        [2400, 2000, 1800, 2640]
      ),
      p("Stickers add Rs 1.83L for 3x unit volume. They add ambient density on walls and shop fronts near CSP locations. Sunpacks alone cover poles along main roads."),

      h2("Town-wise breakdown (all 22 towns)"),
      makeTable(
        ["City", "CSPs", "Svc overlap", "Net sqkm", "Sunpacks", "Stickers", "Cost Opt A", "Cost Opt B"],
        [
          ["Mumbai", "166", "90.5%", "119.0", "7,497", "22,372", "2,69,892", "3,30,296"],
          ["Agra", "18", "69.6%", "55.2", "2,760", "8,280", "99,360", "1,21,716"],
          ["Bareilly", "12", "83.6%", "25.9", "1,295", "3,885", "46,620", "57,110"],
          ["Meerut", "12", "78.4%", "22.2", "1,110", "3,330", "39,960", "48,951"],
          ["Muzaffarnagar", "12", "85.0%", "23.7", "1,185", "3,555", "42,660", "52,258"],
          ["Prayagraj", "12", "68.4%", "26.5", "1,325", "3,975", "47,700", "58,432"],
          ["Moradabad", "11", "83.6%", "14.6", "730", "2,190", "26,280", "32,193"],
          ["Gorakhpur", "11", "72.3%", "14.8", "740", "2,220", "26,640", "32,634"],
          ["Lucknow", "10", "67.5%", "34.3", "1,715", "5,145", "61,740", "75,632"],
          ["Mathura", "10", "71.0%", "14.0", "602", "1,792", "21,672", "26,510"],
          ["Modinagar", "9", "60.2%", "11.4", "490", "1,459", "17,640", "21,579"],
          ["Bijnor", "9", "81.9%", "14.3", "615", "1,830", "22,140", "27,081"],
          ["Hapur", "6", "86.1%", "7.4", "318", "947", "11,448", "14,005"],
          ["Firozabad", "5", "89.9%", "8.9", "383", "1,139", "13,788", "16,863"],
          ["Aligarh", "4", "78.6%", "5.5", "236", "704", "8,496", "10,397"],
          ["Baraut", "3", "79.8%", "8.1", "284", "850", "10,224", "12,519"],
          ["Budaun", "3", "77.0%", "8.4", "294", "882", "10,584", "12,965"],
          ["Shikohabad", "3", "59.6%", "9.7", "340", "1,018", "12,240", "14,989"],
          ["Shamli", "2", "80.5%", "9.6", "336", "1,008", "12,096", "14,818"],
          ["Hathras", "1", "72.4%", "3.6", "126", "378", "4,536", "5,557"],
          ["Saharanpur", "1", "85.7%", "1.4", "49", "147", "1,764", "2,161"],
          ["Sakoti", "1", "71.7%", "5.2", "182", "546", "6,552", "8,026"],
          ["TOTAL", "321", "--", "443.7", "22,612", "67,652", "8,14,032", "9,96,692"],
        ],
        [1350, 600, 900, 900, 950, 950, 1100, 1100]
      ),

      // === TIMELINES ===
      new Paragraph({ children: [new PageBreak()] }),
      h1("TIMELINE OPTIONS (DECISION REQUIRED)"),
      p("Three timeline options presented. All have the same Campaign 1 + Campaign 2 material costs. The difference is sequencing and Campaign 2 CSP coverage. Online campaigns launch around April 15 independently."),

      h2("Option 1: Sequential (Campaign 2 first, Campaign 1 follows)"),
      makeTable(
        ["Date", "Event"],
        [
          ["Apr 10", "Campaign 2 deployed -- all 22 towns, 321 CSPs. Partner App launch."],
          ["~Apr 15", "Online campaigns go live (Mumbai/UP)"],
          ["Apr 15-22", "Online baseline period"],
          ["Apr 23", "Campaign 1 Wave 1 goes live (Mumbai, Agra, Lucknow, Prayagraj)"],
          ["May 7", "Campaign 1 14-day checkpoint"],
        ],
        [1600, 7240]
      ),
      kv("CSPs covered by Campaign 2", "321 of 321 (100%)"),
      kv("Contamination risk", "None. Campaign 2 materials have 7-10 day shelf life. By Apr 23, largely degraded."),
      kv("Downside", "Campaign 1 starts 13 days after app launch."),

      h2("Option 2: Simultaneous, Campaign 1 in original cities"),
      makeTable(
        ["Date", "Event"],
        [
          ["Apr 10", "Campaign 2 deployed in 18 UP towns only (EXCLUDES Mumbai, Agra, Lucknow, Prayagraj)"],
          ["Apr 10", "Campaign 1 Wave 1 goes live (Mumbai, Agra, Lucknow, Prayagraj). Partner App launch."],
          ["Apr 24", "Campaign 1 14-day checkpoint"],
        ],
        [1600, 7240]
      ),
      kv("CSPs covered by Campaign 2", "115 of 321 (36%)"),
      kv("CSPs EXCLUDED from Campaign 2", "206 (64%) -- includes all 166 Mumbai CSPs"),
      kv("Contamination risk", "None. Campaigns run in separate cities."),
      kv("Downside", "64% of CSPs (including all Mumbai) miss the confidence play. Running two campaigns with different deployment logics in the same city risks inaccurate deployment due to loss in translation across multiple people in the chain of communication."),

      h2("Option 3: Simultaneous, Campaign 1 moves to smaller cities"),
      makeTable(
        ["Date", "Event"],
        [
          ["Apr 10", "Campaign 1 Wave 1 goes live in Meerut, Bareilly, Gorakhpur, Muzaffarnagar"],
          ["Apr 10", "Campaign 2 deployed in remaining 18 towns (excludes Campaign 1 cities). Partner App launch."],
          ["~Apr 15", "Online campaigns go live (Mumbai/UP)"],
          ["Apr 24", "Campaign 1 14-day checkpoint"],
        ],
        [1600, 7240]
      ),
      kv("CSPs covered by Campaign 2", "274 of 321 (85%)"),
      kv("CSPs EXCLUDED from Campaign 2", "47 (15%) -- Meerut 12, Bareilly 12, Gorakhpur 11, Muzaffarnagar 12"),
      kv("Contamination risk", "None. Campaigns run in separate cities."),
      kv("Downside", "Campaign 1 runs in smaller markets with fewer grids (39 deployed + 39 control vs 66+66). Less data per zone. Campaign 1 cost changes from Rs 4.27L to Rs 1.93L (different cities)."),
      kv("Upside", "Mumbai (166 CSPs, 52% of total) gets Campaign 2 on launch day. Best CSP coverage among simultaneous options."),

      h2("Options comparison table"),
      makeTable(
        ["Option", "Camp 1 cost", "Camp 2 Opt A", "Camp 2 Opt B", "Total (A)", "Total (B)", "CSPs w/ Camp 2"],
        [
          ["1 (sequential)", "4,27,000", "8,14,032", "9,96,692", "12,41,032", "14,23,692", "321 (100%)"],
          ["2 (simult, big cities)", "4,27,000", "3,35,340", "4,10,657", "7,62,340", "8,37,657", "115 (36%)"],
          ["3 (simult, small cities)", "1,93,165", "6,58,152", "8,05,739", "8,51,317", "9,98,904", "274 (85%)"],
        ],
        [1600, 1200, 1300, 1300, 1300, 1300, 1340]
      ),

      // === DECISION FRAMEWORK ===
      new Paragraph({ children: [new PageBreak()] }),
      h1("DECISION FRAMEWORK"),
      p("Two independent decisions are required:"),

      h2("Decision 1: Campaign 2 material option"),
      kv("Option A", "Sunpacks only. Rs 8.14L. 22,612 units."),
      kv("Option B", "Sunpacks + stickers. Rs 9.97L. 22,612 sunpacks + 67,652 stickers."),
      kv("Incremental cost of B over A", "Rs 1.83L for 3x additional unit volume (stickers)."),
      kv("Recommendation context", "Stickers add ambient density at low incremental cost. Sunpacks are the primary visibility driver (80% of cost)."),

      h2("Decision 2: Timeline option"),
      kv("Option 1", "Sequential. All 321 CSPs get Campaign 2. Campaign 1 starts Apr 23. Total: Rs 12.41-14.24L."),
      kv("Option 2", "Simultaneous. Only 115 CSPs (36%) get Campaign 2. Mumbai excluded. Total: Rs 7.62-8.38L."),
      kv("Option 3", "Simultaneous with Campaign 1 in smaller cities. 274 CSPs (85%) get Campaign 2. Mumbai included. Total: Rs 8.51-9.99L."),

      h2("Constraints to consider"),
      bullet("Campaign 2 must deploy on April 10 (Partner App launch date). This is fixed."),
      bullet("Campaign 1 is a controlled experiment. Test/control integrity must be preserved."),
      bullet("No city should run both campaigns simultaneously (deployment logic conflict)."),
      bullet("Material shelf life is 7-10 days. Campaign 2 materials degrade naturally."),
      bullet("Offline is a hypothesis, not a channel. No scaling until causation is proven."),

      // === DATA SOURCES ===
      h1("DATA SOURCES"),
      bullet("CSP office locations: Google My Maps, geocoded across 22 towns"),
      bullet("Serviceability coverage: Kepler.gl dataset, 68,148 service points mapped to CSP locations"),
      bullet("Territory overlap: Grid-based (200m x 200m cells) deduplication of serviceable locations per city"),
      bullet("Unit costs: Sunpacks Rs 36 (Mumbai/UP vendor quote), Stickers Rs 2.7 (Rs 0.7 print + Rs 2 distribution)"),
      bullet("Pole density baseline: Delhi actual = 213 sunpacks/sq km, scaled by estimated road network density per market type"),
      bullet("Campaign 1 costs: From original Mumbai/UP Plan B Wave 1 (approved)"),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  const path = "C:\\Users\\gunee\\Downloads\\claude code\\April_Mumbai_UP_Offline_Plans_v2_Agent.docx";
  fs.writeFileSync(path, buffer);
  console.log("Saved:", path);
});
