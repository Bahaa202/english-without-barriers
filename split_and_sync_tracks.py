import csv
import glob
import json
import os
import re
import urllib.request

BASE = "https://raw.githubusercontent.com/open-dict-data/ipa-dict/master/data/"
V = "aæɑɒɔəɚɝɛɜeiɪoʊuʌ"
ONSETS = set(
    """pl pr bl br tr dr kl kr kw gl gr ɡl ɡr fl fr sp st sk sl sm sn sw tw
pj bj kj dj tj fj vj mj nj hj θr ʃr tʃ dʒ str skr spl spr skw""".split()
)
CONS = {
    "tʃ": "تش", "dʒ": "دج", "p": "پ", "b": "ب", "t": "ت", "d": "د", "k": "ك",
    "g": "ج", "ɡ": "ج", "f": "ف", "v": "ڤ", "θ": "ث", "ð": "ذ", "s": "س",
    "z": "ز", "ʃ": "ش", "ʒ": "چ", "h": "ه", "m": "م", "n": "ن", "ŋ": "ن",
    "l": "ل", "r": "ر", "ɾ": "د", "j": "ي", "w": "و",
}
VOW = {
    "eɪ": ("إيْ", "ِيْ"), "aɪ": ("آي", "َاي"), "ɔɪ": ("أُوي", "ُوي"), "aʊ": ("آو", "َاو"),
    "oʊ": ("أُو", "ُو"), "əʊ": ("أُو", "ُو"), "eə": ("إيَ", "ِيَ"), "ɪə": ("إيَ", "ِيَ"),
    "ʊə": ("أُوَ", "ُوَ"), "i": ("إي", "ِي"), "u": ("أُو", "ُو"), "ɑ": ("آ", "َا"),
    "æ": ("أَ", "َا"), "ɔ": ("أُو", "ُو"), "ɒ": ("أُ", "ُ"), "ɪ": ("إِ", "ِ"), "ʊ": ("أُ", "ُ"),
    "ɛ": ("إِ", "ِ"), "e": ("إِ", "ِ"), "ʌ": ("أَ", "َ"), "ə": ("أَ", "َ"),
    "ɚ": ("أَر", "َر"), "ɝ": ("إِر", "ِر"), "ɜ": ("إي", "ِي"), "a": ("أَ", "َ"),
}

TRACK_ORDER = [
    "general", "customer-service", "sales", "marketing",
    "it", "business", "hr", "interviews", "medical",
]

TRACK_META = {
    "general": ("عام", 5400),
    "customer-service": ("خدمة العملاء", 800),
    "sales": ("المبيعات", 700),
    "marketing": ("التسويق", 700),
    "it": ("تكنولوجيا المعلومات", 1500),
    "business": ("البيزنس", 500),
    "hr": ("الوظيفة والـ HR", 400),
    "interviews": ("المقابلات", 400),
    "medical": ("المجال الطبي", 800),
}

NEW_CSVS = [
    "content/05-it.csv",
    "content/06-customer-service.csv",
    "content/07-sales-marketing.csv",
    "content/08-business-hr-interviews.csv",
]

def load_ipa(name):
    text = urllib.request.urlopen(BASE + name, timeout=25).read().decode("utf-8")
    d = {}
    for line in text.splitlines():
        if "\t" in line:
            w, ipa = line.split("\t", 1)
            d[w.lower()] = ipa.split(",")[0].strip(" /")
    return d

def fix_stress(s):
    out = ""
    for i, c in enumerate(s):
        nxt = s[i + 1 : i + 2]
        if c in "ˈˌ" and nxt and nxt in V:
            k = j = len(out)
            while j > 0 and out[j - 1] not in V + "ːˈˌ":
                j -= 1
            start = j
            if j > 0:
                n = next((n for n in (3, 2) if k - j >= n and out[k - n : k] in ONSETS), 1)
                start = max(j, k - n)
            out = out[:start] + c + out[start:]
        else:
            out += c
    return out

def to_arabic(ipa, flap=False):
    if flap:
        ipa = re.sub(f"(?<=[{V}])t(?=[əɚɝ])", "ɾ", ipa)
    s = re.sub(r"[ˈˌː.‿͡ʰ̩̯]", "", ipa)
    out, i = "", 0
    while i < len(s):
        for n in (2, 1):
            p = s[i : i + n]
            if p in VOW:
                out += VOW[p][0 if i == 0 else 1]
                break
            if p in CONS:
                out += CONS[p]
                break
        else:
            out += "؟"
        i += len(p)
    if s.endswith("ə"):
        out += "ه"
    return out

def lookup(term, d, flap):
    words = re.findall(r"[a-z']+", term.lower())
    if not words or any(w not in d for w in words):
        return None
    ipas = [fix_stress(d[w].replace("ɫ", "l").replace("ɐ", "ə").replace("ɹ", "r")) for w in words]
    return {"ipa": " ".join(ipas), "ar": " ".join(to_arabic(x, flap) for x in ipas)}

def main():
    us, uk = load_ipa("en_US.txt"), load_ipa("en_UK.txt")
    with open("public/data/words.json", encoding="utf-8") as f:
        existing = json.load(f)

    # Deduplicate existing and preserve every entry
    seen_keys = set()
    master = []
    for w in existing:
        k = (w["word"].strip().lower(), w["field"])
        if k in seen_keys:
            continue
        seen_keys.add(k)
        master.append(w)

    # Merge new curated specialist CSVs
    added_count = 0
    added_missing_ipa = []
    for csv_path in NEW_CSVS:
        if not os.path.exists(csv_path):
            continue
        with open(csv_path, encoding="utf-8-sig") as f:
            for row in csv.DictReader(f):
                word_txt = row["word"].strip()
                field = row["field"].strip()
                k = (word_txt.lower(), field)
                if not word_txt or k in seen_keys:
                    continue
                seen_keys.add(k)
                entry = {
                    "word": word_txt,
                    "meaning": row["meaning"].strip(),
                    "pos": row["pos"].strip(),
                    "field": field,
                    "us": lookup(word_txt, us, True),
                    "uk": lookup(word_txt, uk, False),
                    "meaning_reviewed": True,
                    "auto_classified": False,
                }
                entry["needs_review"] = any(x is None or "؟" in x["ar"] for x in (entry["us"], entry["uk"]))
                if entry["needs_review"]:
                    added_missing_ipa.append(f"{word_txt} ({field})")
                master.append(entry)
                added_count += 1

    # Remove duplicates from `general` if the same word exists cleanly in a specialist track
    specialist_words = {w["word"].strip().lower() for w in master if w["field"] != "general"}
    deduped_master = []
    removed_general_dups = []
    for w in master:
        if w["field"] == "general" and w["word"].strip().lower() in specialist_words:
            removed_general_dups.append(w["word"])
            continue
        deduped_master.append(w)

    # Write master copies
    for p in ("public/data/words.json", "words.json"):
        with open(p, "w", encoding="utf-8") as f:
            json.dump(deduped_master, f, ensure_ascii=False, indent=2)

    # Split into compact per-track JSON files
    tracks_dir = "public/data/tracks"
    os.makedirs(tracks_dir, exist_ok=True)
    grouped = {t: [] for t in TRACK_ORDER}
    for w in deduped_master:
        grouped.setdefault(w["field"], []).append(w)

    manifest_tracks = []
    for t in TRACK_ORDER:
        items = grouped.get(t, [])
        out_path = os.path.join(tracks_dir, f"{t}.json")
        with open(out_path, "w", encoding="utf-8") as f:
            json.dump(items, f, ensure_ascii=False, separators=(",", ":"))
        name_ar, goal = TRACK_META[t]
        manifest_tracks.append({
            "id": t,
            "name": name_ar,
            "goal": goal,
            "count": len(items),
            "needs_review": sum(1 for x in items if x.get("needs_review")),
            "unreviewed_meanings": sum(1 for x in items if x.get("meaning_reviewed") is False),
            "file": f"data/tracks/{t}.json",
            "bytes": os.path.getsize(out_path),
        })

    manifest = {
        "total_words": len(deduped_master),
        "total_goal": sum(TRACK_META[t][1] for t in TRACK_ORDER),
        "tracks": manifest_tracks,
    }
    with open(os.path.join(tracks_dir, "index.json"), "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    os.makedirs("reports", exist_ok=True)
    report = {
        "total_words_after": len(deduped_master),
        "added_new_curated": added_count,
        "added_missing_ipa_count": len(added_missing_ipa),
        "added_missing_ipa": added_missing_ipa,
        "removed_general_duplicates_count": len(removed_general_dups),
        "removed_general_duplicates": removed_general_dups,
        "tracks": {m["id"]: {"count": m["count"], "bytes": m["bytes"]} for m in manifest_tracks},
    }
    with open("reports/split_audit.json", "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)

    print(f"Total words: {len(deduped_master)} | Added curated: {added_count} | Removed general dups: {len(removed_general_dups)}")
    print(f"New terms needing IPA review: {len(added_missing_ipa)}")
    for m in manifest_tracks:
        print(f"  {m['id']:17s}: {m['count']:4d} words ({m['bytes']/1024:6.1f} KB)")

if __name__ == "__main__":
    main()
