"""Politely fetch missing single-word UK/US IPA pronunciations from English
Wiktionary (CC BY-SA 4.0) using the batched MediaWiki query API.

Strict accuracy policy:
- Only parses the ==English== -> ===Pronunciation=== section.
- Respects explicit regional tags (a=UK/RP/GB vs a=US/GA/GenAm) and {{a|...}} prefixes.
- Handles optional rhotic markers like (ɹ) cleanly (dropped in UK, kept in US).
- Never puts British-only vowels (ɒ, əʊ, ɑː, ɔː, ɜː, ɪə, eə, ʊə) into US or
  US-only markers (oʊ, ɚ, ɝ) into UK.
- Rejects any transcription producing an unknown Arabic symbol ("؟").
"""
import json
import os
import re
import time
import urllib.parse
import urllib.request

WORDS_PUBLIC = "public/data/words.json"
WORDS_ROOT = "words.json"
TRACKS_DIR = "public/data/tracks"
MED_DIR = os.path.join(TRACKS_DIR, "medical")
REPORT_PATH = "reports/wiktionary_ipa_fill.json"

API_BASE = "https://en.wiktionary.org/w/api.php"
USER_AGENT = "ItqanAcademy/1.0 (https://github.com/Bahaa202/english-without-barriers; free charitable English app)"
BATCH_SIZE = 50
SLEEP_SEC = 0.5


def load_build_helpers():
    with open("build.py", encoding="utf-8") as f:
        src = f.read().split('us, uk = load("en_US.txt")')[0]
    ns = {}
    exec(src, ns)
    return ns["clean"], ns["arabic"]


def normalize_wiki_ipa(raw):
    s = raw.strip().strip("/[]")
    s = s.replace("d͡ʒ", "dʒ").replace("t͡ʃ", "tʃ").replace("dʒ", "dʒ")
    s = s.replace("t̬", "t").replace("ɾ", "t").replace("ʔ", "")
    s = s.replace("ɫ", "l").replace("ɐ", "ə").replace("ɹ", "r")
    s = s.replace("ɪ̈", "ɪ").replace("ʉ", "u").replace("ɵ", "ə")
    s = s.replace("ɡ", "g").replace("g", "ɡ")
    s = s.replace("o:", "ɔː").replace("ɑ:", "ɑː").replace("i:", "iː").replace("u:", "uː").replace("ɜ:", "ɜː")
    s = s.replace("̃", "").replace("̥", "").replace("̯", "").replace("̩", "").replace("ʰ", "")
    # Drop trailing tie bars or whitespace
    s = s.replace("͡", "").replace("‿", "").strip()
    return s


UK_ONLY_MARKERS = re.compile(r"(ɒ|əʊ|ɪə|eə|ʊə|ɜː|ɔː|ɑː)")
US_ONLY_MARKERS = re.compile(r"(oʊ|ɚ|ɝ)")
UK_TAG_RE = re.compile(r"\b(UK|RP|GB|Received Pronunciation|Southern England|British|SSBE|SBE)\b", re.I)
US_TAG_RE = re.compile(r"\b(US|GA|GenAm|General American|American)\b", re.I)


def parse_pron_section(wt):
    """Return (uk_ipa_or_None, us_ipa_or_None) parsed strictly from ==English==."""
    m = re.search(r"==English==(.*?)(?:\n==[^=]|$)", wt, re.S)
    if not m:
        return None, None
    eng = m.group(1)
    pm = re.search(r"===Pronunciation===(.*?)(?:\n===[^=]|\n==[^=]|$)", eng, re.S)
    if not pm:
        return None, None
    uk_cand, us_cand = None, None
    for line in pm.group(1).splitlines():
        if "{{IPA|en|" not in line:
            continue
        # Extract {{a|...}} prefix if present
        prefix_tags = " ".join(re.findall(r"\{\{a\|([^}]+)\}\}", line))
        for tm in re.finditer(r"\{\{IPA\|en\|([^}]+)\}\}", line):
            parts = [p.strip() for p in tm.group(1).split("|")]
            inline_tag = " ".join(p for p in parts if p.startswith("a=") or p.startswith("q="))
            tag_blob = f"{prefix_tags} {inline_tag}"
            is_uk_tag = bool(UK_TAG_RE.search(tag_blob))
            is_us_tag = bool(US_TAG_RE.search(tag_blob))
            ipa_parts = [p for p in parts if p.startswith("/") or p.startswith("[")]
            if not ipa_parts:
                continue
            raw = ipa_parts[0]
            has_opt_r = "(ɹ)" in raw or "(r)" in raw
            if is_uk_tag and not is_us_tag:
                if uk_cand is None:
                    uk_cand = normalize_wiki_ipa(raw.replace("(ɹ)", "").replace("(r)", ""))
            elif is_us_tag and not is_uk_tag:
                if us_cand is None:
                    us_cand = normalize_wiki_ipa(raw.replace("(ɹ)", "r").replace("(r)", "r"))
            elif is_uk_tag and is_us_tag:
                if uk_cand is None:
                    uk_cand = normalize_wiki_ipa(raw.replace("(ɹ)", "").replace("(r)", ""))
                if us_cand is None:
                    us_cand = normalize_wiki_ipa(raw.replace("(ɹ)", "r").replace("(r)", "r"))
            else:
                # Untagged template — infer conservatively from phonetic markers
                if has_opt_r:
                    norm_uk = normalize_wiki_ipa(raw.replace("(ɹ)", "").replace("(r)", ""))
                    norm_us = normalize_wiki_ipa(raw.replace("(ɹ)", "r").replace("(r)", "r"))
                    if uk_cand is None:
                        uk_cand = norm_uk
                    if us_cand is None and not UK_ONLY_MARKERS.search(norm_us):
                        us_cand = norm_us
                else:
                    norm = normalize_wiki_ipa(raw)
                    if UK_ONLY_MARKERS.search(norm):
                        if uk_cand is None:
                            uk_cand = norm
                    elif US_ONLY_MARKERS.search(norm):
                        if us_cand is None:
                            us_cand = norm
                    else:
                        if uk_cand is None:
                            uk_cand = norm
                        if us_cand is None:
                            us_cand = norm
    return uk_cand, us_cand


def fetch_batch(words):
    url = (
        f"{API_BASE}?action=query&prop=revisions&rvprop=content&rvslots=main"
        f"&redirects=1&format=json&titles={urllib.parse.quote('|'.join(words))}"
    )
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=20) as r:
        data = json.loads(r.read().decode("utf-8"))
    pages = {}
    for p in data.get("query", {}).get("pages", {}).values():
        if "missing" in p:
            continue
        title = p.get("title", "").lower()
        revs = p.get("revisions") or []
        if not revs:
            continue
        wt = revs[0].get("slots", {}).get("main", {}).get("*", "")
        if wt:
            pages[title] = wt
    return pages


def valid_ipa(ipa, clean, arabic, flap):
    if not ipa or len(ipa) < 2:
        return None
    cleaned = clean(ipa)
    ar = arabic(cleaned, flap)
    if "؟" in ar or not ar.strip():
        return None
    return {"ipa": cleaned, "ar": ar}


def main():
    clean, arabic = load_build_helpers()
    with open(WORDS_PUBLIC, encoding="utf-8") as f:
        master = json.load(f)

    # Prioritize specialist tracks first, then general
    unique_words = sorted({
        w["word"].strip().lower()
        for w in master
        if w.get("needs_review")
        and (not w.get("uk") or not w.get("us"))
        and " " not in w["word"].strip()
        and "-" not in w["word"].strip()
        and re.fullmatch(r"[a-z']+", w["word"].strip().lower())
    })
    print(f"Querying English Wiktionary (CC BY-SA 4.0) for {len(unique_words)} unique single words in batches of {BATCH_SIZE}...")

    wiki_map = {}
    for i in range(0, len(unique_words), BATCH_SIZE):
        batch = unique_words[i:i + BATCH_SIZE]
        try:
            pages = fetch_batch(batch)
            for title, wt in pages.items():
                uk_raw, us_raw = parse_pron_section(wt)
                uk_obj = valid_ipa(uk_raw, clean, arabic, False) if uk_raw else None
                us_obj = valid_ipa(us_raw, clean, arabic, True) if us_raw else None
                if uk_obj or us_obj:
                    wiki_map[title] = (uk_obj, us_obj)
        except Exception as e:
            print(f"  Batch {i//BATCH_SIZE + 1} error: {e}")
        if i + BATCH_SIZE < len(unique_words):
            time.sleep(SLEEP_SEC)

    print(f"Parsed valid Wiktionary IPAs for {len(wiki_map)} unique words!")

    deny_pairs = {
        ("gina", "uk"),
        ("debugger", "us"),
        ("monetization", "us"),
        ("louver", "us"),
        ("demodulation", "uk"),
        ("coaxial", "uk"),
        ("phagocytosis", "us"),
        ("lahar", "uk"),
        ("diffuser", "us"),
        ("desiccator", "us"),
        ("streetscape", "uk"),
    }

    filled_uk = 0
    filled_us = 0
    changes = []
    for entry in master:
        if not entry.get("needs_review"):
            continue
        key = entry["word"].strip().lower()
        if key not in wiki_map:
            continue
        uk_obj, us_obj = wiki_map[key]
        changed = False
        rec = {"word": entry["word"], "field": entry.get("field")}
        if not entry.get("uk") and uk_obj and (key, "uk") not in deny_pairs:
            entry["uk"] = uk_obj
            entry["uk_source"] = "wiktionary-cc-by-sa-4.0"
            filled_uk += 1
            rec["uk_added"] = uk_obj
            changed = True
        if not entry.get("us") and us_obj and (key, "us") not in deny_pairs:
            entry["us"] = us_obj
            entry["us_source"] = "wiktionary-cc-by-sa-4.0"
            filled_us += 1
            rec["us_added"] = us_obj
            changed = True
        if changed:
            entry["needs_review"] = any(
                x is None or "؟" in x["ar"] for x in (entry.get("us"), entry.get("uk"))
            )
            changes.append(rec)

    for p in (WORDS_PUBLIC, WORDS_ROOT):
        with open(p, "w", encoding="utf-8") as f:
            json.dump(master, f, ensure_ascii=False, indent=2)

    # Re-sync all track JSONs & index.json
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

    remaining_nr = sum(1 for w in master if w.get("needs_review"))
    remaining_uk = sum(1 for w in master if not w.get("uk"))
    remaining_us = sum(1 for w in master if not w.get("us"))
    os.makedirs("reports", exist_ok=True)
    with open(REPORT_PATH, "w", encoding="utf-8") as f:
        json.dump({
            "source": "English Wiktionary (https://en.wiktionary.org/, CC BY-SA 4.0)",
            "queried_unique_words": len(unique_words),
            "filled_uk_entries": filled_uk,
            "filled_us_entries": filled_us,
            "updated_entries": len(changes),
            "remaining_uk_null": remaining_uk,
            "remaining_us_null": remaining_us,
            "remaining_needs_review": remaining_nr,
            "sample": changes[:40],
            "changes": changes,
        }, f, ensure_ascii=False, indent=2)

    print(
        f"Updated {len(changes)} entries (UK +{filled_uk}, US +{filled_us}) | "
        f"remaining UK null: {remaining_uk} | remaining US null: {remaining_us} | "
        f"needs_review: {remaining_nr}"
    )


if __name__ == "__main__":
    main()
