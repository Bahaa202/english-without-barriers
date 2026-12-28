import csv, glob, json, re, urllib.request

BASE = "https://raw.githubusercontent.com/open-dict-data/ipa-dict/master/data/"
V = "aæɑɒɔəɚɝɛɜeiɪoʊuʌ"
ONSETS = set("""pl pr bl br tr dr kl kr kw gl gr ɡl ɡr fl fr sp st sk sl sm sn sw tw
pj bj kj dj tj fj vj mj nj hj θr ʃr tʃ dʒ str skr spl spr skw""".split())
UK_EXTRA = {"discount": "ˈdɪskaʊnt", "refund": "ˈriːfʌnd", "apologize": "əˈpɒlədʒaɪz"}

CONS = {"tʃ":"تش","dʒ":"دج","p":"پ","b":"ب","t":"ت","d":"د","k":"ك","g":"ج","ɡ":"ج",
        "f":"ف","v":"ڤ","θ":"ث","ð":"ذ","s":"س","z":"ز","ʃ":"ش","ʒ":"چ","h":"ه",
        "m":"م","n":"ن","ŋ":"ن","l":"ل","r":"ر","ɾ":"د","j":"ي","w":"و"}

VOW = {"eɪ":("إيْ","ِيْ"),"aɪ":("آي","َاي"),"ɔɪ":("أُوي","ُوي"),"aʊ":("آو","َاو"),
       "oʊ":("أُو","ُو"),"əʊ":("أُو","ُو"),"eə":("إيَ","ِيَ"),"ɪə":("إيَ","ِيَ"),
       "ʊə":("أُوَ","ُوَ"),"i":("إي","ِي"),"u":("أُو","ُو"),"ɑ":("آ","َا"),
       "æ":("أَ","َا"),"ɔ":("أُو","ُو"),"ɒ":("أُ","ُ"),"ɪ":("إِ","ِ"),"ʊ":("أُ","ُ"),
       "ɛ":("إِ","ِ"),"e":("إِ","ِ"),"ʌ":("أَ","َ"),"ə":("أَ","َ"),
       "ɚ":("أَر","َر"),"ɝ":("إِر","ِر"),"ɜ":("إي","ِي"),"a":("أَ","َ")}

def load(name):
    text = urllib.request.urlopen(BASE + name).read().decode("utf-8")
    d = {}
    for line in text.splitlines():
        if "\t" in line:
            w, ipa = line.split("\t", 1)
            d[w.lower()] = ipa.split(",")[0].strip(" /")
    return d

def fix_stress(s):
    out = ""
    for i, c in enumerate(s):
        nxt = s[i+1:i+2]
        if c in "ˈˌ" and nxt and nxt in V:
            k = j = len(out)
            while j > 0 and out[j-1] not in V + "ːˈˌ":
                j -= 1
            start = j
            if j > 0:
                n = next((n for n in (3, 2) if k-j >= n and out[k-n:k] in ONSETS), 1)
                start = max(j, k-n)
            out = out[:start] + c + out[start:]
        else:
            out += c
    return out

def clean(ipa):
    return fix_stress(ipa.replace("ɫ", "l").replace("ɐ", "ə").replace("ɹ", "r"))

def arabic(ipa, flap=False):
    if flap:
        ipa = re.sub(f"(?<=[{V}])t(?=[əɚɝ])", "ɾ", ipa)
    s = re.sub(r"[ˈˌː.‿͡ʰ̩̯]", "", ipa)
    out, i = "", 0
    while i < len(s):
        for n in (2, 1):
            p = s[i:i+n]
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

def lookup(term, d, extra, flap):
    if term in extra:
        ipas = [extra[term]]
    else:
        words = re.findall(r"[a-z']+", term.lower())
        if not words or any(w not in d for w in words):
            return None
        ipas = [clean(d[w]) for w in words]
    return {"ipa": " ".join(ipas),
            "ar": " ".join(arabic(x, flap) for x in ipas)}

us, uk = load("en_US.txt"), load("en_UK.txt")

out, seen = [], set()
for path in sorted(glob.glob("content/*.csv")):
    with open(path, encoding="utf-8-sig") as f:
        for row in csv.DictReader(f):
            key = (row["word"].lower(), row["field"])
            if key in seen:
                continue
            seen.add(key)
            row["us"] = lookup(row["word"], us, {}, True)
            row["uk"] = lookup(row["word"], uk, UK_EXTRA, False)
            row["needs_review"] = any(
                x is None or "؟" in x["ar"] for x in (row["us"], row["uk"]))
            out.append(row)

if not out:
    raise SystemExit("No CSV files found in content/")

with open("words.json", "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, indent=2)
print(len(out), "words,", sum(r["needs_review"] for r in out), "need review")
print("Review:", [r["word"] for r in out if r["needs_review"]])