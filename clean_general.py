import json
import os

WORDS_PUBLIC = "public/data/words.json"
WORDS_ROOT = "words.json"
REPORT_PATH = "reports/general_cleanup_report.json"

# Unambiguous person first names from movie subtitles (NOT dual-use dictionary words like mark, bill, grace, frank, grant, will, rose, hope, faith, joy, rob, sue, art)
FIRST_NAMES = {
    "john", "michael", "david", "james", "robert", "mary", "william", "richard", "charles", "joseph",
    "thomas", "daniel", "paul", "george", "peter", "edward", "henry", "sam", "jack",
    "alex", "chris", "mike", "tom", "joe", "ben", "matt", "dave", "steve", "brian",
    "kevin", "jason", "eric", "adam", "ryan", "scott", "sarah", "anna", "emily", "emma", "lisa", "kate",
    "maria", "laura", "jane", "alice", "julie", "amy", "rachel", "claire", "lucas", "ethan",
    "harry", "charlie", "eddie", "billy", "jimmy", "bobby", "danny", "tommy", "johnny", "tony",
    "max", "leo", "jake", "brad", "chad", "kyle", "derek", "todd", "greg", "jeff", "gary", "carl", "larry",
    "terry", "jerry", "barry", "wayne", "bruce", "clark", "lois", "susan", "helen", "nancy", "betty",
    "linda", "karen", "donna", "carol", "ruth", "sharon", "jessica", "ashley", "amanda", "megan",
    "nicole", "jennifer", "elizabeth", "margaret", "stephanie", "melissa", "michelle", "rebecca",
    "heather", "kelly", "kim", "lucy", "molly", "chloe", "sophia", "olivia", "hannah", "abigail",
    "victoria", "natasha", "ivan", "igor", "dmitri", "boris", "pablo", "carlos", "miguel", "jose", "juan",
    "pedro", "marco", "mario", "luigi", "paolo", "pierre", "jean", "marc", "hans", "karl", "franz", "kurt",
    "omar", "ahmed", "mohammed", "ali", "hassan", "khalid", "yusuf", "fatima", "sara", "nadia", "leila",
    "tanya", "isabel", "erik", "roberts", "joyce", "ernie", "melanie", "cheryl", "alec", "ella", "flynn",
    "jonas", "bernie", "bert", "reese",
}

# Broken subtitle contraction fragments (e.g. from "aren't" -> "aren").
# Note: "haven" is intentionally excluded because it is a valid English noun (ملجأ / ملاذ آمن).
BROKEN_CONTRACTIONS = {
    "aren", "couldn", "didn", "doesn", "hadn", "hasn", "isn", "shouldn", "wasn", "weren", "wouldn",
}

# Additional slang/explicit words not suitable for an educational workplace app
EXTRA_SLANG = {
    "bitch", "bastard", "boobs", "hooker", "whore", "slut", "dumbass", "jackass", "assholes",
    "freaking", "wtf", "stfu", "lmao", "biatch", "pimp", "weed",
}

def main():
    with open(WORDS_PUBLIC, encoding="utf-8") as f:
        words = json.load(f)

    kept, removed = [], []
    for w in words:
        wl = w["word"].strip().lower()
        if w["field"] == "general":
            reason = None
            if wl in FIRST_NAMES:
                reason = "subtitle_first_name"
            elif wl in BROKEN_CONTRACTIONS:
                reason = "broken_contraction_fragment"
            elif wl in EXTRA_SLANG:
                reason = "slang_or_inappropriate"
            if reason:
                removed.append({"word": w["word"], "meaning": w["meaning"], "reason": reason})
                continue
        kept.append(w)

    for p in (WORDS_PUBLIC, WORDS_ROOT):
        with open(p, "w", encoding="utf-8") as f:
            json.dump(kept, f, ensure_ascii=False, indent=2)

    os.makedirs("reports", exist_ok=True)
    report = {
        "before": len(words),
        "after": len(kept),
        "removed_count": len(removed),
        "by_reason": {
            r: sum(1 for x in removed if x["reason"] == r)
            for r in sorted({x["reason"] for x in removed})
        },
        "removed": removed,
    }
    with open(REPORT_PATH, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)

    print(f"Cleaned general: {len(words)} -> {len(kept)} (removed {len(removed)}): {report['by_reason']}")

if __name__ == "__main__":
    main()
