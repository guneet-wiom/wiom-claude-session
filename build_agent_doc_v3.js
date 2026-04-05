const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  AlignmentType, HeadingLevel, BorderStyle, WidthType, ShadingType,
  LevelFormat, PageBreak
} = require("docx");

const border = { style: BorderStyle.SINGLE, size: 1, color: "999999" };
const borders = { top: border, bottom: border, left: border, right: border };
const cm = { top: 40, bottom: 40, left: 80, right: 80 };
const sz = 20;

function tbl(headers, rows, cw) {
  const tw = cw.reduce((a,b)=>a+b,0);
  return new Table({
    width: { size: tw, type: WidthType.DXA }, columnWidths: cw,
    rows: [
      new TableRow({ tableHeader: true, children: headers.map((h,i) => new TableCell({
        borders, width: { size: cw[i], type: WidthType.DXA },
        shading: { fill: "E0E0E0", type: ShadingType.CLEAR }, margins: cm,
        children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, font: "Consolas", size: sz })] })]
      })) }),
      ...rows.map(row => new TableRow({ children: row.map((v,i) => new TableCell({
        borders, width: { size: cw[i], type: WidthType.DXA }, margins: cm,
        children: [new Paragraph({ children: [new TextRun({ text: String(v), font: "Consolas", size: sz })] })]
      })) }))
    ]
  });
}

function h1(t) { return new Paragraph({ heading:HeadingLevel.HEADING_1, spacing:{before:300,after:120}, children:[new TextRun({text:t,font:"Arial",bold:true})] }); }
function h2(t) { return new Paragraph({ heading:HeadingLevel.HEADING_2, spacing:{before:240,after:100}, children:[new TextRun({text:t,font:"Arial",bold:true})] }); }
function h3(t) { return new Paragraph({ heading:HeadingLevel.HEADING_3, spacing:{before:180,after:80}, children:[new TextRun({text:t,font:"Arial",bold:true})] }); }
function p(t) { return new Paragraph({ spacing:{after:100}, children:[new TextRun({text:t,font:"Arial",size:21})] }); }
function kv(k,v) { return new Paragraph({ spacing:{after:80}, children:[new TextRun({text:k+": ",bold:true,font:"Arial",size:21}),new TextRun({text:v,font:"Arial",size:21})] }); }
function bul(t) { return new Paragraph({ numbering:{reference:"bullets",level:0}, spacing:{after:60}, children:[new TextRun({text:t,font:"Arial",size:21})] }); }
function sp() { return new Paragraph({ spacing:{after:40}, children:[] }); }
function pb() { return new Paragraph({ children:[new PageBreak()] }); }

const doc = new Document({
  styles: {
    default: { document: { run: { font:"Arial", size:21 } } },
    paragraphStyles: [
      { id:"Heading1", name:"Heading 1", basedOn:"Normal", next:"Normal", quickFormat:true, run:{size:28,bold:true,font:"Arial"}, paragraph:{spacing:{before:300,after:120},outlineLevel:0} },
      { id:"Heading2", name:"Heading 2", basedOn:"Normal", next:"Normal", quickFormat:true, run:{size:24,bold:true,font:"Arial"}, paragraph:{spacing:{before:240,after:100},outlineLevel:1} },
      { id:"Heading3", name:"Heading 3", basedOn:"Normal", next:"Normal", quickFormat:true, run:{size:22,bold:true,font:"Arial"}, paragraph:{spacing:{before:180,after:80},outlineLevel:2} },
    ]
  },
  numbering: { config: [{ reference:"bullets", levels:[{ level:0, format:LevelFormat.BULLET, text:"-", alignment:AlignmentType.LEFT, style:{paragraph:{indent:{left:540,hanging:360}}} }] }] },
  sections: [{
    properties: { page: { size:{width:12240,height:15840}, margin:{top:1080,right:1080,bottom:1080,left:1080} } },
    children: [

      // ========== CONTEXT ==========
      h1("CONTEXT FOR AI AGENT"),
      p("This document contains two offline marketing campaign plans for Mumbai and UP markets. It is structured for machine parsing. All costs are in Indian Rupees (Rs). 1 Lakh (L) = 100,000. The reader (an AI agent) is expected to advise a CEO on which options to approve across 3 independent decisions."),
      sp(),
      kv("Document date", "April 3, 2026"),
      kv("Markets", "Mumbai (Maharashtra) + 21 UP towns"),
      kv("Total CSPs (Channel Sales Partners)", "321 across 22 towns"),
      kv("Key event", "Revamped Partner App launches April 10, 2026"),
      kv("Campaign 1 status", "Wave 1 approved at Rs 4.27L. Waves 2/3 gated."),
      kv("Campaign 2 status", "Seeking approval. Two cost options presented."),

      // ========== 3 DECISIONS ==========
      pb(),
      h1("THREE DECISIONS REQUIRED"),

      h2("Decision 1: Timeline"),
      kv("Option A", "Sequential. Campaign 2 deploys Apr 10 (all 22 towns, 321 CSPs). Campaign 1 follows Apr 23. All 321 CSPs get the confidence play."),
      kv("Option B", "Simultaneous. Both campaigns launch Apr 10 in separate cities. No city runs both. City selection determined by Decision 2."),

      h2("Decision 2: Campaign 1 cities (conditional: only applies if Decision 1 = Option B)"),
      kv("Option A", "Mumbai, Agra, Lucknow, Prayagraj. 66 deployed + 66 control grids. Cost: Rs 4,27,063. Campaign 2 runs in remaining 18 towns. 206 CSPs (64%) in Campaign 1 cities do NOT get the confidence play. This includes all 166 Mumbai CSPs."),
      kv("Option B", "Meerut, Bareilly, Gorakhpur, Muzaffarnagar. 39 deployed + 39 control grids. Cost: Rs 1,93,165. Campaign 2 runs in remaining 18 towns including Mumbai. 274 CSPs (85%) get the confidence play. Trade-off: Campaign 1 has fewer grids, less data per zone."),

      h2("Decision 3: Campaign 2 materials"),
      kv("Option A", "Sunpacks only. 22,612 units at Rs 36/unit. Total: Rs 8,14,032 (Rs 8.14L)."),
      kv("Option B", "Sunpacks + stickers. 22,612 sunpacks at Rs 36 + 67,652 stickers at Rs 2.7. Total: Rs 9,96,692 (Rs 9.97L). Stickers add Rs 1,82,660 for 3x unit volume."),

      h2("Cost matrix: all decision combinations"),
      tbl(
        ["Decisions", "Camp 1 (Rs)", "Camp 2 (Rs)", "Total (Rs)"],
        [
          ["1A + 3A", "4,27,000", "8,14,032", "12,41,032"],
          ["1A + 3B", "4,27,000", "9,96,692", "14,23,692"],
          ["1B + 2A + 3A", "4,27,000", "3,35,340", "7,62,340"],
          ["1B + 2A + 3B", "4,27,000", "4,10,657", "8,37,657"],
          ["1B + 2B + 3A", "1,93,165", "6,58,152", "8,51,317"],
          ["1B + 2B + 3B", "1,93,165", "8,05,739", "9,98,904"],
        ],
        [2800, 1800, 1800, 1800]
      ),
      p("Campaign 2 cost varies because some cities shift between Campaign 1 and Campaign 2 depending on Decision 2."),
      kv("Total range", "Rs 7.62L to Rs 14.24L depending on all three decisions."),

      h2("Constraints for decision-making"),
      bul("Campaign 2 must deploy on April 10 (Partner App launch date). Fixed."),
      bul("Campaign 1 is a controlled experiment. Test/control integrity must be preserved."),
      bul("No city should run both campaigns simultaneously (deployment logic conflict risk)."),
      bul("Material shelf life is 7-10 days. In sequential option, Campaign 2 materials degrade before Campaign 1 starts."),
      bul("Offline is a hypothesis, not a channel. No scaling until causation is proven."),
      bul("If Decision 1 = Option A (sequential), Decision 2 defaults to Option A (original cities) since there is no overlap conflict."),

      // ========== CAMPAIGN 1 ==========
      pb(),
      h1("CAMPAIGN 1: CONSUMER DEMAND EXPERIMENT"),

      h2("Objective"),
      p("Test whether physical offline presence accelerates the journey from curiosity to booking. Track: offline exposure > G1 check > app install > booking > connection. Experiment, not scaling decision."),

      h2("Parameters"),
      kv("Budget committed", "Rs 4,27,063 (Decision 2A) or Rs 1,93,165 (Decision 2B)"),
      kv("Design", "3 test zones + 3 matched control zones per city (P1/P2/P3)"),
      kv("P1 (Blackout)", "sunpacks + flyers"),
      kv("P2 (High Digital)", "flyers only"),
      kv("P3 (Partner-Dense)", "flyers + stickers"),

      h3("Decision 2A cities: Mumbai, Agra, Lucknow, Prayagraj"),
      tbl(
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

      h3("Decision 2B cities: Meerut, Bareilly, Gorakhpur, Muzaffarnagar"),
      tbl(
        ["City", "Deployed", "Control", "Sunpacks", "Flyers", "Stickers", "Cost (Rs)"],
        [
          ["Meerut", "9", "9", "375", "9,750", "1,125", "43,020"],
          ["Bareilly", "12", "12", "440", "13,000", "1,320", "54,564"],
          ["Gorakhpur", "9", "9", "330", "8,532", "990", "37,732"],
          ["Muzaffarnagar", "9", "9", "282", "17,064", "846", "57,849"],
          ["TOTAL", "39", "39", "1,427", "48,346", "4,281", "1,93,165"],
        ],
        [1600, 1100, 1100, 1200, 1200, 1100, 1340]
      ),

      h2("Pre-conditions (must be met before launch)"),
      bul("Every deployed grid confirmed serviceable. CSP can install within 72 hours. Remove grid if not."),
      bul("Booking expectation screen (\"Your technician will visit within 48-72 hours\") must be live in app."),
      bul("Test/control zones matched. No blanket deployment."),

      h2("Graduation criteria (locked, ALL must be met)"),
      bul("Statistically significant G1 lift (p<0.05) sustained over ~14 days"),
      bul("Directional signal that G1-to-booking conversion is not weaker than baseline"),
      bul("No serviceability-driven brand damage (no backlog build-up)"),
      bul("Early indication that offline exposure improves conversion vs control"),
      sp(),
      kv("Kill-switch", "Pause zone type if offline CAC > 3x digital CAC for 5+ consecutive days"),
      kv("Wave 2 gate", "Wave 1 G1 lift at p<0.05 after 14 days"),
      kv("Wave 3 gate", "Wave 2 results required"),

      // ========== CAMPAIGN 2 ==========
      pb(),
      h1("CAMPAIGN 2: CSP CONFIDENCE PLAY"),

      h2("Objective"),
      p("The revamped Partner App launches April 10. This launch should be accompanied by signals of a restart of CSP business momentum with Wiom. Consumer-facing messaging deployed across CSP serviceable areas so that when partners open the new app, they already see Wiom branding in their neighborhood. The materials say \"Recharge-wala Ghar ka Net\" -- the timing and geography say \"Wiom is investing heavily in your zone.\""),
      p("NOT an experiment. No test/control. One-time confidence signal timed to product milestone."),

      h2("Parameters"),
      kv("Towns", "22 (Mumbai + 21 UP towns)"),
      kv("CSPs", "321"),
      kv("Materials", "Sunpacks + stickers only. No flyers. No billboards."),
      kv("Creative", "Same consumer-facing messaging as Delhi"),
      kv("Deployment area", "Each CSP's serviceable area from actual serviceability data"),
      kv("Sunpack unit cost", "Rs 36"),
      kv("Sticker unit cost", "Rs 2.7 (Rs 0.7 print + Rs 2 distribution)"),
      kv("Success metric", "Qualitative. CSPs report noticing branding. Field team feedback."),

      h2("Quantity methodology"),
      p("Step 1: Pole density calibrated per market type from Delhi actual (213 sunpacks/sq km). Step 2: 25% deployment density applied. Step 3: Net serviceable area per city from 68,148 serviceability points gridded into 200m x 200m cells, deduplicated. Step 4: Quantity = density x net area."),

      h3("Density inputs"),
      tbl(
        ["Market type", "Full pole density", "25% deployment", "Stickers/sqkm (3x)"],
        [["Mumbai suburbs","250/sqkm","63/sqkm","188/sqkm"],["Large UP (10+ CSPs)","200/sqkm","50/sqkm","150/sqkm"],["Medium UP (5-9 CSPs)","170/sqkm","43/sqkm","128/sqkm"],["Small UP (<5 CSPs)","140/sqkm","35/sqkm","105/sqkm"]],
        [2400, 1800, 2000, 2640]
      ),

      h2("Town-wise breakdown"),
      tbl(
        ["City", "CSPs", "Overlap", "Net sqkm", "Sunpacks", "Stickers", "Opt A (Rs)", "Opt B (Rs)"],
        [
          ["Mumbai","166","90.5%","119.0","7,497","22,372","2,69,892","3,30,296"],
          ["Agra","18","69.6%","55.2","2,760","8,280","99,360","1,21,716"],
          ["Bareilly","12","83.6%","25.9","1,295","3,885","46,620","57,110"],
          ["Meerut","12","78.4%","22.2","1,110","3,330","39,960","48,951"],
          ["Muzaffarnagar","12","85.0%","23.7","1,185","3,555","42,660","52,258"],
          ["Prayagraj","12","68.4%","26.5","1,325","3,975","47,700","58,432"],
          ["Moradabad","11","83.6%","14.6","730","2,190","26,280","32,193"],
          ["Gorakhpur","11","72.3%","14.8","740","2,220","26,640","32,634"],
          ["Lucknow","10","67.5%","34.3","1,715","5,145","61,740","75,632"],
          ["Mathura","10","71.0%","14.0","602","1,792","21,672","26,510"],
          ["Modinagar","9","60.2%","11.4","490","1,459","17,640","21,579"],
          ["Bijnor","9","81.9%","14.3","615","1,830","22,140","27,081"],
          ["Hapur","6","86.1%","7.4","318","947","11,448","14,005"],
          ["Firozabad","5","89.9%","8.9","383","1,139","13,788","16,863"],
          ["Aligarh","4","78.6%","5.5","236","704","8,496","10,397"],
          ["Baraut","3","79.8%","8.1","284","850","10,224","12,519"],
          ["Budaun","3","77.0%","8.4","294","882","10,584","12,965"],
          ["Shikohabad","3","59.6%","9.7","340","1,018","12,240","14,989"],
          ["Shamli","2","80.5%","9.6","336","1,008","12,096","14,818"],
          ["Hathras","1","72.4%","3.6","126","378","4,536","5,557"],
          ["Saharanpur","1","85.7%","1.4","49","147","1,764","2,161"],
          ["Sakoti","1","71.7%","5.2","182","546","6,552","8,026"],
          ["TOTAL","321","--","443.7","22,612","67,652","8,14,032","9,96,692"],
        ],
        [1350, 600, 900, 900, 950, 950, 1100, 1100]
      ),

      // ========== DATA SOURCES ==========
      pb(),
      h1("DATA SOURCES"),
      bul("CSP office locations: Google My Maps, geocoded across 22 towns"),
      bul("Serviceability coverage: Kepler.gl dataset, 68,148 service points mapped to CSP locations"),
      bul("Territory overlap: Grid-based (200m x 200m cells) deduplication of serviceable locations per city"),
      bul("Unit costs: Sunpacks Rs 36 (Mumbai/UP vendor), Stickers Rs 2.7 (Rs 0.7 print + Rs 2 distribution)"),
      bul("Pole density baseline: Delhi actual = 213 sunpacks/sq km, scaled by estimated road network density per market type"),
      bul("Campaign 1 costs: From original Mumbai/UP Plan B (approved)"),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("C:\\Users\\gunee\\Downloads\\claude code\\April_Mumbai_UP_v3_agent.docx", buffer);
  console.log("Agent doc saved.");
});
