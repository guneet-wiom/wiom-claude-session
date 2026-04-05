# Data Dump for Mumbai/UP Offline Analysis

## Source 1: Smit's Plan Doc (Google Doc)
- 15 cities: Mumbai, Agra, Lucknow, Bareilly, Muzaffarnagar, Prayagraj, Gorakhpur, Moradabad, Bijnor, Mathura, Firozabad, Aligarh, Meerut, Modinagar, Hapur
- Total serviceable grids: 385 (>20% splitter coverage)
- Grid = 1 sq km each
- Splitter buffer radius: Mumbai 25m, Lucknow/Gorakhpur 100m, Other UP 60m
- Serviceability: >20% coverage = serviceable
- Zone split: equal 33% each P1/P2/P3
- Material formulas: Sunpacks (P1) = poles/4 * 1.25, Flyers P1/P3 = HH * 20% * 1.25, Flyers P2 = HH * 25% * 1.25, Stickers P3 = 3x sunpack qty
- Total cost: Rs 21.86 lakhs

### City Input Parameters
| City | Pole Density | HH Density | Serviceable Grids |
|------|-------------|-----------|-------------------|
| Mumbai | 700 | 8,500 | 57 |
| Agra | 450 | 5,000 | 52 |
| Lucknow | 400 | 4,500 | 52 |
| Prayagraj | 400 | 5,000 | 54 |
| Meerut | 400 | 4,000 | 20 |
| Bareilly | 350 | 4,000 | 30 |
| Gorakhpur | 350 | 3,500 | 25 |
| Moradabad | 350 | 4,000 | 12 |
| Aligarh | 350 | 6,000 | 6 |
| Mathura | 350 | 4,500 | 16 |
| Firozabad | 300 | 4,500 | 18 |
| Muzaffarnagar | 300 | 7,000 | 22 |
| Hapur | 300 | 4,000 | 7 |
| Modinagar | 300 | 3,000 | 2 |
| Bijnor | 250 | 4,000 | 12 |

### Cost Rates
| Component | UP Cities | Mumbai |
|-----------|----------|--------|
| Sunpack Print | Rs 23.50 | Rs 27.00 |
| Sunpack Install | Rs 15.00 | Rs 18.00 |
| Flyer Print | Rs 0.62 | Rs 0.62 |
| Flyer Dist | Rs 2.00 | Rs 1.50 |
| Sticker Print | Rs 0.70 | Rs 0.70 |
| Sticker Dist | Rs 2.00 | Rs 1.50 |

### Cost per city (from sheet)
| City | P1 Grids | P2 Grids | P3 Grids | Grand Total |
|------|----------|----------|----------|-------------|
| Mumbai | 19 | 19 | 19 | 4,92,636 |
| Agra | 18 | 17 | 17 | 3,01,025 |
| Prayagraj | 18 | 18 | 18 | 2,96,438 |
| Lucknow | 18 | 17 | 17 | 2,69,634 |
| Muzaffarnagar | 8 | 7 | 7 | 1,43,084 |
| Bareilly | 10 | 10 | 10 | 1,36,128 |
| Gorakhpur | 9 | 8 | 8 | 1,06,869 |
| Meerut | 7 | 7 | 6 | 96,748 |
| Firozabad | 6 | 6 | 6 | 83,672 |
| Mathura | 6 | 5 | 5 | 80,530 |
| Moradabad | 4 | 4 | 4 | 54,465 |
| Bijnor | 4 | 4 | 4 | 48,605 |
| Aligarh | 2 | 2 | 2 | 35,748 |
| Hapur | 3 | 2 | 2 | 31,986 |
| Modinagar | 1 | 1 | 0 | 8,042 |
| TOTAL | 133 | 127 | 125 | 21,85,610 |

## Source 2: Delhi Zone Performance (4 days: Mar 22-25)

### Zone Type Comparison (Phase A)
| Zone | Spend | QR Scans | G1 Lift (D vs C) | Incr G1 | Cost/Incr G1 | G1 p-value | G1 Sig | Booking Lift (D vs C) | Incr Bookings | Booking p-value |
|------|-------|----------|-----------------|---------|--------------|-----------|--------|----------------------|---------------|----------------|
| P1 | 1,51,170 | 221 | 30% | 63 | 2,416 | 0.116 | Not Sig | 42% | 2.00 | 0.282 Not Sig |
| P2 | 89,040 | 201 | 33% | 172 | 519 | 0.106 | Not Sig | 24% | 3.25 | 0.214 Not Sig |
| P3 | 87,460 | 32 | 72% | 512 | 171 | 0.007 | Highly Sig | 1% | 0.25 | 0.484 Not Sig |

### Incremental Comparison (IC sheet)
#### G1 Checks
| Zone | Pre-deploy 5d avg | Post-deploy avg | Delta | Incr gain (vs control) |
|------|------------------|----------------|-------|----------------------|
| P1 Control | 126 | 158 | +25% | — |
| P1 Test | 53 | 82 | +55% | 30% |
| P2 Control | 60 | 101 | +67% | — |
| P2 Test | 128 | 257 | +100% | 33% |
| P3 Control | 108 | 118 | +9% | — |
| P3 Test | 179 | 323 | +81% | 72% |

#### Bookings
| Zone | Pre-deploy 5d avg | Post-deploy avg | Delta | Incr gain (vs control) |
|------|------------------|----------------|-------|----------------------|
| P1 Control | 5.40 | 5 | -17% | — |
| P1 Test | 1.20 | 2 | +25% | 42% |
| P2 Control | 2.40 | 2 | -6% | — |
| P2 Test | 3.40 | 4 | +18% | 24% |
| P3 Control | 2.40 | 2 | -6% | — |
| P3 Test | 4.20 | 4 | -5% | 1% |

### Daily Summary
| Date | Booking Lift (D vs C) | G1 Lift (D vs C) |
|------|----------------------|-----------------|
| Mar 22 | -2.45% | 30.33% |
| Mar 23 | -8.69% | 94.44% |
| Mar 24 | 40.33% | 55.83% |
| Mar 25 | 49.69% | 43.76% |

## Source 3: User's Answers
- Budget: uncapped
- Timeline: immediately
- TAM data: use Smit's numbers
- Costs: use Smit's doc
- Zone maps: starting from scratch
- Control zones: Plan B only (Plan A = full city, no controls)
