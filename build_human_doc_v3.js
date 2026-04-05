const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType,
  ShadingType, PageNumber, PageBreak, LevelFormat
} = require("docx");

const border = { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" };
const borders = { top: border, bottom: border, left: border, right: border };
const cm = { top: 60, bottom: 60, left: 100, right: 100 };
const hf = "2E4057", ht = "FFFFFF", af = "F5F7FA", tf = "E8EDF2";

function tbl(headers, rows, cw) {
  const tw = cw.reduce((a,b)=>a+b,0);
  return new Table({
    width: { size: tw, type: WidthType.DXA }, columnWidths: cw,
    rows: [
      new TableRow({ tableHeader: true, children: headers.map((h,i) => new TableCell({
        borders, width: { size: cw[i], type: WidthType.DXA },
        shading: { fill: hf, type: ShadingType.CLEAR }, margins: cm,
        children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, color: ht, font: "Arial", size: 19 })] })]
      })) }),
      ...rows.map((row, ri) => {
        const isT = row[0]==="Total"||row[0]==="TOTAL";
        return new TableRow({ children: row.map((v,ci) => new TableCell({
          borders, width: { size: cw[ci], type: WidthType.DXA },
          shading: isT ? { fill: tf, type: ShadingType.CLEAR } : (ri%2===1 ? { fill: af, type: ShadingType.CLEAR } : undefined),
          margins: cm,
          children: [new Paragraph({ alignment: ci>0?AlignmentType.RIGHT:AlignmentType.LEFT,
            children: [new TextRun({ text: String(v), bold: isT, font: "Arial", size: 19 })] })]
        })) });
      })
    ]
  });
}

function kv(k,v) { return new Paragraph({ spacing:{after:80}, children:[new TextRun({text:k+": ",bold:true,font:"Arial",size:21}),new TextRun({text:v,font:"Arial",size:21})] }); }
function bul(t) { return new Paragraph({ numbering:{reference:"bullets",level:0}, spacing:{after:60}, children:[new TextRun({text:t,font:"Arial",size:21})] }); }
function p(t,o={}) { return new Paragraph({ spacing:{after:160}, children:[new TextRun({text:t,font:"Arial",size:21,...o})] }); }
function h1(t) { return new Paragraph({ heading:HeadingLevel.HEADING_1, spacing:{before:360,after:160}, children:[new TextRun({text:t,font:"Arial"})] }); }
function h2(t) { return new Paragraph({ heading:HeadingLevel.HEADING_2, spacing:{before:280,after:140}, children:[new TextRun({text:t,font:"Arial"})] }); }
function h3(t) { return new Paragraph({ heading:HeadingLevel.HEADING_3, spacing:{before:200,after:100}, children:[new TextRun({text:t,font:"Arial"})] }); }
function sp() { return new Paragraph({ spacing:{after:40}, children:[] }); }
function pb() { return new Paragraph({ children:[new PageBreak()] }); }

const doc = new Document({
  styles: {
    default: { document: { run: { font:"Arial", size:21 } } },
    paragraphStyles: [
      { id:"Heading1", name:"Heading 1", basedOn:"Normal", next:"Normal", quickFormat:true, run:{size:32,bold:true,font:"Arial",color:"1A1A1A"}, paragraph:{spacing:{before:360,after:200},outlineLevel:0} },
      { id:"Heading2", name:"Heading 2", basedOn:"Normal", next:"Normal", quickFormat:true, run:{size:26,bold:true,font:"Arial",color:"2E4057"}, paragraph:{spacing:{before:280,after:160},outlineLevel:1} },
      { id:"Heading3", name:"Heading 3", basedOn:"Normal", next:"Normal", quickFormat:true, run:{size:22,bold:true,font:"Arial",color:"444444"}, paragraph:{spacing:{before:200,after:120},outlineLevel:2} },
    ]
  },
  numbering: { config: [{ reference:"bullets", levels:[{ level:0, format:LevelFormat.BULLET, text:"\u2022", alignment:AlignmentType.LEFT, style:{paragraph:{indent:{left:720,hanging:360}}} }] }] },
  sections: [{
    properties: { page: { size:{width:12240,height:15840}, margin:{top:1200,right:1200,bottom:1200,left:1200} } },
    headers: { default: new Header({ children:[new Paragraph({ alignment:AlignmentType.RIGHT, children:[new TextRun({text:"Offline Campaign Plan: Mumbai & UP",font:"Arial",size:16,color:"999999",italics:true})] })] }) },
    footers: { default: new Footer({ children:[new Paragraph({ alignment:AlignmentType.CENTER, children:[new TextRun({text:"Page ",font:"Arial",size:16,color:"999999"}),new TextRun({children:[PageNumber.CURRENT],font:"Arial",size:16,color:"999999"})] })] }) },
    children: [

      // ========== OVERVIEW ==========
      h1("Overview"),
      p("Two offline campaigns for Mumbai and UP, each with a distinct objective, running on coordinated timelines."),
      p("Online campaigns launch around April 15 and are independent of both offline campaigns."),

      h2("Campaign 1 \u2014 Consumer Demand Experiment"),
      p("Test whether physical offline presence accelerates the journey from curiosity to booking. Track the full chain: offline exposure \u2192 G1 check \u2192 app install \u2192 booking \u2192 connection. This is a controlled experiment with matched test/control zones \u2014 not a scaling decision. Offline remains a hypothesis until causation is proven."),

      h2("Campaign 2 \u2014 CSP Confidence Play"),
      p("The revamped Partner App launches April 10. This launch should be accompanied by signals of a restart of CSP business momentum with Wiom. Consumer-facing messaging deployed across CSP serviceable areas so that when partners open the new app, they already see Wiom branding in their neighborhood. The materials say \u201cRecharge-wala Ghar ka Net\u201d \u2014 the timing and geography say \u201cWiom is investing heavily in your zone.\u201d"),
      p("Campaign 2 is not an experiment. No test/control needed. It is a one-time confidence signal timed to a product milestone."),

      // ========== 3 DECISIONS ==========
      pb(),
      h1("Three Decisions Needed"),

      h2("Decision 1: Timeline"),
      bul("Option A: Sequential \u2014 Campaign 2 on Apr 10, Campaign 1 follows Apr 23. All 321 CSPs get the confidence play."),
      bul("Option B: Simultaneous \u2014 both campaigns launch Apr 10 in separate cities. City selection in Decision 2."),

      h2("Decision 2: Campaign 1 cities (only if Decision 1 = Option B)"),
      bul("Option A: Mumbai, Agra, Lucknow, Prayagraj (original Wave 1 \u2014 66+66 grids, Rs 4.27L). 206 CSPs (64%) in these cities don\u2019t get the confidence play."),
      bul("Option B: Meerut, Bareilly, Gorakhpur, Muzaffarnagar (smaller cities \u2014 39+39 grids, Rs 1.93L). Frees up Mumbai for the confidence play. 274 CSPs (85%) covered."),

      h2("Decision 3: Campaign 2 materials"),
      bul("Option A: Sunpacks only \u2014 Rs 8.14L"),
      bul("Option B: Sunpacks + stickers \u2014 Rs 9.97L"),

      sp(),
      h3("Cost summary across decision combinations"),
      tbl(
        ["Decisions", "Camp 1", "Camp 2", "Total"],
        [
          ["1A + 3A (sequential, sunpacks)", "Rs 4.27L", "Rs 8.14L", "Rs 12.41L"],
          ["1A + 3B (sequential, sunpacks+stickers)", "Rs 4.27L", "Rs 9.97L", "Rs 14.24L"],
          ["1B + 2A + 3A (simult, big cities, sunpacks)", "Rs 4.27L", "Rs 3.35L", "Rs 7.62L"],
          ["1B + 2A + 3B (simult, big cities, sunpacks+stickers)", "Rs 4.27L", "Rs 4.11L", "Rs 8.38L"],
          ["1B + 2B + 3A (simult, small cities, sunpacks)", "Rs 1.93L", "Rs 6.58L", "Rs 8.51L"],
          ["1B + 2B + 3B (simult, small cities, sunpacks+stickers)", "Rs 1.93L", "Rs 8.06L", "Rs 9.99L"],
        ],
        [3600, 1600, 1600, 1600]
      ),
      p("Note: Campaign 2 cost changes across options because some cities shift between Campaign 1 and Campaign 2.", {italics:true, color:"666666"}),

      // ========== CAMPAIGN 1 DETAIL ==========
      pb(),
      h1("Campaign 1: Design"),
      kv("Status", "Wave 1 approved at Rs 4.27L. Subsequent waves gated on Wave 1 results."),
      kv("Cities", "Mumbai, Agra, Lucknow, Prayagraj (or Meerut, Bareilly, Gorakhpur, Muzaffarnagar if Decision 2B)"),
      kv("Design", "3 test zones + 3 matched control zones per city (one each of P1/P2/P3)"),
      bul("P1 (Blackout): sunpacks + flyers"),
      bul("P2 (High Digital): flyers only"),
      bul("P3 (Partner-Dense): flyers + stickers"),
      bul("Unique QR/UTM per city, zone type, and material"),

      h3("Wave 1 breakdown (Decision 2A: original cities)"),
      tbl(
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

      h3("Wave 1 breakdown (Decision 2B: smaller cities)"),
      tbl(
        ["City", "Deployed", "Control", "Sunpacks", "Flyers", "Stickers", "Cost"],
        [
          ["Meerut", "9", "9", "375", "9,750", "1,125", "Rs 43,020"],
          ["Bareilly", "12", "12", "440", "13,000", "1,320", "Rs 54,564"],
          ["Gorakhpur", "9", "9", "330", "8,532", "990", "Rs 37,732"],
          ["Muzaffarnagar", "9", "9", "282", "17,064", "846", "Rs 57,849"],
          ["Total", "39", "39", "1,427", "48,346", "4,281", "Rs 1,93,165"],
        ],
        [1800, 1100, 1100, 1200, 1200, 1100, 1340]
      ),

      h3("Pre-conditions"),
      bul("Every deployed grid confirmed serviceable \u2014 CSP can install within 72 hours. Remove grid if not."),
      bul("Booking expectation screen (\u201cYour technician will visit within 48-72 hours\u201d) live in app. Do not replicate the Delhi backlog problem in new markets."),
      bul("Test/control zones matched. No blanket deployment."),

      h3("Graduation criteria (locked)"),
      p("Offline graduates from experiment to channel only if ALL are met:"),
      bul("Statistically significant G1 lift (p<0.05) sustained over ~14 days"),
      bul("Directional signal that G1 \u2192 booking conversion is not weaker than baseline"),
      bul("No serviceability-driven brand damage"),
      bul("Early indication that offline exposure improves conversion vs control"),
      sp(),
      kv("Kill-switch", "Pause zone type if offline CAC > 3x digital CAC for 5+ consecutive days."),
      kv("Gating", "Wave 2 unlocks only if Wave 1 shows G1 lift at p<0.05 after 14 days. Wave 3 requires Wave 2 results."),

      // ========== CAMPAIGN 2 DETAIL ==========
      pb(),
      h1("Campaign 2: Design"),
      kv("Scope", ""),
      bul("22 towns: Mumbai + 21 UP towns"),
      bul("321 active CSPs"),
      bul("Deployment across each CSP\u2019s serviceable area (derived from actual serviceability data)"),
      bul("Materials: Sunpacks and stickers. No flyers, no billboards."),
      bul("Same consumer-facing creative as Delhi"),

      h3("Quantity approach"),
      p("Material quantities are driven by net serviceable area per city, not partner count. Pole density was calibrated per market type from Delhi actuals, adjusted for each town\u2019s urban infrastructure, and 25% deployment density applied \u2014 enough for a CSP to encounter Wiom branding multiple times in their daily routine without saturating the area. Net serviceable area accounts for overlap between CSPs sharing territory, measured from 68,148 actual serviceability points. Full methodology in Appendix."),

      h3("Campaign 2 cost options"),
      tbl(
        ["", "Units", "Cost"],
        [
          ["Option A: Sunpacks only", "22,612 sunpacks", "Rs 8.14L"],
          ["Option B: Sunpacks + Stickers", "22,612 sunpacks + 67,652 stickers", "Rs 9.97L"],
        ],
        [3200, 3800, 1840]
      ),
      p("Stickers add Rs 1.83L for 3x the unit volume \u2014 walls and shop fronts in the CSP\u2019s immediate vicinity. Sunpacks alone cover poles along main roads."),
      kv("Unit costs", "Sunpacks Rs 36, Stickers Rs 2.7."),
      kv("Success metric", "Qualitative \u2014 CSPs in deployed areas report noticing Wiom branding around the app launch, measured via field team feedback."),

      // ========== TIMELINES ==========
      pb(),
      h1("Timeline Details"),

      h2("Decision 1A: Sequential"),
      tbl(
        ["Date", "Event"],
        [
          ["Apr 10", "Campaign 2 deployed \u2014 all 22 towns, 321 CSPs. Partner App launch."],
          ["~Apr 15", "Online campaigns go live (Mumbai/UP)"],
          ["Apr 15-22", "Online baseline period"],
          ["Apr 23", "Campaign 1 Wave 1 goes live"],
          ["May 7", "Campaign 1 14-day checkpoint"],
        ],
        [1600, 7240]
      ),
      p("Campaign 2 materials have 7-10 day shelf life. By Apr 23, largely degraded. Campaign 1\u2019s test/control zones launch clean. All 321 CSPs get the confidence play."),

      h2("Decision 1B: Simultaneous"),
      tbl(
        ["Date", "Event"],
        [
          ["Apr 10", "Campaign 1 Wave 1 goes live in selected cities (Decision 2)"],
          ["Apr 10", "Campaign 2 deployed in remaining towns (excludes Campaign 1 cities). Partner App launch."],
          ["~Apr 15", "Online campaigns go live (Mumbai/UP)"],
          ["Apr 24", "Campaign 1 14-day checkpoint"],
        ],
        [1600, 7240]
      ),
      p("No city runs both campaigns. Avoids deployment logic conflicts across teams."),

      // ========== APPENDIX ==========
      pb(),
      h1("Appendix: Campaign 2 Quantity Calculation"),

      h3("Step 1: Calibrate pole density per market type"),
      p("Delhi used 213 sunpacks/sq km based on actual pole counts (~1 pole every 40m along roads, ~57% suitable for mounting). Calibrated for other markets:"),
      tbl(
        ["Market", "Est. road density", "Suitable poles/sq km", "Sticker walls (3x)"],
        [
          ["Mumbai suburbs", "~20 km/sq km", "250/sq km", "750/sq km"],
          ["Large UP (10+ CSPs)", "~14 km/sq km", "200/sq km", "600/sq km"],
          ["Medium UP (5-9 CSPs)", "~11 km/sq km", "170/sq km", "510/sq km"],
          ["Small UP (<5 CSPs)", "~9 km/sq km", "140/sq km", "420/sq km"],
        ],
        [2500, 2200, 2200, 1940]
      ),

      h3("Step 2: Apply 25% deployment density"),
      tbl(
        ["Market", "Sunpacks/sq km", "Stickers/sq km"],
        [["Mumbai","63","188"],["Large UP","50","150"],["Medium UP","43","128"],["Small UP","35","105"]],
        [3200, 2880, 2760]
      ),

      h3("Step 3: Net serviceable area per city"),
      p("68,148 actual serviceability points gridded into 200m \u00d7 200m cells, deduplicated per city."),

      h3("Step 4: Town-wise quantities"),
      tbl(
        ["City", "CSPs", "Overlap", "Net sqkm", "Sunpacks", "Stickers", "Opt A", "Opt B"],
        [
          ["Mumbai","166","90.5%","119.0","7,497","22,372","Rs 2,69,892","Rs 3,30,296"],
          ["Agra","18","69.6%","55.2","2,760","8,280","Rs 99,360","Rs 1,21,716"],
          ["Bareilly","12","83.6%","25.9","1,295","3,885","Rs 46,620","Rs 57,110"],
          ["Meerut","12","78.4%","22.2","1,110","3,330","Rs 39,960","Rs 48,951"],
          ["Muzaffarnagar","12","85.0%","23.7","1,185","3,555","Rs 42,660","Rs 52,258"],
          ["Prayagraj","12","68.4%","26.5","1,325","3,975","Rs 47,700","Rs 58,432"],
          ["Moradabad","11","83.6%","14.6","730","2,190","Rs 26,280","Rs 32,193"],
          ["Gorakhpur","11","72.3%","14.8","740","2,220","Rs 26,640","Rs 32,634"],
          ["Lucknow","10","67.5%","34.3","1,715","5,145","Rs 61,740","Rs 75,632"],
          ["Mathura","10","71.0%","14.0","602","1,792","Rs 21,672","Rs 26,510"],
          ["Modinagar","9","60.2%","11.4","490","1,459","Rs 17,640","Rs 21,579"],
          ["Bijnor","9","81.9%","14.3","615","1,830","Rs 22,140","Rs 27,081"],
          ["Hapur","6","86.1%","7.4","318","947","Rs 11,448","Rs 14,005"],
          ["Firozabad","5","89.9%","8.9","383","1,139","Rs 13,788","Rs 16,863"],
          ["Aligarh","4","78.6%","5.5","236","704","Rs 8,496","Rs 10,397"],
          ["Baraut","3","79.8%","8.1","284","850","Rs 10,224","Rs 12,519"],
          ["Budaun","3","77.0%","8.4","294","882","Rs 10,584","Rs 12,965"],
          ["Shikohabad","3","59.6%","9.7","340","1,018","Rs 12,240","Rs 14,989"],
          ["Shamli","2","80.5%","9.6","336","1,008","Rs 12,096","Rs 14,818"],
          ["Hathras","1","72.4%","3.6","126","378","Rs 4,536","Rs 5,557"],
          ["Saharanpur","1","85.7%","1.4","49","147","Rs 1,764","Rs 2,161"],
          ["Sakoti","1","71.7%","5.2","182","546","Rs 6,552","Rs 8,026"],
          ["TOTAL","321","","443.7","22,612","67,652","Rs 8,14,032","Rs 9,96,692"],
        ],
        [1400, 650, 900, 950, 1000, 1000, 1230, 1230]
      ),

      h3("Data sources"),
      bul("CSP locations: Google My Maps, 22 towns"),
      bul("Serviceability: Kepler.gl dataset, 68,148 service points"),
      bul("Overlap: Grid-based (200m cells) deduplication per city"),
      bul("Unit costs: Sunpacks Rs 36 (Mumbai/UP), Stickers Rs 2.7"),
      bul("Pole density: Delhi actual (213/sq km), scaled by road density per market type"),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("C:\\Users\\gunee\\Downloads\\claude code\\April_Mumbai_UP_v3_human.docx", buffer);
  console.log("Human doc saved.");
});
