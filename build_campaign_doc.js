const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, PageNumber, PageBreak, LevelFormat
} = require("docx");

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };
const cellMargins = { top: 60, bottom: 60, left: 100, right: 100 };

const headerFill = "2E4057";
const headerText = "FFFFFF";
const altRowFill = "F5F7FA";
const totalRowFill = "E8EDF2";

function makeTable(headers, rows, colWidths) {
  const tableWidth = colWidths.reduce((a, b) => a + b, 0);
  const headerRow = new TableRow({
    tableHeader: true,
    children: headers.map((h, i) => new TableCell({
      borders,
      width: { size: colWidths[i], type: WidthType.DXA },
      shading: { fill: headerFill, type: ShadingType.CLEAR },
      margins: cellMargins,
      verticalAlign: "center",
      children: [new Paragraph({ alignment: AlignmentType.LEFT, children: [new TextRun({ text: h, bold: true, color: headerText, font: "Arial", size: 19 })] })]
    }))
  });

  const dataRows = rows.map((row, rIdx) => {
    const isTotal = row[0] === "Total" || row[0] === "TOTAL";
    return new TableRow({
      children: row.map((val, cIdx) => new TableCell({
        borders,
        width: { size: colWidths[cIdx], type: WidthType.DXA },
        shading: isTotal ? { fill: totalRowFill, type: ShadingType.CLEAR } : (rIdx % 2 === 1 ? { fill: altRowFill, type: ShadingType.CLEAR } : undefined),
        margins: cellMargins,
        children: [new Paragraph({
          alignment: cIdx > 0 ? AlignmentType.RIGHT : AlignmentType.LEFT,
          children: [new TextRun({ text: String(val), bold: isTotal, font: "Arial", size: 19 })]
        })]
      }))
    });
  });

  return new Table({
    width: { size: tableWidth, type: WidthType.DXA },
    columnWidths: colWidths,
    rows: [headerRow, ...dataRows]
  });
}

function boldLabel(label, text) {
  return new Paragraph({
    spacing: { after: 120 },
    children: [
      new TextRun({ text: label, bold: true, font: "Arial", size: 21 }),
      new TextRun({ text: text, font: "Arial", size: 21 })
    ]
  });
}

function bullet(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { after: 60 },
    children: [new TextRun({ text, font: "Arial", size: 21 })]
  });
}

function para(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 160 },
    children: [new TextRun({ text, font: "Arial", size: 21, ...opts })]
  });
}

function heading(text, level) {
  return new Paragraph({
    heading: level,
    spacing: { before: level === HeadingLevel.HEADING_1 ? 360 : 240, after: 160 },
    children: [new TextRun({ text, font: "Arial" })]
  });
}

function spacer() {
  return new Paragraph({ spacing: { after: 80 }, children: [] });
}

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 21 } } },
    paragraphStyles: [
      { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 32, bold: true, font: "Arial", color: "1A1A1A" },
        paragraph: { spacing: { before: 360, after: 200 }, outlineLevel: 0 } },
      { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 26, bold: true, font: "Arial", color: "2E4057" },
        paragraph: { spacing: { before: 280, after: 160 }, outlineLevel: 1 } },
      { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 22, bold: true, font: "Arial", color: "444444" },
        paragraph: { spacing: { before: 200, after: 120 }, outlineLevel: 2 } },
    ]
  },
  numbering: {
    config: [{
      reference: "bullets",
      levels: [{ level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 720, hanging: 360 } } } }]
    }]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1200, right: 1200, bottom: 1200, left: 1200 }
      }
    },
    headers: {
      default: new Header({ children: [new Paragraph({
        alignment: AlignmentType.RIGHT,
        children: [new TextRun({ text: "Offline Campaign Plan: Mumbai & UP", font: "Arial", size: 16, color: "999999", italics: true })]
      })] })
    },
    footers: {
      default: new Footer({ children: [new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "Page ", font: "Arial", size: 16, color: "999999" }), new TextRun({ children: [PageNumber.CURRENT], font: "Arial", size: 16, color: "999999" })]
      })] })
    },
    children: [

      // ============ OVERVIEW ============
      heading("Overview", HeadingLevel.HEADING_1),
      para("Two offline campaigns for Mumbai and UP, each with a distinct objective, running on coordinated timelines."),
      para("Online campaigns launch around April 15 and are independent of both offline campaigns."),

      heading("Campaign 1 \u2014 Consumer Demand Experiment", HeadingLevel.HEADING_2),
      para("Test whether physical offline presence accelerates the journey from curiosity to booking. Track the full chain: offline exposure \u2192 G1 check \u2192 app install \u2192 booking \u2192 connection. This is a controlled experiment with matched test/control zones \u2014 not a scaling decision. Offline remains a hypothesis until causation is proven."),

      heading("Campaign 2 \u2014 CSP Confidence Play", HeadingLevel.HEADING_2),
      para("The revamped Partner App launches April 10. This launch should be accompanied by signals of a restart of CSP business momentum with Wiom. Consumer-facing messaging deployed across CSP serviceable areas so that when partners open the new app, they already see Wiom branding in their neighborhood. The materials say \u201cRecharge-wala Ghar ka Net\u201d \u2014 the timing and geography say \u201cWiom is investing heavily in your zone.\u201d"),
      para("Campaign 2 is not an experiment. No test/control needed. It is a one-time confidence signal timed to a product milestone."),

      // ============ CAMPAIGN 1 ============
      new Paragraph({ children: [new PageBreak()] }),
      heading("Campaign 1: Design", HeadingLevel.HEADING_1),

      boldLabel("Status: ", "Wave 1 approved at Rs 4.27L. Subsequent waves gated on Wave 1 results."),
      boldLabel("Cities: ", "Mumbai, Agra, Lucknow, Prayagraj"),
      boldLabel("Design: ", "3 test zones + 3 matched control zones per city (one each of P1/P2/P3)"),
      bullet("P1 (Blackout): sunpacks + flyers"),
      bullet("P2 (High Digital): flyers only"),
      bullet("P3 (Partner-Dense): flyers + stickers"),
      bullet("Unique QR/UTM per city, zone type, and material"),

      spacer(),
      heading("Wave 1 breakdown", HeadingLevel.HEADING_3),
      makeTable(
        ["City", "Deployed", "Control", "Sunpacks", "Flyers", "Stickers", "Cost"],
        [
          ["Mumbai", "21", "21", "1,533", "48,349", "4,599", "Rs 1,81,603"],
          ["Agra", "15", "15", "705", "20,315", "2,115", "Rs 86,078"],
          ["Prayagraj", "15", "15", "625", "20,315", "1,875", "Rs 82,350"],
          ["Lucknow", "15", "15", "625", "18,285", "1,875", "Rs 77,032"],
          ["Total", "66", "66", "3,488", "1,07,264", "10,464", "Rs 4,27,063"],
        ],
        [1800, 1100, 1100, 1200, 1200, 1100, 1340]
      ),

      heading("Pre-conditions", HeadingLevel.HEADING_3),
      bullet("Every deployed grid confirmed serviceable \u2014 CSP can install within 72 hours. Remove grid if not."),
      bullet("Booking expectation screen (\u201cYour technician will visit within 48-72 hours\u201d) live in app. Do not replicate the Delhi backlog problem in new markets."),
      bullet("Test/control zones matched. No blanket deployment."),

      heading("Graduation criteria (locked)", HeadingLevel.HEADING_3),
      para("Offline graduates from experiment to channel only if ALL are met:"),
      bullet("Statistically significant G1 lift (p<0.05) sustained over ~14 days"),
      bullet("Directional signal that G1 \u2192 booking conversion is not weaker than baseline"),
      bullet("No serviceability-driven brand damage"),
      bullet("Early indication that offline exposure improves conversion vs control"),

      spacer(),
      boldLabel("Kill-switch: ", "Pause zone type if offline CAC > 3x digital CAC for 5+ consecutive days."),
      boldLabel("Gating for future waves: ", "Wave 2 unlocks only if Wave 1 shows G1 lift at p<0.05 after 14 days. Wave 3 requires Wave 2 results. Total committed today: Rs 4.27L on experiment only."),

      // ============ CAMPAIGN 2 ============
      new Paragraph({ children: [new PageBreak()] }),
      heading("Campaign 2: Design", HeadingLevel.HEADING_1),

      boldLabel("Scope:", ""),
      bullet("22 towns: Mumbai + 21 UP towns"),
      bullet("321 active CSPs"),
      bullet("Deployment across each CSP\u2019s serviceable area (derived from actual serviceability data)"),
      bullet("Materials: Sunpacks and stickers. No flyers, no billboards."),
      bullet("Same consumer-facing creative as Delhi"),

      heading("Quantity approach", HeadingLevel.HEADING_3),
      para("Material quantities are driven by net serviceable area per city, not partner count. Pole density was calibrated per market type from Delhi actuals, adjusted for each town\u2019s urban infrastructure, and 25% deployment density applied \u2014 enough for a CSP to encounter Wiom branding multiple times in their daily routine without saturating the area. Net serviceable area accounts for overlap between CSPs sharing territory, measured from 68,148 actual serviceability points. Full methodology in Appendix."),

      heading("Campaign 2 cost options", HeadingLevel.HEADING_3),
      makeTable(
        ["", "Units", "Cost"],
        [
          ["Option A: Sunpacks only", "22,612 sunpacks", "Rs 8.14L"],
          ["Option B: Sunpacks + Stickers", "22,612 sunpacks + 67,652 stickers", "Rs 9.97L"],
        ],
        [3200, 3800, 1840]
      ),
      para("Stickers add Rs 1.83L for 3x the unit volume \u2014 walls and shop fronts in the CSP\u2019s immediate vicinity. Sunpacks alone cover poles along main roads."),
      boldLabel("Unit costs: ", "Sunpacks Rs 36, Stickers Rs 2.7."),
      boldLabel("Success metric: ", "Qualitative \u2014 CSPs in deployed areas report noticing Wiom branding around the app launch, measured via field team feedback."),

      // ============ TIMELINES ============
      new Paragraph({ children: [new PageBreak()] }),
      heading("Combined Timelines: Three Options", HeadingLevel.HEADING_1),

      heading("Option 1: Campaign 2 first, Campaign 1 follows", HeadingLevel.HEADING_2),
      makeTable(
        ["Date", "Event"],
        [
          ["Apr 10", "Campaign 2 deployed \u2014 all 22 towns, 321 CSPs. Partner App launch."],
          ["~Apr 15", "Online campaigns go live (Mumbai/UP)"],
          ["Apr 15-22", "Online baseline period"],
          ["Apr 23", "Campaign 1 Wave 1 goes live (Mumbai, Agra, Lucknow, Prayagraj)"],
          ["May 7", "Campaign 1 14-day checkpoint"],
        ],
        [1600, 7240]
      ),
      para("Campaign 2 materials have 7-10 day shelf life. By Apr 23, largely degraded. Campaign 1\u2019s test/control zones launch clean. All 321 CSPs get the confidence play."),

      heading("Option 2: Both campaigns launch together, separate cities", HeadingLevel.HEADING_2),
      makeTable(
        ["Date", "Event"],
        [
          ["Apr 10", "Campaign 2 deployed in 18 UP towns only (excludes Mumbai, Agra, Lucknow, Prayagraj)"],
          ["Apr 10", "Campaign 1 Wave 1 goes live (Mumbai, Agra, Lucknow, Prayagraj). Partner App launch."],
          ["Apr 24", "Campaign 1 14-day checkpoint"],
        ],
        [1600, 7240]
      ),
      new Paragraph({ spacing: { after: 160 }, children: [
        new TextRun({ text: "Trade-off: ", bold: true, font: "Arial", size: 21 }),
        new TextRun({ text: "206 of 321 CSPs (64%) \u2014 including all 166 Mumbai CSPs \u2014 do not get Campaign 2. Beyond test/control contamination, running two campaigns with different deployment logics in the same city risks inaccurate deployment due to loss in translation across multiple people in the chain of communication.", font: "Arial", size: 21 })
      ] }),

      heading("Option 3: Both campaigns launch April 10, Campaign 1 in smaller cities", HeadingLevel.HEADING_2),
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
      para("All 321 CSPs get coverage on April 10 \u2014 either Campaign 1 or Campaign 2 materials. No city runs both campaigns. Trade-off: Campaign 1 runs in smaller markets with fewer grids (39 deployed + 39 control) \u2014 less data per zone. Campaign 1 city selection and cost would need re-evaluation for these towns."),

      heading("Options comparison", HeadingLevel.HEADING_3),
      makeTable(
        ["Option", "Camp 1", "Camp 2 (A)", "Camp 2 (B)", "Total (A)", "Total (B)", "CSPs w/ Camp 2"],
        [
          ["Option 1", "Rs 4.27L", "Rs 8.14L", "Rs 9.97L", "Rs 12.41L", "Rs 14.24L", "321 (100%)"],
          ["Option 2", "Rs 4.27L", "Rs 3.35L", "Rs 4.11L", "Rs 7.62L", "Rs 8.38L", "115 (36%)"],
          ["Option 3", "Rs 1.93L", "Rs 6.58L", "Rs 8.06L", "Rs 8.51L", "Rs 9.99L", "274 (85%)"],
        ],
        [1300, 1200, 1300, 1300, 1300, 1300, 1140]
      ),

      // ============ COST SUMMARY ============
      heading("Cost Summary", HeadingLevel.HEADING_1),
      makeTable(
        ["Component", "Option A (sunpacks)", "Option B (sunpacks + stickers)"],
        [
          ["Campaign 1 Wave 1 (approved)", "Rs 4.27L", "Rs 4.27L"],
          ["Campaign 2 (seeking approval)", "Rs 8.14L", "Rs 9.97L"],
          ["Total", "Rs 12.41L", "Rs 14.24L"],
        ],
        [4000, 2680, 2680]
      ),
      para("Note: Costs above are for Option 1. For Option 2 and 3 costs, see comparison table.", { italics: true, color: "666666" }),

      // ============ APPENDIX ============
      new Paragraph({ children: [new PageBreak()] }),
      heading("Appendix: Campaign 2 Quantity Calculation", HeadingLevel.HEADING_1),

      heading("Step 1: Calibrate pole density per market type", HeadingLevel.HEADING_3),
      para("Delhi used 213 sunpacks/sq km based on actual pole counts (~1 pole every 40m along roads, ~57% suitable for mounting). Calibrated for other markets by urban infrastructure density:"),
      makeTable(
        ["Market", "Est. road density", "Suitable poles/sq km", "Sticker walls (3x)"],
        [
          ["Mumbai suburbs", "~20 km/sq km", "250/sq km", "750/sq km"],
          ["Large UP (10+ CSPs)", "~14 km/sq km", "200/sq km", "600/sq km"],
          ["Medium UP (5-9 CSPs)", "~11 km/sq km", "170/sq km", "510/sq km"],
          ["Small UP (<5 CSPs)", "~9 km/sq km", "140/sq km", "420/sq km"],
        ],
        [2500, 2200, 2200, 1940]
      ),

      heading("Step 2: Apply 25% deployment density", HeadingLevel.HEADING_3),
      makeTable(
        ["Market", "Sunpacks/sq km", "Stickers/sq km"],
        [
          ["Mumbai", "63", "188"],
          ["Large UP", "50", "150"],
          ["Medium UP", "43", "128"],
          ["Small UP", "35", "105"],
        ],
        [3200, 2880, 2760]
      ),

      heading("Step 3: Net serviceable area per city", HeadingLevel.HEADING_3),
      para("68,148 actual serviceability points gridded into 200m \u00d7 200m cells, deduplicated per city."),

      heading("Step 4: Town-wise quantities", HeadingLevel.HEADING_3),
      makeTable(
        ["City", "CSPs", "Overlap", "Net sqkm", "Sunpacks", "Stickers", "Opt A", "Opt B"],
        [
          ["Mumbai", "166", "90.5%", "119.0", "7,497", "22,372", "Rs 2,69,892", "Rs 3,30,296"],
          ["Agra", "18", "69.6%", "55.2", "2,760", "8,280", "Rs 99,360", "Rs 1,21,716"],
          ["Bareilly", "12", "83.6%", "25.9", "1,295", "3,885", "Rs 46,620", "Rs 57,110"],
          ["Meerut", "12", "78.4%", "22.2", "1,110", "3,330", "Rs 39,960", "Rs 48,951"],
          ["Muzaffarnagar", "12", "85.0%", "23.7", "1,185", "3,555", "Rs 42,660", "Rs 52,258"],
          ["Prayagraj", "12", "68.4%", "26.5", "1,325", "3,975", "Rs 47,700", "Rs 58,432"],
          ["Moradabad", "11", "83.6%", "14.6", "730", "2,190", "Rs 26,280", "Rs 32,193"],
          ["Gorakhpur", "11", "72.3%", "14.8", "740", "2,220", "Rs 26,640", "Rs 32,634"],
          ["Lucknow", "10", "67.5%", "34.3", "1,715", "5,145", "Rs 61,740", "Rs 75,632"],
          ["Mathura", "10", "71.0%", "14.0", "602", "1,792", "Rs 21,672", "Rs 26,510"],
          ["Modinagar", "9", "60.2%", "11.4", "490", "1,459", "Rs 17,640", "Rs 21,579"],
          ["Bijnor", "9", "81.9%", "14.3", "615", "1,830", "Rs 22,140", "Rs 27,081"],
          ["Hapur", "6", "86.1%", "7.4", "318", "947", "Rs 11,448", "Rs 14,005"],
          ["Firozabad", "5", "89.9%", "8.9", "383", "1,139", "Rs 13,788", "Rs 16,863"],
          ["Aligarh", "4", "78.6%", "5.5", "236", "704", "Rs 8,496", "Rs 10,397"],
          ["Baraut", "3", "79.8%", "8.1", "284", "850", "Rs 10,224", "Rs 12,519"],
          ["Budaun", "3", "77.0%", "8.4", "294", "882", "Rs 10,584", "Rs 12,965"],
          ["Shikohabad", "3", "59.6%", "9.7", "340", "1,018", "Rs 12,240", "Rs 14,989"],
          ["Shamli", "2", "80.5%", "9.6", "336", "1,008", "Rs 12,096", "Rs 14,818"],
          ["Hathras", "1", "72.4%", "3.6", "126", "378", "Rs 4,536", "Rs 5,557"],
          ["Saharanpur", "1", "85.7%", "1.4", "49", "147", "Rs 1,764", "Rs 2,161"],
          ["Sakoti", "1", "71.7%", "5.2", "182", "546", "Rs 6,552", "Rs 8,026"],
          ["TOTAL", "321", "", "443.7", "22,612", "67,652", "Rs 8,14,032", "Rs 9,96,692"],
        ],
        [1400, 650, 900, 950, 1000, 1000, 1230, 1230]
      ),

      heading("Data sources", HeadingLevel.HEADING_3),
      bullet("CSP locations: Google My Maps, 22 towns"),
      bullet("Serviceability: Kepler.gl dataset, 68,148 service points"),
      bullet("Overlap: Grid-based (200m cells) deduplication per city"),
      bullet("Unit costs: Sunpacks Rs 36 (Mumbai/UP), Stickers Rs 2.7"),
      bullet("Pole density: Delhi actual (213/sq km), scaled by road density per market type"),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  const path = "C:\\Users\\gunee\\Downloads\\claude code\\Offline_Campaign_Plan_Mumbai_UP.docx";
  fs.writeFileSync(path, buffer);
  console.log("Saved:", path);
});
