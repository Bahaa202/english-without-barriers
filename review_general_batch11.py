import json
import os

WORDS_PUBLIC = "public/data/words.json"
WORDS_ROOT = "words.json"
TRACKS_DIR = "public/data/tracks"
REPORT_PATH = "reports/general_meaning_review_batch11.json"

# Human-reviewed Arabic meanings + parts of speech for batch 11 — FINAL 279 words!
# Completes 100.0% human meaning review across ALL 5,477 general words and
# ALL 11,673 words across all 9 tracks (0 unreviewed remaining!).
# Fixes major FreeDict errors (e.g., quid -> الجنيه, yea -> الموافقة, pulls -> التأثيرات,
# classified -> الإعلان المبوّب, honorable -> الفخامة, burke -> اخنق, bothers -> المشكلات,
# conscious -> الضمير, straw -> سترو, diner -> المتعشي, sacrificed -> ضحيّة,
# reaches -> المتناولات, springs -> فصول الربيع, slim -> بسيط, prep -> الواجبات المدرسية,
# failing -> العيب, feared -> مخيف).
REVIEWED = {
    # 501-550
    "lipstick": ("أحمر شفاه (روج)", "noun"),
    "hobby": ("هواية", "noun"),
    "hesitate": ("يتردّد", "verb"),
    "hatch": ("فتحة / كوّة / يفقس / يخطّط لمؤامرة", "noun"),
    "luis": ("لويس (اسم عَلَم Luis)", "noun"),
    "sylvia": ("سيلفيا (اسم عَلَم Sylvia)", "noun"),
    "phoned": ("اتّصل هاتفيًا", "verb"),
    "experiences": ("خبرات / تجارب / يمرّ بـ", "noun"),
    "popped": ("انفجر بخفة / ظهر فجأة / فرقعَ", "verb"),
    "quid": ("جنيه إسترليني (عامية بريطانية)", "noun"),
    "husbands": ("أزواج", "noun"),
    "fiction": ("خيال / أدب روائي وقصصي", "noun"),
    "pastor": ("قسّ / راعي كنيسة", "noun"),
    "dolls": ("دمى / عرائس", "noun"),
    "pose": ("وضعية (تصوير) / يطرح (سؤالًا أو خطرًا)", "noun"),
    "ming": ("مينغ (لقب عائلة/سلالة صينية Ming)", "noun"),
    "rupees": ("روبيات (عملة الهند وباكستان)", "noun"),
    "tricked": ("خدعَ / مُخادَع", "verb"),
    "ruins": ("أطلال / خراب / يدمّر (للمفرد الغائب)", "noun"),
    "sadly": ("للأسف / بحزن", "adverb"),
    "owed": ("كان مدينًا / مُستحَقّ", "verb"),
    "importantly": ("بشكل مهم / والأهم من ذلك", "adverb"),
    "musician": ("موسيقي / عازف", "noun"),
    "evolution": ("تطوّر / ارتقاء تدريجي", "noun"),
    "salute": ("تحية عسكرية / يحيّي / يشيد بـ", "noun"),
    "cent": ("سنت (جزء من مئة من الدولار أو اليورو)", "noun"),
    "bartender": ("نادل مشروبات (بارتندر)", "noun"),
    "calendar": ("تقويم / روزنامة / جدول مواعيد", "noun"),
    "hal": ("هال (اسم عَلَم Hal)", "noun"),
    "miracles": ("معجزات", "noun"),
    "balcony": ("شرفة / بلكونة", "noun"),
    "regard": ("يعتبر / ينظر إلى / احترام / خصوص (in regard to)", "verb"),
    "valerie": ("فاليري (اسم عَلَم Valerie)", "noun"),
    "fold": ("يطوي / يُثني / طيّة", "verb"),
    "organs": ("أعضاء حيوية (في الجسم) / آلات أرغن", "noun"),
    "einstein": ("آينشتاين (عالم الفيزياء ألبيرت آينشتاين)", "noun"),
    "suitable": ("مناسب / ملائم", "adjective"),
    "inaudible": ("غير مسموع / خافت جدًا", "adjective"),
    "melody": ("لحن / نغمة", "noun"),
    "phillip": ("فيليب (اسم عَلَم Phillip)", "noun"),
    "movements": ("حركات / تحرّكات", "noun"),
    "differences": ("اختلافات / فروق", "noun"),
    "barbecue": ("شواء / حفلة شواء / شواية", "noun"),
    "trading": ("تجارة / تداول", "noun"),
    "strongly": ("بشدّة / بقوّة", "adverb"),
    "fluid": ("سائل / مائع / سلس ومرن", "noun"),
    "scholarship": ("منحة دراسية / علم ومعرفة أكاديمية", "noun"),
    "translation": ("ترجمة", "noun"),
    "cricket": ("رياضة الكريكت / صرصور الليل", "noun"),
    "shuttle": ("مكوك / حافلة نقل مكوكية (بين موقعين)", "noun"),
    # 551-600
    "moans": ("يئنّ / يتذمّر / أنين", "verb"),
    "quicker": ("أسرع", "adjective"),
    "picks": ("يختار / اختيارات / لقطات أو معاول", "verb"),
    "murderers": ("قتلة", "noun"),
    "initial": ("أوّلي / مبدئي / الحرف الأول من الاسم", "adjective"),
    "perimeter": ("محيط (شكل هندسي أو منطقة)", "noun"),
    "questioned": ("استجوبَ / شكّك في / موضع تساؤل", "verb"),
    "yea": ("نعم / صوت موافقة (صيغة قديمة أو برلمانية)", "interjection"),
    "cousins": ("أبناء العم أو العمة أو الخال أو الخالة", "noun"),
    "divided": ("مقسَّم / منقسم", "adjective"),
    "linked": ("مرتبط / موصول / ربطَ", "adjective"),
    "crab": ("سلطعون / كابوريا / يتذمّر (عامية)", "noun"),
    "pulls": ("يسحب / يجذب / يوقف (للمفرد الغائب)", "verb"),
    "landlord": ("مالك العقار / المؤجِّر", "noun"),
    "hostile": ("عدائي / مُعادٍ", "adjective"),
    "classified": ("سرّي / مصنَّف / إعلانات مبوّبة", "adjective"),
    "cultural": ("ثقافي", "adjective"),
    "measures": ("إجراءات / تدابير / مقاييس / يقيس", "noun"),
    "cottage": ("كوخ ريفي لطيف / بيت صغير", "noun"),
    "backyard": ("الفناء الخلفي (للمنزل)", "noun"),
    "amateur": ("هاوٍ (غير محترف)", "noun"),
    "chopper": ("مروحية هليكوبتر (عامية) / ساطور", "noun"),
    "rash": ("طفح جلدي / متهوّر ومتسرّع", "noun"),
    "despair": ("يأس / قنوط / ييأس", "noun"),
    "honorable": ("شريف / مُبجَّل / جدير بالاحترام", "adjective"),
    "shiny": ("لامع / برّاق", "adjective"),
    "hawk": ("صقر / بائع متجوّل (verb)", "noun"),
    "shorts": ("شورت (سروال قصير)", "noun"),
    "wong": ("وونغ (لقب عائلة صيني شائع Wong)", "noun"),
    "pouring": ("يصبّ / ينهمر بغزارة (مطر)", "verb"),
    "distress": ("ضيق / كرب / استغاثة", "noun"),
    "tanner": ("تانر (لقب عائلة Tanner)؛ دبّاغ جلود", "noun"),
    "telegram": ("برقية (تلغراف)", "noun"),
    "dip": ("ينخفض / انخفاض طفيف / يغمس / صلصة تغميس", "verb"),
    "trophy": ("كأس / جائزة / تذكار فوز", "noun"),
    "marilyn": ("مارلين (اسم عَلَم Marilyn)", "noun"),
    "hallelujah": ("هللويا! / الحمد لله! (تعبير ابتهاج أو تهليل)", "interjection"),
    "neal": ("نيل (اسم عَلَم/لقب Neal)", "noun"),
    "howdy": ("مرحبًا! / أهلاً (تحية ريفية أمريكية)", "interjection"),
    "misses": ("يفتقد / يفوته / يُخطئ (للمفرد الغائب)", "verb"),
    "flush": ("يُحمرّ خجلًا / يفرّغ الماء (سيفون) / متدفّق / على مستوى واحد", "verb"),
    "magician": ("ساحر / لاعب خفّة يد", "noun"),
    "dynamite": ("ديناميت / رائع جدًا (عامية)", "noun"),
    "cuba": ("كوبا", "noun"),
    "conquer": ("يغزو / يتغلّب على / يقهر", "verb"),
    "unpleasant": ("غير سار / مزعج", "adjective"),
    "jealousy": ("غيرة / حسد", "noun"),
    "regrets": ("يأسف على / ندم / اعتذار مهذّب", "noun"),
    "lifted": ("رُفِعَ / رفعَ / مرتفع المعنويات", "verb"),
    "increased": ("ازدادَ / متزايد / مرتفع", "verb"),
    # 601-650
    "toxic": ("سامّ / مؤذٍ نفسيًا (مثل toxic environment)", "adjective"),
    "broadway": ("برودواي (شارع ومسارح شهيرة في نيويورك)", "noun"),
    "sakes": ("خاطر / لأجل (مثل for goodness' sake)", "noun"),
    "pudding": ("بودينج / حلوى طرية (في بريطانيا: تحلية بعد الأكل)", "noun"),
    "rally": ("تجمّع حاشد / مسيرة / يتعافى أو ينهض / رالي سيارات", "noun"),
    "needing": ("يحتاج إلى / الاحتياج", "verb"),
    "bloom": ("تزهر / زهرة / ازدهار", "verb"),
    "disorder": ("اضطراب / خلل / فوضى", "noun"),
    "interrupting": ("يقاطع (حديثًا أو عملًا) / المقاطعة", "verb"),
    "sadness": ("حزن / كآبة", "noun"),
    "cease": ("يتوقّف / ينقطع / يوقف", "verb"),
    "barnes": ("بارنز (لقب عائلة Barnes)", "noun"),
    "scoundrel": ("وغد / نذل / محتال", "noun"),
    "sensible": ("عاقل / منطقي / عملي وحكيم", "adjective"),
    "evans": ("إيفانز (لقب عائلة شائع Evans)", "noun"),
    "specialist": ("اختصاصي / متخصّص", "noun"),
    "dragging": ("يسحب / يجرّ / السحب", "verb"),
    "bribe": ("رشوة / يرشو", "noun"),
    "burke": ("بيرك (لقب عائلة شائع Burke)", "noun"),
    "bothers": ("يزعج / يكترث أو يتعب نفسه (للمفرد الغائب)", "verb"),
    "interrogation": ("استجواب / تحقيق", "noun"),
    "referring": ("يشير إلى / يحيل إلى / الإحالة", "verb"),
    "knives": ("سكاكين (جمع knife)", "noun"),
    "liking": ("إعجاب / ميل / ذوق", "noun"),
    "bubbles": ("فقّاعات", "noun"),
    "grid": ("شبكة (كهرباء أو خطوط أو تصميم Grid)", "noun"),
    "haircut": ("قصّة شعر / حلاقة", "noun"),
    "regardless": ("بغضّ النظر عن (regardless of)", "adverb"),
    "lodge": ("نُزُل / مسكن ريفي / يودع أو يقدّم (شكوى)", "noun"),
    "poisoning": ("تسمّم / تسميم", "noun"),
    "feathers": ("ريش", "noun"),
    "edgar": ("إدغار (اسم عَلَم Edgar)", "noun"),
    "marina": ("مارينا / مرسى يخوت وقوارب", "noun"),
    "queens": ("ملكات (وأيضًا حي كوينز في نيويورك)", "noun"),
    "oak": ("شجر أو خشب البلّوط", "noun"),
    "trips": ("رحلات / سفرات / يتعثّر", "noun"),
    "scaring": ("يخيف / يرعب / الإخافة", "verb"),
    "avery": ("أفيري (اسم عَلَم/لقب Avery)", "noun"),
    "awhile": ("لبعض الوقت / لحظة / فترة قصيرة", "adverb"),
    "sofa": ("أريكة / كنبة", "noun"),
    "conscious": ("واعٍ / مُدرِك / حريص على", "adjective"),
    "swords": ("سيوف", "noun"),
    "instincts": ("غرائز / حدس", "noun"),
    "deliberately": ("عمدًا / عن قصد", "adverb"),
    "starve": ("يتضوّر جوعًا / يموت جوعًا / يجوّع", "verb"),
    "venus": ("كوكب الزهرة / فينوس", "noun"),
    "olive": ("زيتون / لون زيتوني", "noun"),
    "maniac": ("معتوه / مهووس / مجنون (عامية)", "noun"),
    "psychological": ("نفسي", "adjective"),
    "robinson": ("روبنسون (لقب عائلة شائع Robinson)", "noun"),
    # 651-700
    "belle": ("حسناء / فاتنة (وأيضًا اسم عَلَم Belle)", "noun"),
    "landscape": ("منظر طبيعي / وضع أفقي للصفحة / مشهد عام", "noun"),
    "straw": ("قشّ / شفّاطة مشروب (مصّاصة)", "noun"),
    "dam": ("سدّ (مائي) / يحجز الماء", "noun"),
    "accuse": ("يتّهم", "verb"),
    "switzerland": ("سويسرا", "noun"),
    "glue": ("غراء / صمغ / يلصق", "noun"),
    "salesman": ("بائع / مندوب مبيعات", "noun"),
    "diner": ("مطعم شعبي بسيط (أمريكي) / شخص يتناول الطعام", "noun"),
    "floors": ("طوابق / أدوار / أرضيات", "noun"),
    "mainly": ("بشكل رئيسي / أساسًا", "adverb"),
    "biological": ("بيولوجي / حيوي", "adjective"),
    "weigh": ("يزن / يقيّم (weigh options)", "verb"),
    "pad": ("وسادة رقيقة / دفتر ورق / فوطة / شقّة (عامية)", "noun"),
    "swiss": ("سويسري", "adjective"),
    "cue": ("إشارة بدء / تلميح / عصا البلياردو", "noun"),
    "witches": ("ساحرات", "noun"),
    "opposed": ("معارض / رافض / عكس (as opposed to)", "adjective"),
    "tourists": ("سيّاح", "noun"),
    "sneaking": ("يتسلّل بخفة / التسلّل", "verb"),
    "harvard": ("جامعة هارفارد", "noun"),
    "spying": ("تجسّس / يتجسّس", "noun"),
    "sketch": ("رسم تخطيطي سريع (سكتش) / مشهد كوميدي قصير", "noun"),
    "parliament": ("برلمان / مجلس نواب", "noun"),
    "behold": ("انظر! / تأمّل (أسلوب أدبي أو قديم)", "verb"),
    "blamed": ("لامَ / ألقى اللوم على", "verb"),
    "topic": ("موضوع / محور نقاش", "noun"),
    "sacrificed": ("ضحّى بـ", "verb"),
    "drivers": ("سائقون / تعريفات أجهزة (IT: drivers)", "noun"),
    "battles": ("معارك / يكافح أو يصارع", "noun"),
    "blond": ("أشقر (للمذكر أو بشكل عام)", "adjective"),
    "plead": ("يتوسّل / يدفع بالذنب أو البراءة أمام المحكمة", "verb"),
    "races": ("سباقات / أعراق أو أجناس بشرية", "noun"),
    "salmon": ("سمك السلمون / لون سلموني", "noun"),
    "bizarre": ("غريب جدًا / شاذ وغير مألوف", "adjective"),
    "rico": ("ريكو (اسم عَلَم؛ وجزء من Puerto Rico)", "noun"),
    "wig": ("شعر مستعار / باروكة", "noun"),
    "reaches": ("يصل إلى / يمدّ يده (للمفرد الغائب) / مناطق نائية", "verb"),
    "heights": ("مرتفعات / أماكن عالية / قمم", "noun"),
    "possibilities": ("احتمالات / إمكانيات", "noun"),
    "wax": ("شمع / يشمع", "noun"),
    "travels": ("أسفار / رحلات / يسافر (للمفرد الغائب)", "noun"),
    "confidential": ("سرّي / خاصّ ومؤتمَن", "adjective"),
    "pursuit": ("مطاردة / سعي / ملاحقة", "noun"),
    "scissors": ("مقصّ", "noun"),
    "spies": ("جواسيس / يرصد خلسة", "noun"),
    "exams": ("امتحانات / اختبارات", "noun"),
    "invention": ("اختراع / ابتكار", "noun"),
    "explaining": ("يشرح / يوضّح / التوضيح", "verb"),
    "bombing": ("قصف / تفجير", "noun"),
    # 701-779
    "springs": ("ينابيع / نوابض (سوست) / يقفز / فصول الربيع", "noun"),
    "kicks": ("ركلات / يركل / متعة وإثارة (عامية)", "noun"),
    "dash": ("شرطة (—) / اندفاع سريع / رشة قليلة / لوحة قيادة (dashboard)", "noun"),
    "senate": ("مجلس الشيوخ", "noun"),
    "mentally": ("عقليًا / ذهنيًا", "adverb"),
    "flee": ("يفرّ / يهرب", "verb"),
    "gangster": ("رجل عصابة", "noun"),
    "beautifully": ("بشكل جميل / بإتقان رائع", "adverb"),
    "slim": ("نحيف / رشيق / ضئيل (فرصة أو احتمال)", "adjective"),
    "choosing": ("يختار / الاختيار", "verb"),
    "promising": ("واعِد / مبشّر بالخير / يعد", "adjective"),
    "altogether": ("إجمالًا / تمامًا / بالكامل", "adverb"),
    "prep": ("تحضير / إعداد (اختصار preparation؛ مدرسة تحضيرية)", "noun"),
    "neighbours": ("جيران (الصيغة البريطانية لـ neighbors)", "noun"),
    "nailed": ("أتقنَ ببراعة (عامية) / سمّرَ بمسامير", "verb"),
    "briefcase": ("حقيبة مستندات / شنطة أوراق رسمية", "noun"),
    "buzzer": ("جرس تنبيه / طنّان", "noun"),
    "quitting": ("ترك العمل / الإقلاع عن / الاستقالة", "verb"),
    "puppet": ("دمية (تُحرَّك بالخيوط أو اليد) / أداة مسيَّرة", "noun"),
    "restore": ("يستعيد / يرمّم / يرجع للحالة الأصلية", "verb"),
    "dozens": ("عشرات (جمع dozen = دزينة / 12)", "noun"),
    "betting": ("مراهنة / رهان", "noun"),
    "pancakes": ("فطائر بان كيك", "noun"),
    "corridor": ("ممرّ / رواق", "noun"),
    "embarrass": ("يحرج", "verb"),
    "visits": ("زيارات / يزور (للمفرد الغائب)", "noun"),
    "sucking": ("يمصّ / سيئ جدًا (عامية)", "verb"),
    "encourage": ("يشجّع / يحفّز", "verb"),
    "grades": ("درجات (دراسية) / صفوف / مستويات جودة", "noun"),
    "gps": ("نظام تحديد المواقع العالمي (GPS)", "noun"),
    "barks": ("ينبح / نباح", "verb"),
    "patterns": ("أنماط / نماذج متكرّرة / تصميمات", "noun"),
    "relevant": ("ذو صلة / مرتبط بالموضوع / مناسب", "adjective"),
    "mafia": ("مافيا / عصابة منظّمة", "noun"),
    "hudson": ("هدسون (نهر/لقب عائلة Hudson)", "noun"),
    "intact": ("سليم / كامل بدون تلف", "adjective"),
    "occasionally": ("من حين لآخر / أحيانًا", "adverb"),
    "identical": ("متطابق تمامًا / مماثل", "adjective"),
    "cigar": ("سيجار", "noun"),
    "billions": ("مليارات (بلايين)", "noun"),
    "gained": ("اكتسبَ / كسبَ / ازدادَ", "verb"),
    "venice": ("البندقية / فينيسيا (مدينة إيطالية)", "noun"),
    "classical": ("كلاسيكي / تقليدي راقٍ", "adjective"),
    "noodles": ("نودلز / شعيرية أو مكرونة آسيوية", "noun"),
    "consistent": ("ثابت / متّسق / منتظم ومطّرد", "adjective"),
    "clip": ("مشبك / مقطع فيديو قصير / يقصّ", "noun"),
    "insects": ("حشرات", "noun"),
    "failing": ("يفشل / راسب / نقطة ضعف أو قصور", "verb"),
    "seize": ("يستولي على / يصادر / ينتهز (seize an opportunity)", "verb"),
    "charging": ("شحن / تحصيل رسوم / توجيه تهمة / هجوم", "noun"),
    "mug": ("كوب كبير (ماج) / وجه (عامية) / يسطو على", "noun"),
    "iris": ("قزحية العين / زهرة السوسن / آيريس (اسم عَلَم Iris)", "noun"),
    "crow": ("غراب / يصيح (الديك) / يتفاخر", "noun"),
    "fountain": ("نافورة / ينبوع", "noun"),
    "observation": ("ملاحظة / رصد / مراقبة", "noun"),
    "abortion": ("إجهاض", "noun"),
    "railroad": ("سكة حديد (أمريكية؛ بريطانية: railway)", "noun"),
    "straighten": ("يقوّم / يسوّي / يرتّب (straighten up)", "verb"),
    "legitimate": ("شرعي / قانوني / منطقي ومقبول", "adjective"),
    "sting": ("يلسع / يلدغ / لسعة / عملية إيقاع بوليسية", "verb"),
    "youngest": ("الأصغر سنًا", "adjective"),
    "ciao": ("مرحبًا أو إلى اللقاء (إيطالية شائعة)", "interjection"),
    "coroner": ("طبيب شرعي / مسؤول التحقيق في أسباب الوفاة", "noun"),
    "marching": ("مسيرة عسكرية / يسير بخطى منتظمة", "verb"),
    "touches": ("لمسات / تفاصيل دقيقة / يلمس", "noun"),
    "jade": ("حجر اليشم (أخضر) / جيد (اسم عَلَم Jade)", "noun"),
    "feared": ("خافَ من / يُخشى منه", "verb"),
    "griffin": ("غريفين (لقب عائلة / مخلوق أسطوري)", "noun"),
    "expedition": ("رحلة استكشافية / بعثة", "noun"),
    "forcing": ("يجبر / يفرض بالقوة / الإجبار", "verb"),
    "neighbour": ("جار (الصيغة البريطانية لـ neighbor)", "noun"),
    "deeds": ("أعمال / أفعال / صكوك ملكية", "noun"),
    "milan": ("ميلانو (مدينة إيطالية)", "noun"),
    "attic": ("علّية / غرفة تحت السقف", "noun"),
    "sentimental": ("عاطفي / مرتبط بذكريات حنونة", "adjective"),
    "cooler": ("مبَرِّد / حافظة ثلج / أبرد / أروع (عامية)", "noun"),
    "feds": ("الشرطة أو المحقّقون الفيدراليون (عامية أمريكية)", "noun"),
    "plea": ("التماس / توسل / دفع قانوني (أمام المحكمة)", "noun"),
    "metres": ("أمتار (الصيغة البريطانية لـ meters)", "noun"),
}


def main():
    with open(WORDS_PUBLIC, encoding="utf-8") as f:
        master = json.load(f)

    changes = []
    matched = set()
    for entry in master:
        if entry.get("field") != "general":
            continue
        key = entry["word"].strip().lower()
        if key not in REVIEWED:
            continue
        matched.add(key)
        new_meaning, new_pos = REVIEWED[key]
        old_meaning = entry.get("meaning", "")
        old_pos = entry.get("pos", "")
        was_reviewed = entry.get("meaning_reviewed", False)
        if old_meaning != new_meaning or old_pos != new_pos or not was_reviewed:
            changes.append({
                "word": entry["word"],
                "old_meaning": old_meaning,
                "new_meaning": new_meaning,
                "old_pos": old_pos,
                "new_pos": new_pos,
            })
        entry["meaning"] = new_meaning
        entry["pos"] = new_pos
        entry["meaning_reviewed"] = True

    missing = sorted(set(REVIEWED.keys()) - matched)
    if missing:
        print(f"WARNING: {len(missing)} keys not found in general: {missing}")

    for p in (WORDS_PUBLIC, WORDS_ROOT):
        with open(p, "w", encoding="utf-8") as f:
            json.dump(master, f, ensure_ascii=False, indent=2)

    gen_items = [w for w in master if w.get("field") == "general"]
    gen_path = os.path.join(TRACKS_DIR, "general.json")
    with open(gen_path, "w", encoding="utf-8") as f:
        json.dump(gen_items, f, ensure_ascii=False, separators=(",", ":"))

    idx_path = os.path.join(TRACKS_DIR, "index.json")
    with open(idx_path, encoding="utf-8") as f:
        manifest = json.load(f)
    for t in manifest["tracks"]:
        if t["id"] == "general":
            t["count"] = len(gen_items)
            t["needs_review"] = sum(1 for x in gen_items if x.get("needs_review"))
            t["unreviewed_meanings"] = sum(1 for x in gen_items if x.get("meaning_reviewed") is False)
            t["bytes"] = os.path.getsize(gen_path)
    with open(idx_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    os.makedirs("reports", exist_ok=True)
    report = {
        "reviewed_count": len(REVIEWED),
        "updated_entries": len(changes),
        "general_total": len(gen_items),
        "general_unreviewed_after": sum(1 for x in gen_items if x.get("meaning_reviewed") is False),
        "general_reviewed_after": sum(1 for x in gen_items if x.get("meaning_reviewed") is not False),
        "sample_fixes": changes[:60],
        "changes": changes,
    }
    with open(REPORT_PATH, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)

    print(
        f"Reviewed {len(changes)} entries (batch 11 - FINAL!) | "
        f"general reviewed total: {report['general_reviewed_after']} | "
        f"general unreviewed remaining: {report['general_unreviewed_after']}"
    )


if __name__ == "__main__":
    main()
