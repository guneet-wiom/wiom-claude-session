# Offline Marketing — Delhi Learnings & Mumbai/UP Planning

## Purpose
This document presents Delhi offline campaign data and two cost estimate scenarios for Mumbai/UP expansion. It requires decisions on 3 questions before the team can proceed.

## Document Structure
- Section 1: Delhi raw data (4 days, Phase A)
- Section 2: What the data can and cannot tell us yet
- Section 3: 3 decision questions
- Section 4: Two cost estimate scenarios for Mumbai/UP

---

## 1. Delhi Offline Performance Data

### Experiment Design
- **Market:** Delhi only
- **Duration:** Phase A, Mar 22–25 (4 days of post-deployment data)
- **Zone size:** ~15 sq km each
- **Design:** 3 zone types, each with 1 test zone + 1 matched control zone (no materials)
- **Phase B launched Mar 27:** adds 3 more test+control pairs (1 per type), doubling data collection rate

### Zone Type Definitions
| Zone Type | Selection Criteria | Materials Deployed |
|-----------|-------------------|-------------------|
| P1 (Blackout) | Wiom infra exists, low digital ad exposure | Sunpacks (pole signage) + QR flyers |
| P2 (High Digital) | High existing digital ad engagement | QR flyers only |
| P3 (Partner-Dense) | High technician/partner activity | General stickers + QR flyers |

### G1 Check Performance by Zone Type

G1 check = first location capture event, assigns user to a zone. Primary metric.

| Zone Type | Test Zone G1 (pre-deploy 5d avg) | Test Zone G1 (post-deploy avg) | Control Zone G1 (pre-deploy 5d avg) | Control Zone G1 (post-deploy avg) | G1 Lift (Test vs Control) | Incremental G1 Checks (4 days) | p-value | Statistically Significant |
|-----------|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| P3 (Partner-Dense) | 179 | 323 | 108 | 118 | +72% | 512 | 0.007 | Not conclusive — only 4 data points with 1 zone per type. p-value may reflect pseudoreplication. |
| P2 (High Digital) | 128 | 257 | 60 | 101 | +33% | 172 | 0.106 | No |
| P1 (Blackout) | 53 | 82 | 126 | 158 | +30% | 63 | 0.116 | No |

**Important notes on this data:**
- None of these results are statistically significant with sufficient rigor. With 1 test zone and 1 control zone per type and 4 daily data points, we do not have enough observations for confident conclusions.
- P1 test zone had a much lower baseline (53) than its control (126). In absolute terms, P1 test gained +29 G1 checks while P1 control gained +32. The +30% lift is a function of different base sizes, not necessarily a real treatment effect.
- Control zones grew at very different rates: P3 control +9%, P1 control +25%, P2 control +67%. This suggests zones may not be perfectly comparable.
- Phase B (started Mar 27) adds a second zone per type, which will help address these limitations.

### QR Scan Data
| Zone Type | QR Scans (4 days) |
|-----------|:-:|
| P1 | 221 |
| P2 | 201 |
| P3 | 32 |

P3 had the lowest QR engagement but the highest G1 lift. This pattern is not yet statistically significant and could be coincidence. If it holds with more data, it would suggest P3's impact operates through a non-QR channel (brand awareness, partner conversations) rather than direct scan response.

### Daily G1 Check Data (All Zone Types Combined)

| Date | Test Zones Total G1 | Control Zones Total G1 | G1 Lift (Deployed vs Control) | Stat Sig? |
|------|:-:|:-:|:-:|:-:|
| Mar 22 | 587 | 391 | +30.33% | No |
| Mar 23 | 786 | 365 | +94.44% | No |
| Mar 24 | 680 | 392 | +55.83% | No |
| Mar 25 | 595 | 358 | +43.76% | No |

4 daily data points are insufficient to establish a trend. The lift values fluctuate significantly.

### Booking Performance

| Zone Type | Test Bookings (pre-deploy 5d avg) | Test Bookings (post-deploy avg) | Booking Lift (Test vs Control) | Incremental Bookings/day | p-value | Stat Sig? |
|-----------|:-:|:-:|:-:|:-:|:-:|:-:|
| P1 | 1.20 | 2.00 | +42% | +0.8 | 0.282 | No |
| P2 | 3.40 | 4.00 | +24% | +0.6 | 0.214 | No |
| P3 | 4.20 | 4.00 | +1% | +0.06 | 0.484 | No |

**Booking data is not actionable.** Daily bookings per zone are 0–8. At this volume, normal day-to-day randomness creates 50–100% swings. A single extra booking changes the lift by 20–50 percentage points. No zone type has shown statistically meaningful booking lift. Bookings are low-frequency events compared to G1 checks (50–300/day/zone) and need substantially more daily data points (estimated 21–28 days) to produce a reliable signal.

### Spend Data
Spend figures per zone type (P1: Rs 1,51,170 | P2: Rs 89,040 | P3: Rs 87,460) are in the tracker but we have not been able to reconcile them against planned quantities and unit costs. Cost-per-incremental calculations are therefore not included in this document. This needs to be resolved before cost efficiency comparisons can be made.

---

## 2. What the Data Can and Cannot Tell Us

### What 4 days of data with 1 zone per type CAN show
- Directional patterns (which zone type shows the largest raw effect)
- Whether the experiment design is working (are control zones behaving differently from test zones)
- Whether any obvious failures exist (e.g., zero G1 lift, materials not deployed)

### What it CANNOT show (need more data points)
| Question | Why Not Yet | Estimated Data Needed |
|----------|-----------|---------------------|
| Which zone type reliably drives G1 checks? | 4 data points insufficient for statistical significance. Results could be noise. | ~14–21 daily observations. Phase B (started Mar 27) doubles data collection. |
| Does G1 lift convert to bookings? | Bookings are rare events (0–8/day/zone). Signal drowned by noise. | ~21–28 daily observations for bookings to accumulate volume. |
| Is the G1 effect sustained or novelty? | G1 lift ranged from +30% to +94% across 4 days. Cannot distinguish trend from variance with 4 points. | 14+ daily observations to see if lift stabilizes. |
| Which zone type is most cost-efficient? | Spend figures not reconciled. Even with correct spend, booking-based efficiency needs reliable booking data first. | Verified spend data + reliable booking signal. |

### Estimated Timeline to Statistical Confidence
| Metric | With Phase A only (1 zone/type) | With Phase B (2 zones/type, from Mar 27) |
|--------|:-:|:-:|
| G1 lift by zone type | Apr 8–12 | Apr 4–8 |
| Booking lift by zone type | Apr 15–20 | Apr 10–15 |

---

## 3. Questions Requiring Decision

### Q1. What is the objective for Mumbai/UP — run pilots for learning, or repeat what is successful in Delhi?

This is the most important question. It determines zone mix, measurement design, budget, and timeline.

| Dimension | Run Pilots for Learning | Repeat What Works in Delhi |
|-----------|------------------------|---------------------------|
| Assumption | Delhi results may not transfer to new markets. Need to test. | Zone types showing results in Delhi will work elsewhere. Scale them. |
| Zone mix | All zone types with matched controls | Only zone types showing results in Delhi |
| Measurement | Test vs control (can prove causation) | Pre/post comparison (lighter measurement) |
| Cost estimate | Rs 7.43 lakhs (targeted zones, 12 cities) | Rs 21.88 lakhs (full coverage, 15 cities) |

**Timing is a separate question:** Both options can be deployed immediately (in parallel with Delhi Phase B) or after Delhi reaches statistical significance (approx. Apr 10–15). Deploying now means running two experiments in parallel. Waiting means 2–3 weeks delay but higher confidence in zone type selection.

### Q2. Should we wait for Delhi to reach statistical significance before launching Mumbai/UP?

Current status: Day 6 of Phase A (started Mar 22). Phase B started Mar 27, doubling data collection rate.

- **G1 significance estimated:** Apr 4–8
- **Booking significance estimated:** Apr 10–15
- **Trade-off:** Waiting loses 2–3 weeks. Moving now commits budget before Delhi results are proven.

### Q3. For Mumbai/UP, should we plan for all 15 cities or prioritize?

Top 4 cities (Mumbai, Agra, Lucknow, Prayagraj) = 56% of serviceable grids, 62% of total cost. Several tail cities have 2–7 serviceable grids where operational overhead may exceed deployment value.

---

## 4. Mumbai/UP Cost Estimates

These are planning estimates for budget visibility, not recommendations. Final plan depends on answers to the questions above.

### Context
- **Cities:** Mumbai + 14 UP cities (Agra, Lucknow, Bareilly, Muzaffarnagar, Prayagraj, Gorakhpur, Moradabad, Bijnor, Mathura, Firozabad, Aligarh, Meerut, Modinagar, Hapur)
- **Serviceable grids:** 385 total across 15 cities (>20% splitter infrastructure coverage). Each grid = 1 sq km.
- **Material formulas:** Delhi-validated. Sunpacks = pole_density/4 × 1.25 buffer. Flyers = HH_density × coverage% × 1.25 buffer. Stickers = 3× sunpack qty.
- **Unit costs:** Vendor quotes. UP: sunpack Rs 38.50 (print 23.50 + install 15), flyer Rs 2.62 (print 0.62 + dist 2.00), sticker Rs 2.70 (print 0.70 + dist 2.00). Mumbai: sunpack Rs 45 (27+18), flyer Rs 2.12 (0.62+1.50), sticker Rs 2.20 (0.70+1.50).

### Scenario A — Full City Coverage

Deploy across all 385 serviceable grids in 15 cities. No control zones. Measurement via pre/post comparison and QR tracking.

| Wave | Cities | Grids | Cost (Rs) |
|------|--------|:-----:|----------:|
| Wave 1 | Mumbai, Agra, Lucknow, Prayagraj | 215 | 13,60,421 |
| Wave 2 | Meerut, Bareilly, Gorakhpur, Muzaffarnagar, Firozabad | 115 | 5,67,259 |
| Wave 3 | Mathura, Moradabad, Bijnor, Aligarh, Hapur, Modinagar | 55 | 2,59,938 |
| **Total** | **15 cities** | **385** | **21,87,618** |

Materials: 17,492 sunpacks + 5,43,715 flyers + 49,797 stickers.

### Scenario B — Targeted Zones with Controls

Deploy 3 zones per city (1 each P1, P2, P3) + 3 matched control zones. 12 cities (Aligarh, Hapur, Modinagar excluded — insufficient grids for test+control design). Can scale to Scenario A after validation.

| Wave | Cities | Deployed Grids | Cost (Rs) |
|------|--------|:-:|----------:|
| Wave 1 | Mumbai, Agra, Lucknow, Prayagraj | 66 | 4,27,063 |
| Wave 2 | Meerut, Bareilly, Gorakhpur, Muzaffarnagar | 39 | 1,93,165 |
| Wave 3 | Firozabad, Mathura, Moradabad, Bijnor | 27 | 1,22,975 |
| **Total** | **12 cities** | **132 (+132 control)** | **7,43,203** |

Materials: 5,795 sunpacks + 1,86,895 flyers + 17,385 stickers.

### Cost Comparison

| | Scenario A | Scenario B | Scenario B Wave 1 only |
|---|:-:|:-:|:-:|
| Total cost | Rs 21.88 lakhs | Rs 7.43 lakhs | Rs 4.27 lakhs |
| Grids deployed | 385 | 132 | 66 |
| Can prove causation | No | Yes | Yes |
| Can scale up later | — | Yes | Yes |

### City-Wise Cost Detail (Scenario A)

| City | Serviceable Grids | P1 Grids | P2 Grids | P3 Grids | Total Cost (Rs) |
|------|:-:|:-:|:-:|:-:|--:|
| Mumbai | 57 | 19 | 19 | 19 | 4,92,922 |
| Agra | 52 | 18 | 17 | 17 | 3,01,370 |
| Prayagraj | 54 | 18 | 18 | 18 | 2,96,461 |
| Lucknow | 52 | 18 | 17 | 17 | 2,69,668 |
| Muzaffarnagar | 22 | 8 | 7 | 7 | 1,43,185 |
| Bareilly | 30 | 10 | 10 | 10 | 1,36,410 |
| Gorakhpur | 25 | 9 | 8 | 8 | 1,07,146 |
| Meerut | 20 | 7 | 7 | 6 | 96,748 |
| Firozabad | 18 | 6 | 6 | 6 | 83,770 |
| Mathura | 16 | 6 | 5 | 5 | 80,719 |
| Moradabad | 12 | 4 | 4 | 4 | 54,564 |
| Bijnor | 12 | 4 | 4 | 4 | 48,786 |
| Aligarh | 6 | 2 | 2 | 2 | 35,797 |
| Hapur | 7 | 3 | 2 | 2 | 32,030 |
| Modinagar | 2 | 1 | 1 | 0 | 8,042 |
| **Total** | **385** | **133** | **127** | **125** | **21,87,618** |

---

## Source Documents
- Delhi zone performance tracker: https://docs.google.com/spreadsheets/d/1GJc1VCFy4p5UdiHuDnX3B8BJD8cNxqMaY8s80nEmL80/edit
- Mumbai/UP material estimation doc: https://docs.google.com/document/d/17NUk12uZTBvefmzIUbmswOlLHst8wI-eEL5mKXTRPL0/edit
- Mumbai/UP cost sheet: https://docs.google.com/spreadsheets/d/1Z6lvVldEsC8E9719boQc9tjXB35t8wa30__v6lBJORY/edit
- Delhi offline plan v3: https://docs.google.com/document/d/1hNZv9YI_wLAOGLZdfdKMNzdwfP4kYpFy/edit
