"""Fill missing UK (RP/Standard Southern British) IPA + Arabic pronunciations
using JoseLlarena/Britfone (MIT license) as a fallback to open-dict-data/ipa-dict.

Only populates entries where `uk` is currently null/missing, never inventing IPAs.
"""
import json
import os
import re
import urllib.request

WORDS_PUBLIC = "public/data/words.json"
WORDS_ROOT = "words.json"
TRACKS_DIR = "public/data/tracks"
MED_DIR = os.path.join(TRACKS_DIR, "medical")
REPORT_PATH = "reports/uk_ipa_britfone_fill.json"

IPA_DICT_UK_URL = "https://raw.githubusercontent.com/open-dict-data/ipa-dict/master/data/en_UK.txt"
BRITFONE_URL = "https://raw.githubusercontent.com/JoseLlarena/Britfone/master/britfone.main.3.0.1.csv"

# Context-appropriate verified Britfone variants for common workplace/medical heteronyms.
BRITFONE_OVERRIDES = {
    "resume": "ɹˈɛzəmˌeɪ",    # CV / السيرة الذاتية (HR noun)
    "contract": "kˈɒntɹˌækt",  # agreement / عقد (Sales/Business noun)
    "content": "kˈɒntɛnt",     # material / محتوى (Marketing noun)
    "subject": "sˈɐbdʒɪkt",    # topic / موضوع (noun)
    "object": "ˈɒbdʒɛkt",      # item / شيء (noun)
    "conduct": "kˈɒndɐkt",     # behavior / سلوك (noun)
    "use": "jˈuːz",            # verb (most frequent in work English)
    "close": "klˈəʊz",         # verb (close a deal / ticket)
    "excuse": "ɪkskjˈuːz",     # excuse me
    "wound": "wˈuːnd",         # injury / جرح (medical)
    "live": "lˈɪv",            # verb (primary common form)
    "read": "ɹˈiːd",           # base verb form
    "lead": "lˈiːd",           # verb / sales lead
}


def load_build_helpers():
    with open("build.py", encoding="utf-8") as f:
        src = f.read().split('us, uk = load("en_US.txt")')[0]
    ns = {}
    exec(src, ns)
    return ns["clean"], ns["arabic"]


def load_ipadict_uk():
    text = urllib.request.urlopen(IPA_DICT_UK_URL, timeout=20).read().decode("utf-8")
    out = {}
    for line in text.splitlines():
        if "\t" in line:
            w, ipa = line.split("\t", 1)
            out[w.lower()] = ipa.split(",")[0].strip(" /")
    return out


def load_britfone():
    text = urllib.request.urlopen(BRITFONE_URL, timeout=20).read().decode("utf-8")
    variants = {}
    for line in text.splitlines():
        if "," not in line:
            continue
        k, ipa = line.split(",", 1)
        k = re.sub(r"\(\d+\)$", "", k.strip().lower())
        ipa = ipa.strip().replace(" ", "")
        variants.setdefault(k, []).append(ipa)

    out = {}
    for k, vs in variants.items():
        if k in BRITFONE_OVERRIDES and BRITFONE_OVERRIDES[k] in vs:
            out[k] = BRITFONE_OVERRIDES[k]
        else:
            # Prefer dictionary citation form with primary stress over weak forms (e.g. HAVE=həv)
            stressed = [v for v in vs if "ˈ" in v]
            out[k] = stressed[0] if stressed else vs[0]
    return out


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
    cands = []
    for pat, rep in rules:
        nw = re.sub(pat, rep, w)
        if nw != w:
            cands.append(nw)
    return cands


def camel_split(term):
    return re.sub(r"([a-z])([A-Z])", r"\1 \2", term).lower()


def lookup_uk(term, uk_ipa, bf, clean, arabic):
    parts = re.findall(r"[a-z']+", camel_split(term))
    if not parts:
        return None, None
    ipas = []
    sources = set()
    for p in parts:
        if p in uk_ipa:
            ipas.append(clean(uk_ipa[p]))
            sources.add("ipa-dict")
        elif p in bf:
            ipas.append(clean(bf[p]))
            sources.add("britfone-mit")
        else:
            hit = None
            for alt in alt_uk_spellings(p):
                if alt in uk_ipa:
                    hit = (clean(uk_ipa[alt]), "ipa-dict-uk-spelling")
                    break
                if alt in bf:
                    hit = (clean(bf[alt]), "britfone-mit-uk-spelling")
                    break
            if not hit:
                return None, None
            ipas.append(hit[0])
            sources.add(hit[1])
    ar_parts = [arabic(x, False) for x in ipas]
    if any("؟" in a for a in ar_parts):
        return None, None
    src_label = sorted(sources)[0]
    return {"ipa": " ".join(ipas), "ar": " ".join(ar_parts)}, src_label


def lookup_us_camel(term, us_ipa, clean, arabic):
    if not re.search(r"[a-z][A-Z]", term):
        return None
    parts = re.findall(r"[a-z']+", camel_split(term))
    if not parts or any(p not in us_ipa for p in parts):
        return None
    ipas = [clean(us_ipa[p]) for p in parts]
    ar_parts = [arabic(x, True) for x in ipas]
    if any("؟" in a for a in ar_parts):
        return None
    return {"ipa": " ".join(ipas), "ar": " ".join(ar_parts)}


def main():
    clean, arabic = load_build_helpers()
    uk_ipa = load_ipadict_uk()
    bf = load_britfone()
    us_text = urllib.request.urlopen(
        "https://raw.githubusercontent.com/open-dict-data/ipa-dict/master/data/en_US.txt", timeout=20
    ).read().decode("utf-8")
    us_ipa = {l.split("\t", 1)[0].lower(): l.split("\t", 1)[1].split(",")[0].strip(" /") for l in us_text.splitlines() if "\t" in l}
    print(f"Loaded ipa-dict en_UK ({len(uk_ipa)}) + en_US ({len(us_ipa)}) + Britfone MIT ({len(bf)})")

    with open(WORDS_PUBLIC, encoding="utf-8") as f:
        master = json.load(f)

    filled = []
    for entry in master:
        changed = False
        if not entry.get("uk"):
            res, src_label = lookup_uk(entry["word"], uk_ipa, bf, clean, arabic)
            if res is not None:
                entry["uk"] = res
                entry["uk_source"] = src_label
                filled.append({
                    "word": entry["word"],
                    "field": entry.get("field"),
                    "uk_ipa": res["ipa"],
                    "uk_ar": res["ar"],
                    "source": src_label,
                })
                changed = True
        if not entry.get("us"):
            us_res = lookup_us_camel(entry["word"], us_ipa, clean, arabic)
            if us_res is not None:
                entry["us"] = us_res
                changed = True
        if changed:
            entry["needs_review"] = any(
                x is None or "؟" in x["ar"] for x in (entry.get("us"), entry.get("uk"))
            )

    for p in (WORDS_PUBLIC, WORDS_ROOT):
        with open(p, "w", encoding="utf-8") as f:
            json.dump(master, f, ensure_ascii=False, indent=2)

    # Re-sync all track JSON files and index.json
    idx_path = os.path.join(TRACKS_DIR, "index.json")
    with open(idx_path, encoding="utf-8") as f:
        manifest = json.load(f)

    by_field = {}
    for w in master:
        by_field.setdefault(w["field"], []).append(w)

    for t in manifest["tracks"]:
        items = by_field.get(t["id"], [])
        tpath = os.path.join(TRACKS_DIR, os.path.basename(t["file"]))
        with open(tpath, "w", encoding="utf-8") as f:
            json.dump(items, f, ensure_ascii=False, separators=(",", ":"))
        t["count"] = len(items)
        t["needs_review"] = sum(1 for x in items if x.get("needs_review"))
        t["unreviewed_meanings"] = sum(1 for x in items if x.get("meaning_reviewed") is False)
        t["bytes"] = os.path.getsize(tpath)

    manifest["total_words"] = len(master)
    with open(idx_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    # Re-sync all subspecialty JSON files + index.json (medical, engineering, science)
    for sub_field in ("medical", "engineering", "science"):
        sub_dir = os.path.join(TRACKS_DIR, sub_field)
        sub_idx_path = os.path.join(sub_dir, "index.json")
        if os.path.exists(sub_idx_path):
            with open(sub_idx_path, encoding="utf-8") as f:
                sub_idx = json.load(f)
            sub_items = by_field.get(sub_field, [])
            by_sub = {}
            for w in sub_items:
                by_sub.setdefault(w.get("subspecialty", ""), []).append(w)
            for s in sub_idx["specialties"]:
                s_items = by_sub.get(s["id"], [])
                spath = os.path.join(sub_dir, os.path.basename(s["file"]))
                with open(spath, "w", encoding="utf-8") as f:
                    json.dump(s_items, f, ensure_ascii=False, separators=(",", ":"))
                s["count"] = len(s_items)
                s["needs_review"] = sum(1 for x in s_items if x.get("needs_review"))
                s["bytes"] = os.path.getsize(spath)
            sub_idx["total_words"] = len(sub_items)
            with open(sub_idx_path, "w", encoding="utf-8") as f:
                json.dump(sub_idx, f, ensure_ascii=False, indent=2)

    remaining_uk = sum(1 for w in master if not w.get("uk"))
    remaining_us = sum(1 for w in master if not w.get("us"))
    remaining_nr = sum(1 for w in master if w.get("needs_review"))

    os.makedirs("reports", exist_ok=True)
    report = {
        "sources": {
            "primary_uk": "open-dict-data/ipa-dict (en_UK.txt)",
            "fallback_uk": "JoseLlarena/Britfone (britfone.main.3.0.1.csv, MIT License)",
        },
        "filled_count": len(filled),
        "remaining_uk_null": remaining_uk,
        "remaining_us_null": remaining_us,
        "remaining_needs_review": remaining_nr,
        "sample_filled": filled[:40],
        "filled": filled,
    }
    with open(REPORT_PATH, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)

    print(
        f"Filled {len(filled)} UK pronunciations! | "
        f"remaining UK null: {remaining_uk} | remaining US null: {remaining_us} | "
        f"needs_review: {remaining_nr}"
    )


if __name__ == "__main__":
    main()
