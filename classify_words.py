import json
import os

WORDS_PUBLIC = "public/data/words.json"
WORDS_ROOT = "words.json"
REPORT_PATH = "reports/classification_report.json"

# Very conservative profanity / explicit vulgarity filter (exact lowercase matches only).
# Any removed word is logged in reports/classification_report.json for human audit.
PROFANITY_AND_VULGAR = {
    "fuck", "fucking", "fucked", "fucker", "shit", "shitty", "bullshit",
    "bitch", "bitches", "bastard", "asshole", "arsehole", "dick", "dickhead",
    "pussy", "cunt", "cock", "whore", "slut", "motherfucker", "nigger", "faggot",
    "crap", "damn", "damned", "piss", "pissed", "wanker", "retard", "retarded",
    "porn", "porno", "pornography", "rape", "raped", "rapist", "incest",
}

# Ordered by domain specificity so specialized terms land in the best track.
TRACK_KEYWORDS = {
    "interviews": {
        "interview", "interviewer", "interviewing", "interviewed", "candidate", "candidates",
        "applicant", "applicants", "resume", "portfolio", "qualification", "qualifications",
        "qualified", "strength", "strengths", "weakness", "weaknesses", "achievement",
        "achievements", "accomplish", "accomplished", "accomplishment", "responsibility",
        "responsibilities", "career", "careers", "profession", "professional", "vacancy",
        "vacancies", "background", "graduate", "graduated", "graduation", "degree", "diploma",
        "certificate", "certificates", "certified", "fluent", "fluency", "proficiency",
        "relocate", "availability", "ambition", "ambitious", "confident", "confidence",
        "enthusiastic", "passionate", "motivated", "adaptable", "flexible", "reliable",
        "punctual", "organized", "organised", "analytical", "teamwork", "introduce",
        "introduction", "shortlist", "shortlisted", "expectation", "expectations",
        "reference", "references", "opportunity", "opportunities", "experience", "experienced",
        "skill", "skills", "skilled", "talent", "talented", "hire", "hired", "hiring",
    },
    "it": {
        "software", "hardware", "computer", "computers", "computing", "internet", "network",
        "networks", "networking", "website", "websites", "webpage", "browser", "password",
        "passwords", "login", "logout", "cloud", "cyber", "cybersecurity", "encryption",
        "encrypt", "decrypt", "bandwidth", "router", "firewall", "algorithm", "algorithms",
        "processor", "processors", "memory", "storage", "interface", "interfaces", "virtual",
        "digital", "backup", "backups", "download", "downloads", "downloaded", "upload",
        "uploads", "uploaded", "install", "installed", "installation", "debug", "debugging",
        "bug", "bugs", "crash", "crashed", "script", "scripts", "scripting", "query",
        "queries", "protocol", "protocols", "domain", "domains", "server", "servers",
        "laptop", "laptops", "keyboard", "keyboards", "monitor", "monitors", "wireless",
        "online", "offline", "email", "emails", "folder", "folders", "tech", "technical",
        "technology", "technologies", "automation", "automate", "automated", "data",
        "database", "databases", "code", "codes", "coding", "coder", "program", "programs",
        "programmer", "programming", "developer", "developers", "development", "application",
        "applications", "app", "apps", "system", "systems", "chip", "chips", "binary",
        "cache", "module", "modules", "syntax", "terminal", "kernel", "patch", "patches",
        "device", "devices", "sensor", "sensors", "signal", "signals", "satellite",
        "broadband", "mobile", "smartphone", "tablet", "screen", "screens", "pixel", "pixels",
        "update", "updates", "updated", "upgrade", "upgrades", "upgraded", "boot", "reboot",
        "restart", "shutdown", "connect", "connected", "connection", "disconnect", "wifi",
        "cable", "cables", "battery", "charger", "console", "version", "release", "deploy",
        "deployment", "robot", "robots", "robotic", "robotics", "machine", "machines",
        "electronic", "electronics", "circuit", "circuits", "electric", "electrical",
        "security", "hack", "hacker", "hackers", "hacking", "virus", "malware", "spam",
        "link", "links", "url", "web", "file", "files", "disk", "drive", "chipset",
        "hosting", "bandwidth", "analytics", "platform", "platforms", "framework",
        "architecture", "infrastructure", "user", "users", "username", "admin", "access",
        "settings", "config", "configuration", "configure", "error", "errors", "exception",
        "format", "formatted", "sync", "synchronize", "scan", "scanner", "print", "printer",
        "copy", "paste", "delete", "deleted", "save", "saved", "search", "engine",
        "engineer", "engineers", "engineering", "science", "scientific", "compute",
    },
    "customer-service": {
        "customer", "customers", "client", "clients", "support", "helpdesk", "refund",
        "refunds", "refunded", "complaint", "complaints", "complain", "complained",
        "apologize", "apologise", "apology", "apologies", "feedback", "issue", "issues",
        "problem", "problems", "resolve", "resolved", "resolution", "assist", "assistance",
        "assistant", "polite", "politely", "patience", "patient", "urgent", "urgently",
        "priority", "delay", "delayed", "delays", "shipping", "ship", "shipped", "delivery",
        "deliver", "delivered", "package", "packages", "parcel", "cancel", "canceled",
        "cancelled", "cancellation", "return", "returns", "returned", "replace", "replaced",
        "replacement", "warranty", "guarantee", "guaranteed", "inquiry", "enquiry", "request",
        "requests", "requested", "confirm", "confirmed", "confirmation", "response", "respond",
        "reply", "replied", "replies", "callback", "representative", "agent", "agents",
        "service", "services", "satisfaction", "satisfied", "unsatisfied", "frustrated",
        "frustrating", "frustration", "sorry", "welcome", "thank", "thanks", "grateful",
        "please", "solve", "solved", "solution", "solutions", "fix", "fixed", "compensate",
        "compensation", "exchange", "broken", "damaged", "missing", "wrong", "late", "fee",
        "fees", "charge", "charged", "charges", "receipt", "receipts", "bill", "bills",
        "billing", "invoice", "invoices", "account", "accounts", "balance", "subscription",
        "voucher", "coupon", "claim", "claims", "repair", "repairs", "ticket", "tickets",
        "helpful", "kind", "understanding", "listen", "listening", "clarify", "explain",
        "explained", "explanation", "trouble", "inconvenience", "concern", "concerns",
        "concerned", "escalate", "operator", "call", "caller", "phone", "helpline", "chat",
        "message", "messages", "contact", "reachable", "available", "unavailable", "status",
        "track", "tracking", "check", "checked", "verify", "verified", "order", "orders",
    },
    "sales": {
        "sell", "sells", "selling", "sold", "sale", "sales", "buy", "buys", "buying", "bought",
        "buyer", "buyers", "price", "prices", "pricing", "priced", "discount", "discounts",
        "offer", "offers", "offered", "deal", "deals", "bargain", "quote", "quotes", "budget",
        "budgets", "cost", "costs", "costly", "expensive", "cheap", "affordable", "value",
        "values", "profit", "profits", "profitable", "margin", "revenue", "commission",
        "commissions", "quota", "prospect", "prospects", "pitch", "demo", "contract",
        "contracts", "negotiate", "negotiation", "negotiations", "agreement", "agreements",
        "renew", "renewal", "bundle", "retail", "retailer", "wholesale", "purchase",
        "purchased", "purchases", "cart", "checkout", "payment", "payments", "pay", "paid",
        "paying", "cash", "credit", "debit", "deposit", "installment", "bid", "tender",
        "competitive", "competitor", "competitors", "demand", "supply", "supplier",
        "suppliers", "stock", "inventory", "catalog", "catalogue", "product", "products",
        "merchant", "vendor", "vendors", "distributor", "distribution", "store", "stores",
        "shop", "shops", "shopping", "shopper", "spend", "spent", "spending", "expense",
        "expenses", "dollar", "dollars", "pound", "pounds", "euro", "euros", "money",
        "wallet", "bonus", "rebate", "wholesale", "export", "import", "trade", "trader",
        "transaction", "transactions", "checkout", "refund", "commission", "seller", "sellers",
    },
    "marketing": {
        "market", "markets", "marketing", "brand", "brands", "branding", "campaign",
        "campaigns", "advert", "advertise", "advertisement", "advertising", "promo",
        "promotion", "promotions", "promote", "promoted", "slogan", "logo", "audience",
        "audiences", "reach", "engagement", "engage", "engaged", "viral", "content", "blog",
        "article", "articles", "video", "videos", "influencer", "social", "media", "channel",
        "channels", "newsletter", "launch", "launched", "trend", "trends", "trending",
        "metric", "metrics", "conversion", "traffic", "click", "clicks", "headline",
        "headlines", "banner", "brochure", "billboard", "press", "publicity", "sponsor",
        "sponsored", "sponsorship", "event", "events", "exhibition", "survey", "surveys",
        "poll", "segment", "awareness", "loyalty", "loyal", "keyword", "keywords", "ranking",
        "rating", "ratings", "creative", "visual", "publish", "published", "publisher",
        "magazine", "newspaper", "broadcast", "radio", "television", "commercial",
        "commercials", "public", "relations", "community", "follower", "followers",
        "subscriber", "subscribers", "design", "designer", "designs", "graphic", "graphics",
        "photo", "photos", "image", "images", "story", "stories", "share", "shared",
        "sharing", "comment", "comments", "view", "views", "viewer", "viewers", "popular",
        "famous", "celebrity", "reputation", "identity", "attract", "attractive", "appeal",
        "appealing", "persuade", "convince", "copy", "editor", "editorial", "journalist",
    },
    "hr": {
        "employee", "employees", "employer", "employers", "employ", "employed", "employment",
        "staff", "worker", "workers", "workforce", "crew", "personnel", "recruit", "recruiter",
        "recruitment", "recruiting", "training", "train", "trained", "trainer", "workshop",
        "workshops", "course", "courses", "mentor", "coaching", "coach", "payroll", "salary",
        "salaries", "wage", "wages", "benefit", "benefits", "perk", "vacation", "holiday",
        "holidays", "leave", "sick", "absence", "absent", "attendance", "shift", "shifts",
        "overtime", "remote", "workplace", "culture", "morale", "motivation", "performance",
        "evaluation", "resign", "resigned", "resignation", "quit", "retire", "retired",
        "retirement", "pension", "termination", "terminated", "discipline", "diversity",
        "inclusion", "welfare", "uniform", "supervisor", "coworker", "colleague", "colleagues",
        "intern", "internship", "probation", "handbook", "union", "strike", "hiring",
        "compensation", "insurance", "health", "safety", "labor", "labour", "occupation",
        "job", "jobs", "unemployed", "unemployment", "work", "working", "worked",
        "fulltime", "parttime", "schedule", "scheduled", "shift", "overtime", "bonus",
    },
    "business": {
        "business", "businesses", "company", "companies", "corporate", "corporation",
        "enterprise", "startup", "firm", "firms", "agency", "agencies", "office", "offices",
        "branch", "branches", "headquarters", "founder", "founders", "executive", "executives",
        "director", "directors", "board", "partner", "partners", "partnership", "investor",
        "investors", "investment", "investments", "invest", "invested", "capital", "fund",
        "funds", "funding", "finance", "financial", "accounting", "accountant", "audit",
        "tax", "taxes", "asset", "assets", "debt", "debts", "loan", "loans", "bank", "banks",
        "banking", "currency", "economy", "economic", "economics", "industry", "industrial",
        "industries", "strategy", "strategies", "strategic", "objective", "objectives",
        "goal", "goals", "plan", "plans", "planning", "planned", "project", "projects",
        "milestone", "deadline", "deadlines", "meeting", "meetings", "agenda", "report",
        "reports", "reported", "presentation", "presentations", "proposal", "proposals",
        "policy", "policies", "procedure", "procedures", "compliance", "regulation",
        "regulations", "legal", "law", "laws", "lawyer", "lawyers", "license", "licence",
        "patent", "risk", "risks", "quality", "efficiency", "efficient", "productivity",
        "productive", "operation", "operations", "operational", "logistics", "management",
        "manage", "managed", "manager", "managers", "leadership", "leader", "leaders",
        "department", "departments", "team", "teams", "division", "quarter", "annual",
        "annually", "growth", "grow", "expand", "expansion", "merge", "merger", "ceo",
        "chairman", "president", "chief", "organization", "organisation", "organize",
        "global", "international", "domestic", "local", "sector", "economy", "commercial",
        "wealth", "income", "salary", "budget", "billion", "million", "percent", "percentage",
        "rate", "rates", "growth", "decline", "increase", "decrease", "target", "targets",
        "achieve", "achieved", "result", "results", "outcome", "success", "successful",
        "decision", "decisions", "decide", "decided", "approval", "approve", "approved",
        "permission", "signature", "signed", "document", "documents", "record", "records",
        "office", "secretary", "owner", "owners", "ownership", "share", "shares", "shareholder",
        "stakeholder", "enterprise", "consulting", "consultant", "adviser", "advisor",
        "advice", "guide", "guideline", "guidelines", "standard", "standards", "process",
    },
}

def classify_word(word_lower):
    for track, kw_set in TRACK_KEYWORDS.items():
        if word_lower in kw_set:
            return track
    return None

def main():
    with open(WORDS_PUBLIC, encoding="utf-8") as f:
        words = json.load(f)

    before_counts = {}
    for w in words:
        before_counts[w["field"]] = before_counts.get(w["field"], 0) + 1

    # Track already-existing (word_lower, field) to avoid duplicating curated entries
    existing_keys = {(w["word"].lower(), w["field"]) for w in words}

    kept = []
    removed = []
    moved = []

    for w in words:
        wl = w["word"].lower()
        # Preserve curated specialist entries untouched
        if w["field"] != "general":
            w.setdefault("auto_classified", False)
            w.setdefault("meaning_reviewed", True)
            kept.append(w)
            continue

        # Flag and remove explicit vulgar/profane entries from published dataset
        if wl in PROFANITY_AND_VULGAR:
            removed.append({"word": w["word"], "meaning": w["meaning"], "reason": "profanity_or_explicit"})
            continue

        # Mark unreviewed FreeDict meanings transparently
        w["meaning_reviewed"] = False

        new_track = classify_word(wl)
        if new_track and (wl, new_track) not in existing_keys:
            w["field"] = new_track
            w["auto_classified"] = True
            existing_keys.add((wl, new_track))
            moved.append({"word": w["word"], "from": "general", "to": new_track})
        else:
            w["auto_classified"] = False

        kept.append(w)

    after_counts = {}
    for w in kept:
        after_counts[w["field"]] = after_counts.get(w["field"], 0) + 1

    with open(WORDS_PUBLIC, "w", encoding="utf-8") as f:
        json.dump(kept, f, ensure_ascii=False, indent=2)
    with open(WORDS_ROOT, "w", encoding="utf-8") as f:
        json.dump(kept, f, ensure_ascii=False, indent=2)

    os.makedirs("reports", exist_ok=True)
    report = {
        "total_before": len(words),
        "total_after": len(kept),
        "removed_count": len(removed),
        "moved_count": len(moved),
        "before_counts": before_counts,
        "after_counts": after_counts,
        "removed": removed,
        "moved_sample_by_track": {
            t: [m["word"] for m in moved if m["to"] == t][:25]
            for t in TRACK_KEYWORDS
        },
    }
    with open(REPORT_PATH, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)

    print("BEFORE:", before_counts)
    print("AFTER :", after_counts)
    print(f"REMOVED ({len(removed)}):", [r["word"] for r in removed])
    print(f"MOVED   ({len(moved)} words reclassified from general into specialist tracks!)")

if __name__ == "__main__":
    main()
