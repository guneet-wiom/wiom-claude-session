import math

# ============================================================
# INPUT DATA
# ============================================================
cities = {
    "Mumbai":        {"pole": 700, "hh": 8500, "grids": 57, "p1": 19, "p2": 19, "p3": 19, "rate": "mumbai"},
    "Agra":          {"pole": 450, "hh": 5000, "grids": 52, "p1": 18, "p2": 17, "p3": 17, "rate": "up"},
    "Prayagraj":     {"pole": 400, "hh": 5000, "grids": 54, "p1": 18, "p2": 18, "p3": 18, "rate": "up"},
    "Lucknow":       {"pole": 400, "hh": 4500, "grids": 52, "p1": 18, "p2": 17, "p3": 17, "rate": "up"},
    "Muzaffarnagar": {"pole": 300, "hh": 7000, "grids": 22, "p1": 8, "p2": 7,  "p3": 7,  "rate": "up"},
    "Bareilly":      {"pole": 350, "hh": 4000, "grids": 30, "p1": 10, "p2": 10, "p3": 10, "rate": "up"},
    "Gorakhpur":     {"pole": 350, "hh": 3500, "grids": 25, "p1": 9, "p2": 8,  "p3": 8,  "rate": "up"},
    "Meerut":        {"pole": 400, "hh": 4000, "grids": 20, "p1": 7, "p2": 7,  "p3": 6,  "rate": "up"},
    "Firozabad":     {"pole": 300, "hh": 4500, "grids": 18, "p1": 6, "p2": 6,  "p3": 6,  "rate": "up"},
    "Mathura":       {"pole": 350, "hh": 4500, "grids": 16, "p1": 6, "p2": 5,  "p3": 5,  "rate": "up"},
    "Moradabad":     {"pole": 350, "hh": 4000, "grids": 12, "p1": 4, "p2": 4,  "p3": 4,  "rate": "up"},
    "Bijnor":        {"pole": 250, "hh": 4000, "grids": 12, "p1": 4, "p2": 4,  "p3": 4,  "rate": "up"},
    "Aligarh":       {"pole": 350, "hh": 6000, "grids": 6,  "p1": 2, "p2": 2,  "p3": 2,  "rate": "up"},
    "Hapur":         {"pole": 300, "hh": 4000, "grids": 7,  "p1": 3, "p2": 2,  "p3": 2,  "rate": "up"},
    "Modinagar":     {"pole": 300, "hh": 3000, "grids": 2,  "p1": 1, "p2": 1,  "p3": 0,  "rate": "up"},
}

rates = {
    "mumbai": {"sunpack_print": 27.00, "sunpack_install": 18.00, "flyer_print": 0.62, "flyer_dist": 1.50, "sticker_print": 0.70, "sticker_dist": 1.50},
    "up":     {"sunpack_print": 23.50, "sunpack_install": 15.00, "flyer_print": 0.62, "flyer_dist": 2.00, "sticker_print": 0.70, "sticker_dist": 2.00},
}

doc_plan_a = {
    "Mumbai":        {"sunpacks": 4161, "flyers": 131233, "stickers": 12483, "sunpack_cost": 187245, "flyer_cost": 278214, "sticker_cost": 27463, "total": 492922},
    "Agra":          {"sunpacks": 2538, "flyers": 70321,  "stickers": 7191,  "sunpack_cost": 97713,  "flyer_cost": 184241, "sticker_cost": 19416, "total": 301370},
    "Prayagraj":     {"sunpacks": 2250, "flyers": 73134,  "stickers": 6750,  "sunpack_cost": 86625,  "flyer_cost": 191611, "sticker_cost": 18225, "total": 296461},
    "Lucknow":       {"sunpacks": 2250, "flyers": 63294,  "stickers": 6375,  "sunpack_cost": 86625,  "flyer_cost": 165830, "sticker_cost": 17212, "total": 269668},
    "Muzaffarnagar": {"sunpacks": 752,  "flyers": 41566,  "stickers": 1974,  "sunpack_cost": 28952,  "flyer_cost": 108903, "sticker_cost": 5330,  "total": 143185},
    "Bareilly":      {"sunpacks": 1100, "flyers": 32500,  "stickers": 3300,  "sunpack_cost": 42350,  "flyer_cost": 85150,  "sticker_cost": 8910,  "total": 136410},
    "Gorakhpur":     {"sunpacks": 990,  "flyers": 23627,  "stickers": 2640,  "sunpack_cost": 38115,  "flyer_cost": 61903,  "sticker_cost": 7128,  "total": 107146},
    "Meerut":        {"sunpacks": 875,  "flyers": 21750,  "stickers": 2250,  "sunpack_cost": 33688,  "flyer_cost": 56985,  "sticker_cost": 6075,  "total": 96748},
    "Firozabad":     {"sunpacks": 564,  "flyers": 21942,  "stickers": 1692,  "sunpack_cost": 21714,  "flyer_cost": 57488,  "sticker_cost": 4568,  "total": 83770},
    "Mathura":       {"sunpacks": 660,  "flyers": 19410,  "stickers": 1650,  "sunpack_cost": 25410,  "flyer_cost": 50854,  "sticker_cost": 4455,  "total": 80719},
    "Moradabad":     {"sunpacks": 440,  "flyers": 13000,  "stickers": 1320,  "sunpack_cost": 16940,  "flyer_cost": 34060,  "sticker_cost": 3564,  "total": 54564},
    "Bijnor":        {"sunpacks": 316,  "flyers": 13000,  "stickers": 948,   "sunpack_cost": 12166,  "flyer_cost": 34060,  "sticker_cost": 2560,  "total": 48786},
    "Aligarh":       {"sunpacks": 220,  "flyers": 9750,   "stickers": 660,   "sunpack_cost": 8470,   "flyer_cost": 25545,  "sticker_cost": 1782,  "total": 35797},
    "Hapur":         {"sunpacks": 282,  "flyers": 7500,   "stickers": 564,   "sunpack_cost": 10857,  "flyer_cost": 19650,  "sticker_cost": 1523,  "total": 32030},
    "Modinagar":     {"sunpacks": 94,   "flyers": 1688,   "stickers": 0,     "sunpack_cost": 3619,   "flyer_cost": 4423,   "sticker_cost": 0,     "total": 8042},
}

doc_plan_a_totals = {"sunpacks": 17492, "flyers": 543715, "stickers": 49797, "sunpack_cost": 700489, "flyer_cost": 1358917, "sticker_cost": 128211, "total": 2187616}

plan_b_zones = {
    "Mumbai": 7, "Agra": 5, "Prayagraj": 5, "Lucknow": 5,
    "Muzaffarnagar": 3, "Bareilly": 4, "Gorakhpur": 3,
    "Meerut": 3, "Firozabad": 3, "Mathura": 2, "Moradabad": 2, "Bijnor": 2,
}

doc_plan_b = {
    "Mumbai":        {"sunpacks": 1533, "flyers": 48349, "stickers": 4599, "sunpack_cost": 68985,  "flyer_cost": 102500, "sticker_cost": 10118, "total": 181603},
    "Agra":          {"sunpacks": 705,  "flyers": 20315, "stickers": 2115, "sunpack_cost": 27142,  "flyer_cost": 53225,  "sticker_cost": 5710,  "total": 86078},
    "Prayagraj":     {"sunpacks": 625,  "flyers": 20315, "stickers": 1875, "sunpack_cost": 24062,  "flyer_cost": 53225,  "sticker_cost": 5062,  "total": 82350},
    "Lucknow":       {"sunpacks": 625,  "flyers": 18285, "stickers": 1875, "sunpack_cost": 24062,  "flyer_cost": 47907,  "sticker_cost": 5062,  "total": 77032},
    "Muzaffarnagar": {"sunpacks": 282,  "flyers": 17064, "stickers": 846,  "sunpack_cost": 10857,  "flyer_cost": 44708,  "sticker_cost": 2284,  "total": 57849},
    "Bareilly":      {"sunpacks": 440,  "flyers": 13000, "stickers": 1320, "sunpack_cost": 16940,  "flyer_cost": 34060,  "sticker_cost": 3564,  "total": 54564},
    "Gorakhpur":     {"sunpacks": 330,  "flyers": 8532,  "stickers": 990,  "sunpack_cost": 12705,  "flyer_cost": 22354,  "sticker_cost": 2673,  "total": 37732},
    "Meerut":        {"sunpacks": 375,  "flyers": 9750,  "stickers": 1125, "sunpack_cost": 14438,  "flyer_cost": 25545,  "sticker_cost": 3038,  "total": 43020},
    "Firozabad":     {"sunpacks": 282,  "flyers": 10971, "stickers": 846,  "sunpack_cost": 10857,  "flyer_cost": 28744,  "sticker_cost": 2284,  "total": 41885},
    "Mathura":       {"sunpacks": 220,  "flyers": 7314,  "stickers": 660,  "sunpack_cost": 8470,   "flyer_cost": 19163,  "sticker_cost": 1782,  "total": 29415},
    "Moradabad":     {"sunpacks": 220,  "flyers": 6500,  "stickers": 660,  "sunpack_cost": 8470,   "flyer_cost": 17030,  "sticker_cost": 1782,  "total": 27282},
    "Bijnor":        {"sunpacks": 158,  "flyers": 6500,  "stickers": 474,  "sunpack_cost": 6083,   "flyer_cost": 17030,  "sticker_cost": 1280,  "total": 24393},
}

doc_plan_b_totals = {"sunpacks": 5795, "flyers": 186895, "stickers": 17385, "sunpack_cost": 233071, "flyer_cost": 465491, "sticker_cost": 44639, "total": 743202}

discrepancies = []

def check(city, field, expected, actual, plan="A"):
    if expected != actual:
        pct = abs(expected - actual) / max(abs(expected), 1) * 100
        discrepancies.append({
            "plan": plan, "city": city, "field": field,
            "expected": expected, "actual": actual, "pct_error": round(pct, 2)
        })

def sunpack_per_grid(pole_density):
    return math.ceil(pole_density / 4 * 1.25)

def flyer_p1_per_grid(hh):
    return math.ceil(hh * 0.20 * 1.25)

def flyer_p2_per_grid(hh):
    return math.ceil(hh * 0.25 * 1.25)

def flyer_p3_per_grid(hh):
    return math.ceil(hh * 0.20 * 1.25)

# ============================================================
# PLAN A: MATERIAL QUANTITIES
# ============================================================
print("=" * 80)
print("PLAN A: MATERIAL QUANTITY VERIFICATION")
print("=" * 80)

calc_totals_a = {"sunpacks": 0, "flyers": 0, "stickers": 0}

for city, d in cities.items():
    spg = sunpack_per_grid(d["pole"])
    calc_sunpacks = spg * d["p1"]
    fp1 = flyer_p1_per_grid(d["hh"])
    fp2 = flyer_p2_per_grid(d["hh"])
    fp3 = flyer_p3_per_grid(d["hh"])
    calc_flyers = fp1 * d["p1"] + fp2 * d["p2"] + fp3 * d["p3"]
    calc_stickers = 3 * spg * d["p3"]

    doc = doc_plan_a[city]

    print(f"\n{city}: pole={d['pole']}, hh={d['hh']}, P1={d['p1']}, P2={d['p2']}, P3={d['p3']}")
    print(f"  spg={spg}, fp1={fp1}, fp2={fp2}, fp3={fp3}")
    print(f"  Sunpacks: calc={calc_sunpacks}, doc={doc['sunpacks']} {'OK' if calc_sunpacks == doc['sunpacks'] else 'MISMATCH'}")
    print(f"  Flyers:   calc={calc_flyers}, doc={doc['flyers']} {'OK' if calc_flyers == doc['flyers'] else 'MISMATCH'}")
    print(f"  Stickers: calc={calc_stickers}, doc={doc['stickers']} {'OK' if calc_stickers == doc['stickers'] else 'MISMATCH'}")

    check(city, "Sunpacks", calc_sunpacks, doc["sunpacks"], "A")
    check(city, "Flyers", calc_flyers, doc["flyers"], "A")
    check(city, "Stickers", calc_stickers, doc["stickers"], "A")

    calc_totals_a["sunpacks"] += calc_sunpacks
    calc_totals_a["flyers"] += calc_flyers
    calc_totals_a["stickers"] += calc_stickers

# Check totals
print(f"\nTOTAL Sunpacks: calc={calc_totals_a['sunpacks']}, doc={doc_plan_a_totals['sunpacks']}")
print(f"TOTAL Flyers: calc={calc_totals_a['flyers']}, doc={doc_plan_a_totals['flyers']}")
print(f"TOTAL Stickers: calc={calc_totals_a['stickers']}, doc={doc_plan_a_totals['stickers']}")
check("TOTAL", "Sunpacks", calc_totals_a["sunpacks"], doc_plan_a_totals["sunpacks"], "A")
check("TOTAL", "Flyers", calc_totals_a["flyers"], doc_plan_a_totals["flyers"], "A")
check("TOTAL", "Stickers", calc_totals_a["stickers"], doc_plan_a_totals["stickers"], "A")

# Verify sum of rows = stated total
sum_doc_s = sum(doc_plan_a[c]["sunpacks"] for c in cities)
sum_doc_f = sum(doc_plan_a[c]["flyers"] for c in cities)
sum_doc_st = sum(doc_plan_a[c]["stickers"] for c in cities)
print(f"\nRow sums: sunpacks={sum_doc_s}(stated:{doc_plan_a_totals['sunpacks']}), flyers={sum_doc_f}(stated:{doc_plan_a_totals['flyers']}), stickers={sum_doc_st}(stated:{doc_plan_a_totals['stickers']})")

# ============================================================
# PLAN A: COSTS
# ============================================================
print("\n" + "=" * 80)
print("PLAN A: COST VERIFICATION")
print("=" * 80)

calc_cost_totals_a = {"sunpack_cost": 0, "flyer_cost": 0, "sticker_cost": 0, "total": 0}

for city, d in cities.items():
    r = rates[d["rate"]]
    doc = doc_plan_a[city]
    sunpack_rate = r["sunpack_print"] + r["sunpack_install"]
    flyer_rate = r["flyer_print"] + r["flyer_dist"]
    sticker_rate = r["sticker_print"] + r["sticker_dist"]

    exact_sc = doc["sunpacks"] * sunpack_rate
    exact_fc = doc["flyers"] * flyer_rate
    exact_stc = doc["stickers"] * sticker_rate

    print(f"\n{city} ({d['rate']}): sp_rate={sunpack_rate}, fl_rate={flyer_rate}, st_rate={sticker_rate}")
    print(f"  Sunpack: {doc['sunpacks']}*{sunpack_rate}={exact_sc:.0f} doc={doc['sunpack_cost']} {'OK' if abs(round(exact_sc)-doc['sunpack_cost'])<=1 else 'MISMATCH'}")
    print(f"  Flyer:   {doc['flyers']}*{flyer_rate}={exact_fc:.2f} doc={doc['flyer_cost']} {'OK' if abs(round(exact_fc)-doc['flyer_cost'])<=1 else 'MISMATCH'}")
    print(f"  Sticker: {doc['stickers']}*{sticker_rate}={exact_stc:.2f} doc={doc['sticker_cost']} {'OK' if abs(round(exact_stc)-doc['sticker_cost'])<=1 else 'MISMATCH'}")

    if abs(round(exact_sc) - doc["sunpack_cost"]) > 1:
        check(city, "Sunpack Cost", round(exact_sc), doc["sunpack_cost"], "A-cost")
    if abs(round(exact_fc) - doc["flyer_cost"]) > 1:
        check(city, "Flyer Cost", round(exact_fc), doc["flyer_cost"], "A-cost")
    if abs(round(exact_stc) - doc["sticker_cost"]) > 1:
        check(city, "Sticker Cost", round(exact_stc), doc["sticker_cost"], "A-cost")

    expected_total = round(exact_sc) + round(exact_fc) + round(exact_stc)
    if abs(expected_total - doc["total"]) > 2:
        check(city, "Total Cost", expected_total, doc["total"], "A-cost")

    calc_cost_totals_a["sunpack_cost"] += doc["sunpack_cost"]
    calc_cost_totals_a["flyer_cost"] += doc["flyer_cost"]
    calc_cost_totals_a["sticker_cost"] += doc["sticker_cost"]
    calc_cost_totals_a["total"] += doc["total"]

print(f"\nCost row sums: sp={calc_cost_totals_a['sunpack_cost']}(stated:{doc_plan_a_totals['sunpack_cost']}), fl={calc_cost_totals_a['flyer_cost']}(stated:{doc_plan_a_totals['flyer_cost']}), st={calc_cost_totals_a['sticker_cost']}(stated:{doc_plan_a_totals['sticker_cost']}), total={calc_cost_totals_a['total']}(stated:{doc_plan_a_totals['total']})")

if calc_cost_totals_a["sunpack_cost"] != doc_plan_a_totals["sunpack_cost"]:
    check("TOTAL", "Sunpack Cost sum", calc_cost_totals_a["sunpack_cost"], doc_plan_a_totals["sunpack_cost"], "A-cost")
if calc_cost_totals_a["flyer_cost"] != doc_plan_a_totals["flyer_cost"]:
    check("TOTAL", "Flyer Cost sum", calc_cost_totals_a["flyer_cost"], doc_plan_a_totals["flyer_cost"], "A-cost")
if calc_cost_totals_a["sticker_cost"] != doc_plan_a_totals["sticker_cost"]:
    check("TOTAL", "Sticker Cost sum", calc_cost_totals_a["sticker_cost"], doc_plan_a_totals["sticker_cost"], "A-cost")
if calc_cost_totals_a["total"] != doc_plan_a_totals["total"]:
    check("TOTAL", "Grand Total sum", calc_cost_totals_a["total"], doc_plan_a_totals["total"], "A-cost")

# ============================================================
# PLAN B: MATERIAL QUANTITIES
# ============================================================
print("\n" + "=" * 80)
print("PLAN B: MATERIAL QUANTITY VERIFICATION")
print("=" * 80)

calc_totals_b = {"sunpacks": 0, "flyers": 0, "stickers": 0}

for city, zone_size in plan_b_zones.items():
    d = cities[city]
    spg = sunpack_per_grid(d["pole"])
    fp1 = flyer_p1_per_grid(d["hh"])
    fp2 = flyer_p2_per_grid(d["hh"])
    fp3 = flyer_p3_per_grid(d["hh"])

    # 1 zone of each type, each zone = zone_size grids
    calc_sunpacks = spg * zone_size  # P1 only
    calc_flyers = fp1 * zone_size + fp2 * zone_size + fp3 * zone_size
    calc_stickers = 3 * spg * zone_size  # P3 only

    doc = doc_plan_b[city]

    print(f"\n{city}: zone_size={zone_size}, pole={d['pole']}, hh={d['hh']}")
    print(f"  spg={spg}, fp1={fp1}, fp2={fp2}, fp3={fp3}")
    print(f"  Sunpacks: calc={calc_sunpacks}, doc={doc['sunpacks']} {'OK' if calc_sunpacks == doc['sunpacks'] else 'MISMATCH'}")
    print(f"  Flyers:   calc={calc_flyers}, doc={doc['flyers']} {'OK' if calc_flyers == doc['flyers'] else 'MISMATCH'}")
    print(f"  Stickers: calc={calc_stickers}, doc={doc['stickers']} {'OK' if calc_stickers == doc['stickers'] else 'MISMATCH'}")

    check(city, "Sunpacks", calc_sunpacks, doc["sunpacks"], "B")
    check(city, "Flyers", calc_flyers, doc["flyers"], "B")
    check(city, "Stickers", calc_stickers, doc["stickers"], "B")

    calc_totals_b["sunpacks"] += calc_sunpacks
    calc_totals_b["flyers"] += calc_flyers
    calc_totals_b["stickers"] += calc_stickers

print(f"\nTOTAL Sunpacks: calc={calc_totals_b['sunpacks']}, doc={doc_plan_b_totals['sunpacks']}")
print(f"TOTAL Flyers: calc={calc_totals_b['flyers']}, doc={doc_plan_b_totals['flyers']}")
print(f"TOTAL Stickers: calc={calc_totals_b['stickers']}, doc={doc_plan_b_totals['stickers']}")
check("TOTAL", "Sunpacks", calc_totals_b["sunpacks"], doc_plan_b_totals["sunpacks"], "B")
check("TOTAL", "Flyers", calc_totals_b["flyers"], doc_plan_b_totals["flyers"], "B")
check("TOTAL", "Stickers", calc_totals_b["stickers"], doc_plan_b_totals["stickers"], "B")

# ============================================================
# PLAN B: COSTS
# ============================================================
print("\n" + "=" * 80)
print("PLAN B: COST VERIFICATION")
print("=" * 80)

calc_cost_totals_b = {"sunpack_cost": 0, "flyer_cost": 0, "sticker_cost": 0, "total": 0}

for city in plan_b_zones:
    d = cities[city]
    r = rates[d["rate"]]
    doc = doc_plan_b[city]
    sunpack_rate = r["sunpack_print"] + r["sunpack_install"]
    flyer_rate = r["flyer_print"] + r["flyer_dist"]
    sticker_rate = r["sticker_print"] + r["sticker_dist"]

    exact_sc = doc["sunpacks"] * sunpack_rate
    exact_fc = doc["flyers"] * flyer_rate
    exact_stc = doc["stickers"] * sticker_rate

    print(f"\n{city}: sp={round(exact_sc)}(doc:{doc['sunpack_cost']}), fl={round(exact_fc)}(doc:{doc['flyer_cost']}), st={round(exact_stc)}(doc:{doc['sticker_cost']})")

    if abs(round(exact_sc) - doc["sunpack_cost"]) > 1:
        check(city, "Sunpack Cost", round(exact_sc), doc["sunpack_cost"], "B-cost")
    if abs(round(exact_fc) - doc["flyer_cost"]) > 1:
        check(city, "Flyer Cost", round(exact_fc), doc["flyer_cost"], "B-cost")
    if abs(round(exact_stc) - doc["sticker_cost"]) > 1:
        check(city, "Sticker Cost", round(exact_stc), doc["sticker_cost"], "B-cost")

    expected_total = round(exact_sc) + round(exact_fc) + round(exact_stc)
    if abs(expected_total - doc["total"]) > 2:
        check(city, "Total Cost", expected_total, doc["total"], "B-cost")

    calc_cost_totals_b["sunpack_cost"] += doc["sunpack_cost"]
    calc_cost_totals_b["flyer_cost"] += doc["flyer_cost"]
    calc_cost_totals_b["sticker_cost"] += doc["sticker_cost"]
    calc_cost_totals_b["total"] += doc["total"]

print(f"\nCost row sums B: sp={calc_cost_totals_b['sunpack_cost']}(stated:{doc_plan_b_totals['sunpack_cost']}), fl={calc_cost_totals_b['flyer_cost']}(stated:{doc_plan_b_totals['flyer_cost']}), st={calc_cost_totals_b['sticker_cost']}(stated:{doc_plan_b_totals['sticker_cost']}), total={calc_cost_totals_b['total']}(stated:{doc_plan_b_totals['total']})")

if calc_cost_totals_b["total"] != doc_plan_b_totals["total"]:
    check("TOTAL", "Grand Total sum", calc_cost_totals_b["total"], doc_plan_b_totals["total"], "B-cost")

# ============================================================
# DELHI ANALYSIS
# ============================================================
print("\n" + "=" * 80)
print("DELHI PILOT VERIFICATION")
print("=" * 80)

p1c_d = (158-126)/126*100; p1t_d = (82-53)/53*100; p1_incr = p1t_d - p1c_d
p2c_d = (101-60)/60*100; p2t_d = (257-128)/128*100; p2_incr = p2t_d - p2c_d
p3c_d = (118-108)/108*100; p3t_d = (323-179)/179*100; p3_incr = p3t_d - p3c_d

print(f"P1 G1: ctrl={p1c_d:.1f}%(doc:+25%), test={p1t_d:.1f}%(doc:+55%), incr={p1_incr:.1f}%(doc:30%)")
print(f"P2 G1: ctrl={p2c_d:.1f}%(doc:+67%), test={p2t_d:.1f}%(doc:+100%), incr={p2_incr:.1f}%(doc:33%)")
print(f"P3 G1: ctrl={p3c_d:.1f}%(doc:+9%), test={p3t_d:.1f}%(doc:+81%), incr={p3_incr:.1f}%(doc:72%)")

print(f"\nCost/Incr G1: P1={151170/63:.0f}(doc:2416), P2={89040/172:.0f}(doc:519), P3={87460/512:.0f}(doc:171)")

# Bookings
b1c = (5-5.4)/5.4*100; b1t = (2-1.2)/1.2*100; b1_i = b1t - b1c
b2c = (2-2.4)/2.4*100; b2t = (4-3.4)/3.4*100; b2_i = b2t - b2c
b3c = (2-2.4)/2.4*100; b3t = (4-4.2)/4.2*100; b3_i = b3t - b3c
print(f"\nBooking lifts: P1={b1_i:.1f}%(doc:42%), P2={b2_i:.1f}%(doc:24%), P3={b3_i:.1f}%(doc:1%)")

# Check P1 control delta rounding
print(f"\nP1 ctrl: (5-5.4)/5.4 = {(5-5.4)/5.4*100:.1f}% -- doc says -17% -- actual is -7.4%. ")
print("  NOTE: -17% is wrong if pre=5.40, post=5. Actual = -7.4%.")
print("  BUT the doc in the IC sheet says -17% for P1 control bookings.")
print("  Let me check if the booking lift calculation uses a different method...")
print(f"  P1 booking lift doc=42%. If ctrl_delta=-7.4%, test_delta=+66.7%, incr=74.1% -- that doesnt match 42% either.")
print(f"  Using the doc deltas directly: test=+25%, ctrl=-17%, incr=42%. So the -17% is the basis for 42%.")
print(f"  But (5-5.4)/5.4 = -7.4%, not -17%. So the -17% in the IC sheet is rounded or from different underlying data.")
print(f"  The 42% is CONSISTENT WITH the -17% and +25% stated in the IC sheet (25-(-17)=42).")

# ============================================================
# CROSS-CHECK vs SMIT
# ============================================================
print("\n" + "=" * 80)
print("CROSS-CHECK: Plan A vs Smit's Sheet")
print("=" * 80)

smit = {"Mumbai": 492636, "Agra": 301025, "Prayagraj": 296438, "Lucknow": 269634,
    "Muzaffarnagar": 143084, "Bareilly": 136128, "Gorakhpur": 106869,
    "Meerut": 96748, "Firozabad": 83672, "Mathura": 80530,
    "Moradabad": 54465, "Bijnor": 48605, "Aligarh": 35748,
    "Hapur": 31986, "Modinagar": 8042}

for city in cities:
    doc_val = doc_plan_a[city]["total"]
    smit_val = smit[city]
    diff = doc_val - smit_val
    pct = abs(diff) / smit_val * 100 if diff != 0 else 0
    status = "MATCH" if diff == 0 else f"DIFF={diff} ({pct:.2f}%)"
    print(f"  {city:<16} Plan={doc_val:>8} Smit={smit_val:>8} {status}")
    if diff != 0:
        check(city, "Plan A vs Smit Total", smit_val, doc_val, "Smit-xcheck")

smit_grand = 2185610
plan_a_grand = doc_plan_a_totals["total"]
print(f"\n  GRAND TOTAL: Plan={plan_a_grand}, Smit={smit_grand}, Diff={plan_a_grand-smit_grand}")

# ============================================================
# WAVE COSTS
# ============================================================
print("\n" + "=" * 80)
print("WAVE COST VERIFICATION")
print("=" * 80)

w1a = sum(doc_plan_a[c]["total"] for c in ["Mumbai","Agra","Lucknow","Prayagraj"])
w2a = sum(doc_plan_a[c]["total"] for c in ["Meerut","Bareilly","Gorakhpur","Muzaffarnagar","Firozabad"])
w3a = sum(doc_plan_a[c]["total"] for c in ["Mathura","Moradabad","Bijnor","Aligarh","Hapur","Modinagar"])
print(f"Plan A W1: calc={w1a}, doc=1360421  {'OK' if w1a==1360421 else 'MISMATCH'}")
print(f"Plan A W2: calc={w2a}, doc=567259   {'OK' if w2a==567259 else 'MISMATCH'}")
print(f"Plan A W3: calc={w3a}, doc=259938   {'OK' if w3a==259938 else 'MISMATCH'}")
if w1a != 1360421: check("Wave1A","Cost",w1a,1360421,"A-wave")
if w2a != 567259: check("Wave2A","Cost",w2a,567259,"A-wave")
if w3a != 259938: check("Wave3A","Cost",w3a,259938,"A-wave")

w1b = sum(doc_plan_b[c]["total"] for c in ["Mumbai","Agra","Lucknow","Prayagraj"])
w2b = sum(doc_plan_b[c]["total"] for c in ["Meerut","Bareilly","Gorakhpur","Muzaffarnagar"])
w3b = sum(doc_plan_b[c]["total"] for c in ["Firozabad","Mathura","Moradabad","Bijnor"])
print(f"Plan B W1: calc={w1b}, doc=427063  {'OK' if w1b==427063 else 'MISMATCH'}")
print(f"Plan B W2: calc={w2b}, doc=193165  {'OK' if w2b==193165 else 'MISMATCH'}")
print(f"Plan B W3: calc={w3b}, doc=122975  {'OK' if w3b==122975 else 'MISMATCH'}")
if w1b != 427063: check("Wave1B","Cost",w1b,427063,"B-wave")
if w2b != 193165: check("Wave2B","Cost",w2b,193165,"B-wave")
if w3b != 122975: check("Wave3B","Cost",w3b,122975,"B-wave")

# Grids
w1a_g = sum(cities[c]["grids"] for c in ["Mumbai","Agra","Lucknow","Prayagraj"])
w2a_g = sum(cities[c]["grids"] for c in ["Meerut","Bareilly","Gorakhpur","Muzaffarnagar","Firozabad"])
w3a_g = sum(cities[c]["grids"] for c in ["Mathura","Moradabad","Bijnor","Aligarh","Hapur","Modinagar"])
print(f"\nPlan A grids: W1={w1a_g}(doc:215), W2={w2a_g}(doc:115), W3={w3a_g}(doc:55)")

w1b_g = sum(plan_b_zones[c]*3 for c in ["Mumbai","Agra","Lucknow","Prayagraj"])
w2b_g = sum(plan_b_zones[c]*3 for c in ["Meerut","Bareilly","Gorakhpur","Muzaffarnagar"])
w3b_g = sum(plan_b_zones[c]*3 for c in ["Firozabad","Mathura","Moradabad","Bijnor"])
print(f"Plan B deployed grids: W1={w1b_g}(doc:66), W2={w2b_g}(doc:39), W3={w3b_g}(doc:27)")

# ============================================================
# EXEC SUMMARY NUMBERS
# ============================================================
print("\n" + "=" * 80)
print("EXECUTIVE SUMMARY CHECKS")
print("=" * 80)
print(f"Plan A: {doc_plan_a_totals['total']/100000:.2f} lakhs (doc: 21.88)")
print(f"Plan B: {doc_plan_b_totals['total']/100000:.2f} lakhs (doc: 7.43)")
print(f"Plan B as % of A: {doc_plan_b_totals['total']/doc_plan_a_totals['total']*100:.0f}% (doc: 34%)")
diff_lakhs = (doc_plan_a_totals['total'] - doc_plan_b_totals['total'])/100000
print(f"Difference: {diff_lakhs:.2f} lakhs (doc: 14.45)")
total_items_a = doc_plan_a_totals["sunpacks"] + doc_plan_a_totals["flyers"] + doc_plan_a_totals["stickers"]
total_items_b = doc_plan_b_totals["sunpacks"] + doc_plan_b_totals["flyers"] + doc_plan_b_totals["stickers"]
print(f"Total items A: {total_items_a} (doc: ~6,10,004)")
print(f"Total items B: {total_items_b} (doc: ~2,10,075)")

# Grid count
p1_sum = sum(cities[c]["p1"] for c in cities)
p2_sum = sum(cities[c]["p2"] for c in cities)
p3_sum = sum(cities[c]["p3"] for c in cities)
g_sum = sum(cities[c]["grids"] for c in cities)
print(f"\nGrid splits: P1={p1_sum}(doc:133), P2={p2_sum}(doc:127), P3={p3_sum}(doc:125), Total={g_sum}(doc:385)")

# ============================================================
# FINAL SUMMARY
# ============================================================
print("\n" + "=" * 80)
print("DISCREPANCY SUMMARY")
print("=" * 80)

if discrepancies:
    print(f"\nFound {len(discrepancies)} discrepancies:\n")
    print(f"{'Plan':<12} {'City':<18} {'Field':<24} {'Expected':>10} {'Actual':>10} {'%Err':>8}")
    print("-" * 85)
    for dd in discrepancies:
        print(f"{dd['plan']:<12} {dd['city']:<18} {dd['field']:<24} {dd['expected']:>10} {dd['actual']:>10} {dd['pct_error']:>7.2f}%")
else:
    print("\nNO DISCREPANCIES FOUND.")
