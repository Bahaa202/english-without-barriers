import csv
import json
import os
import re

from split_and_sync_tracks import load_ipa, lookup

WORDS_PUBLIC = "public/data/words.json"
WORDS_ROOT = "words.json"
TRACKS_DIR = "public/data/tracks"
MED_CSV_DIR = "content/medical"
MED_JSON_DIR = os.path.join(TRACKS_DIR, "medical")
REPORT_PATH = "reports/medical_split_report.json"

SPECIALTIES = [
    ("medicine", "طب بشري"),
    ("dentistry", "أسنان"),
    ("pharmacy", "صيدلة"),
    ("veterinary", "بيطري"),
    ("physiotherapy", "علاج طبيعي"),
    ("nursing", "تمريض"),
    ("labs", "تحاليل وأشعة"),
]
TAG_TO_ID = {ar: sid for sid, ar in SPECIALTIES}
ID_TO_AR = {sid: ar for sid, ar in SPECIALTIES}
TAG_RE = re.compile(r"\s*\((طب بشري|أسنان|صيدلة|بيطري|علاج طبيعي|تمريض|تحاليل وأشعة)\)\s*$")


def restore_haven(master):
    if any(w["word"].strip().lower() == "haven" and w["field"] == "general" for w in master):
        return False
    us, uk = load_ipa("en_US.txt"), load_ipa("en_UK.txt")
    entry = {
        "word": "haven",
        "meaning": "ملجأ / ملاذ آمن",
        "pos": "noun",
        "field": "general",
        "us": lookup("haven", us, True),
        "uk": lookup("haven", uk, False),
        "meaning_reviewed": True,
        "auto_classified": False,
    }
    entry["needs_review"] = any(x is None or "؟" in x["ar"] for x in (entry["us"], entry["uk"]))
    master.append(entry)
    return True


def main():
    with open(WORDS_PUBLIC, encoding="utf-8") as f:
        master = json.load(f)

    restored_haven = restore_haven(master)

    os.makedirs(MED_CSV_DIR, exist_ok=True)
    os.makedirs(MED_JSON_DIR, exist_ok=True)

    grouped_med = {sid: [] for sid, _ in SPECIALTIES}
    untagged = []

    for w in master:
        if w.get("field") != "medical":
            continue
        m = TAG_RE.search(w["meaning"])
        if m:
            ar_tag = m.group(1)
            sid = TAG_TO_ID[ar_tag]
            w["meaning"] = TAG_RE.sub("", w["meaning"]).strip()
            w["subspecialty"] = sid
            w["subspecialty_name"] = ar_tag
            grouped_med[sid].append(w)
        elif w.get("subspecialty") in ID_TO_AR:
            grouped_med[w["subspecialty"]].append(w)
        else:
            untagged.append(w["word"])

    if untagged:
        raise SystemExit(f"Found untagged medical words: {untagged}")

    # Write updated master word files
    for p in (WORDS_PUBLIC, WORDS_ROOT):
        with open(p, "w", encoding="utf-8") as f:
            json.dump(master, f, ensure_ascii=False, indent=2)

    # Write updated general.json and medical.json
    general_items = [w for w in master if w.get("field") == "general"]
    medical_items = [w for w in master if w.get("field") == "medical"]
    gen_path = os.path.join(TRACKS_DIR, "general.json")
    med_path = os.path.join(TRACKS_DIR, "medical.json")
    for path, items in ((gen_path, general_items), (med_path, medical_items)):
        with open(path, "w", encoding="utf-8") as f:
            json.dump(items, f, ensure_ascii=False, separators=(",", ":"))

    # Write per-specialty CSVs and JSONs
    sub_manifest = []
    for sid, ar_name in SPECIALTIES:
        items = grouped_med[sid]

        csv_path = os.path.join(MED_CSV_DIR, f"{sid}.csv")
        with open(csv_path, "w", encoding="utf-8", newline="") as f:
            writer = csv.writer(f)
            writer.writerow(["word", "meaning", "pos", "field", "subspecialty"])
            for x in items:
                writer.writerow([x["word"], x["meaning"], x.get("pos", "noun"), "medical", sid])

        json_path = os.path.join(MED_JSON_DIR, f"{sid}.json")
        with open(json_path, "w", encoding="utf-8") as f:
            json.dump(items, f, ensure_ascii=False, separators=(",", ":"))

        sub_manifest.append({
            "id": sid,
            "name": ar_name,
            "count": len(items),
            "needs_review": sum(1 for x in items if x.get("needs_review")),
            "file": f"data/tracks/medical/{sid}.json",
            "bytes": os.path.getsize(json_path),
        })

    med_index_path = os.path.join(MED_JSON_DIR, "index.json")
    med_index = {
        "total_words": len(medical_items),
        "specialties": sub_manifest,
    }
    with open(med_index_path, "w", encoding="utf-8") as f:
        json.dump(med_index, f, ensure_ascii=False, indent=2)

    # Update main tracks index.json counts & byte sizes
    idx_path = os.path.join(TRACKS_DIR, "index.json")
    with open(idx_path, encoding="utf-8") as f:
        idx = json.load(f)
    for t in idx["tracks"]:
        if t["id"] == "general":
            t["count"] = len(general_items)
            t["needs_review"] = sum(1 for x in general_items if x.get("needs_review"))
            t["unreviewed_meanings"] = sum(1 for x in general_items if x.get("meaning_reviewed") is False)
            t["bytes"] = os.path.getsize(gen_path)
        elif t["id"] == "medical":
            t["count"] = len(medical_items)
            t["needs_review"] = sum(1 for x in medical_items if x.get("needs_review"))
            t["unreviewed_meanings"] = sum(1 for x in medical_items if x.get("meaning_reviewed") is False)
            t["bytes"] = os.path.getsize(med_path)
            t["subtracks_index"] = "data/tracks/medical/index.json"
    idx["total_words"] = len(master)
    with open(idx_path, "w", encoding="utf-8") as f:
        json.dump(idx, f, ensure_ascii=False, indent=2)

    # Save report
    os.makedirs("reports", exist_ok=True)
    report = {
        "haven_restored": restored_haven,
        "total_words": len(master),
        "general_count": len(general_items),
        "medical_total": len(medical_items),
        "specialties": sub_manifest,
    }
    with open(REPORT_PATH, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)

    print(f"Restored haven: {restored_haven} | Total words: {len(master)} | General: {len(general_items)} | Medical: {len(medical_items)}")
    for s in sub_manifest:
        print(f"  medical/{s['id']:14s} ({s['name']}): {s['count']:3d} words, {s['needs_review']:2d} needs_review ({s['bytes']/1024:.1f} KB)")


if __name__ == "__main__":
    main()
