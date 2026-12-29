"""Build Engineering (7 specialties) and Science (6 specialties) CSVs, JSON subtracks,
and update master words.json + tracks/index.json with verified UK/US IPAs
from open-dict-data/ipa-dict and MIT-licensed Britfone.
"""
import csv
import json
import os
import re
import urllib.request

from engineering_data import ENGINEERING_SPECIALTIES
from science_data import SCIENCE_SPECIALTIES

WORDS_PUBLIC = "public/data/words.json"
WORDS_ROOT = "words.json"
TRACKS_DIR = "public/data/tracks"
REPORT_PATH = "reports/engineering_science_build.json"

IPA_UK_URL = "https://raw.githubusercontent.com/open-dict-data/ipa-dict/master/data/en_UK.txt"
IPA_US_URL = "https://raw.githubusercontent.com/open-dict-data/ipa-dict/master/data/en_US.txt"
BRITFONE_URL = "https://raw.githubusercontent.com/JoseLlarena/Britfone/master/britfone.main.3.0.1.csv"


def load_build_helpers():
    with open("build.py", encoding="utf-8") as f:
        src = f.read().split('us, uk = load("en_US.txt")')[0]
    ns = {}
    exec(src, ns)
    return ns["clean"], ns["arabic"]


def load_ipadict(url):
    text = urllib.request.urlopen(url, timeout=20).read().decode("utf-8")
    out = {}
    for line in text.splitlines():
        if "\t" in line:
            w, ipa = line.split("\t", 1)
            out[w.lower()] = ipa.split(",")[0].strip(" /")
    return out


def load_britfone():
    text = urllib.request.urlopen(BRITFONE_URL, timeout=20).read().decode("utf-8")
    vs = {}
    for line in text.splitlines():
        if "," not in line:
            continue
        k, ipa = line.split(",", 1)
        k = re.sub(r"\(\d+\)$", "", k.strip().lower())
        vs.setdefault(k, []).append(ipa.strip().replace(" ", ""))
    return {k: ([x for x in v if "ˈ" in x] or v)[0] for k, v in vs.items()}


def alt_uk_spellings(w):
    rules = [
        (r"ization$", "isation"), (r"izing$", "ising"), (r"ized$", "ised"),
        (r"izes$", "ises"), (r"ize$", "ise"),
        (r"yzing$", "ysing"), (r"yzed$", "ysed"), (r"yzes$", "yses"), (r"yze$", "yse"),
        (r"oring$", "ouring"), (r"ored$", "oured"), (r"ors$", "ours"), (r"or$", "our"),
        (r"elor$", "ellor"), (r"eler$", "eller"), (r"eling$", "elling"), (r"eled$", "elled"),
        (r"olor", "olour"), (r"avor", "avour"),
        (r"anceled", "ancelled"), (r"anceling", "ancelling"),
        (r"hemat", "haemat"), (r"pediatr", "paediatr"), (r"anesthe", "anaesthe"),
        (r"orthoped", "orthopaed"), (r"gynecol", "gynaecol"), (r"diarrhe", "diarrhoe"),
        (r"edem", "oedem"), (r"hemorr", "haemorr"), (r"leukem", "leukaem"),
        (r"esophag", "oesophag"), (r"tumor", "tumour"), (r"hemoglobin", "haemoglobin"),
        (r"estrogen", "oestrogen"), (r"fetus", "foetus"),
    ]
    return [re.sub(pat, rep, w) for pat, rep in rules if re.sub(pat, rep, w) != w]


def lookup_uk(term, uk_ipa, bf, clean, arabic):
    parts = re.findall(r"[a-z']+", term.lower())
    if not parts:
        return None
    ipas = []
    for p in parts:
        if p in uk_ipa:
            ipas.append(clean(uk_ipa[p]))
        elif p in bf:
            ipas.append(clean(bf[p]))
        else:
            hit = None
            for alt in alt_uk_spellings(p):
                if alt in uk_ipa:
                    hit = clean(uk_ipa[alt])
                    break
                if alt in bf:
                    hit = clean(bf[alt])
                    break
            if not hit:
                return None
            ipas.append(hit)
    ar_parts = [arabic(x, False) for x in ipas]
    if any("؟" in a for a in ar_parts):
        return None
    return {"ipa": " ".join(ipas), "ar": " ".join(ar_parts)}


def lookup_us(term, us_ipa, clean, arabic):
    parts = re.findall(r"[a-z']+", term.lower())
    if not parts or any(p not in us_ipa for p in parts):
        return None
    ipas = [clean(us_ipa[p]) for p in parts]
    ar_parts = [arabic(x, True) for x in ipas]
    if any("؟" in a for a in ar_parts):
        return None
    return {"ipa": " ".join(ipas), "ar": " ".join(ar_parts)}


def build_group(field_id, field_name, goal, specs, uk_ipa, us_ipa, bf, clean, arabic):
    csv_dir = os.path.join("content", field_id)
    json_dir = os.path.join(TRACKS_DIR, field_id)
    os.makedirs(csv_dir, exist_ok=True)
    os.makedirs(json_dir, exist_ok=True)

    seen_in_track = set()
    all_entries = []
    sub_meta = []

    for sub_id, sub_name, rows in specs:
        sub_entries = []
        csv_path = os.path.join(csv_dir, f"{sub_id}.csv")
        with open(csv_path, "w", encoding="utf-8", newline="") as cf:
            writer = csv.writer(cf)
            writer.writerow(["word", "meaning", "pos", "field", "subspecialty"])
            for word, meaning, pos in rows:
                key = word.strip().lower()
                if key in seen_in_track:
                    continue
                seen_in_track.add(key)
                writer.writerow([word, meaning, pos, field_id, sub_id])
                uk_obj = lookup_uk(word, uk_ipa, bf, clean, arabic)
                us_obj = lookup_us(word, us_ipa, clean, arabic)
                entry = {
                    "word": word,
                    "meaning": meaning,
                    "pos": pos,
                    "field": field_id,
                    "subspecialty": sub_id,
                    "subspecialty_name": sub_name,
                    "uk": uk_obj,
                    "us": us_obj,
                    "needs_review": uk_obj is None or us_obj is None,
                    "meaning_reviewed": True,
                }
                sub_entries.append(entry)
                all_entries.append(entry)

        spath = os.path.join(json_dir, f"{sub_id}.json")
        with open(spath, "w", encoding="utf-8") as f:
            json.dump(sub_entries, f, ensure_ascii=False, separators=(",", ":"))
        sub_meta.append({
            "id": sub_id,
            "name": sub_name,
            "count": len(sub_entries),
            "needs_review": sum(1 for x in sub_entries if x["needs_review"]),
            "file": f"data/tracks/{field_id}/{sub_id}.json",
            "bytes": os.path.getsize(spath),
        })

    sub_idx = {"total_words": len(all_entries), "specialties": sub_meta}
    with open(os.path.join(json_dir, "index.json"), "w", encoding="utf-8") as f:
        json.dump(sub_idx, f, ensure_ascii=False, indent=2)

    combined_path = os.path.join(TRACKS_DIR, f"{field_id}.json")
    with open(combined_path, "w", encoding="utf-8") as f:
        json.dump(all_entries, f, ensure_ascii=False, separators=(",", ":"))

    track_meta = {
        "id": field_id,
        "name": field_name,
        "goal": goal,
        "count": len(all_entries),
        "needs_review": sum(1 for x in all_entries if x["needs_review"]),
        "unreviewed_meanings": 0,
        "file": f"data/tracks/{field_id}.json",
        "bytes": os.path.getsize(combined_path),
        "subtracks_index": f"data/tracks/{field_id}/index.json",
    }
    return all_entries, track_meta, sub_meta


def main():
    clean, arabic = load_build_helpers()
    uk_ipa = load_ipadict(IPA_UK_URL)
    us_ipa = load_ipadict(IPA_US_URL)
    bf = load_britfone()
    print(f"Loaded ipa-dict UK ({len(uk_ipa)}), US ({len(us_ipa)}), Britfone MIT ({len(bf)})")

    eng_entries, eng_meta, eng_subs = build_group(
        "engineering", "المجال الهندسي", 450, ENGINEERING_SPECIALTIES, uk_ipa, us_ipa, bf, clean, arabic
    )
    sci_entries, sci_meta, sci_subs = build_group(
        "science", "المجال العلمي", 400, SCIENCE_SPECIALTIES, uk_ipa, us_ipa, bf, clean, arabic
    )

    with open(WORDS_PUBLIC, encoding="utf-8") as f:
        master = json.load(f)

    # Remove old engineering/science entries if re-running script
    master = [w for w in master if w.get("field") not in ("engineering", "science")]
    master.extend(eng_entries)
    master.extend(sci_entries)

    for p in (WORDS_PUBLIC, WORDS_ROOT):
        with open(p, "w", encoding="utf-8") as f:
            json.dump(master, f, ensure_ascii=False, indent=2)

    idx_path = os.path.join(TRACKS_DIR, "index.json")
    with open(idx_path, encoding="utf-8") as f:
        manifest = json.load(f)

    manifest["tracks"] = [t for t in manifest["tracks"] if t["id"] not in ("engineering", "science")]
    manifest["tracks"].extend([eng_meta, sci_meta])
    manifest["total_words"] = sum(t["count"] for t in manifest["tracks"])
    manifest["total_goal"] = sum(t["goal"] for t in manifest["tracks"])
    with open(idx_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    os.makedirs("reports", exist_ok=True)
    with open(REPORT_PATH, "w", encoding="utf-8") as f:
        json.dump({
            "engineering": {"total": eng_meta["count"], "needs_review": eng_meta["needs_review"], "specialties": eng_subs},
            "science": {"total": sci_meta["count"], "needs_review": sci_meta["needs_review"], "specialties": sci_subs},
            "overall_total_words": manifest["total_words"],
            "overall_total_goal": manifest["total_goal"],
            "overall_tracks_count": len(manifest["tracks"]),
            "overall_needs_review": sum(t["needs_review"] for t in manifest["tracks"]),
        }, f, ensure_ascii=False, indent=2)

    print(f"ENGINEERING: {eng_meta['count']} words, {eng_meta['needs_review']} needs_review ({len(eng_subs)} specialties)")
    for s in eng_subs:
        print(f"  - {s['id']:14s} ({s['name']}): {s['count']} (nr={s['needs_review']})")
    print(f"SCIENCE: {sci_meta['count']} words, {sci_meta['needs_review']} needs_review ({len(sci_subs)} specialties)")
    for s in sci_subs:
        print(f"  - {s['id']:14s} ({s['name']}): {s['count']} (nr={s['needs_review']})")
    tot_kb = sum(t["bytes"] for t in manifest["tracks"]) / 1024
    print(f"OVERALL: {manifest['total_words']} / {manifest['total_goal']} words across {len(manifest['tracks'])} tracks ({tot_kb:.1f} KB)")


if __name__ == "__main__":
    main()
