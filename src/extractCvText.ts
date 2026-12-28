/**
 * Lazy-loaded, 100% client-side CV text extractor for PDF, DOCX, TXT, and MD files.
 * Files stay strictly inside browser memory and are never uploaded to any server.
 * Neither parser library is downloaded until the user actually selects a PDF or DOCX file.
 */
export async function extractCvText(file: File): Promise<string> {
  if (file.size > 15 * 1024 * 1024) {
    throw new Error("حجم الملف كبير جدًا (الحد الأقصى 15 ميجابايت). جرّب نسخة أخف أو انسخ النص.");
  }

  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();

  // Plain text / Markdown
  if (name.endsWith(".txt") || name.endsWith(".md") || type === "text/plain" || type === "text/markdown") {
    return (await file.text()).trim();
  }

  // Legacy binary Word (.doc)
  if (name.endsWith(".doc") && !name.endsWith(".docx")) {
    throw new Error("صيغة .doc القديمة مش مدعومة في المتصفح — احفظ الملف بصيغة .docx أو .pdf أو انسخ النص والصقه.");
  }

  // Modern Word (.docx)
  if (
    name.endsWith(".docx") ||
    type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    let mammoth;
    try {
      const mammothMod = await import("mammoth");
      mammoth = mammothMod.default ?? mammothMod;
    } catch {
      throw new Error("تعذّر تحميل أداة قراءة ملفات Word — اتأكد من الاتصال بالإنترنت أو الصق النص يدويًا.");
    }
    const arrayBuffer = await file.arrayBuffer();
    const res = await mammoth.extractRawText({ arrayBuffer });
    const text = (res.value ?? "").trim();
    if (text.length < 25) {
      throw new Error("ملف Word ده فاضي أو عبارة عن صور بدون نص قابل للقراءة — اتأكد إنه يحتوي على نص عادي.");
    }
    return text;
  }

  // PDF (.pdf)
  if (name.endsWith(".pdf") || type === "application/pdf") {
    let pdfjs, workerMod;
    try {
      [pdfjs, workerMod] = await Promise.all([
        import("pdfjs-dist"),
        import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
      ]);
    } catch {
      throw new Error("تعذّر تحميل أداة قراءة ملفات PDF — اتأكد من الاتصال بالإنترنت أو الصق النص يدويًا.");
    }
    pdfjs.GlobalWorkerOptions.workerSrc = workerMod.default;

    const data = new Uint8Array(await file.arrayBuffer());
    const loadingTask = pdfjs.getDocument({ data });
    const doc = await loadingTask.promise;
    const pagesToRead = Math.min(doc.numPages, 15);
    const parts: string[] = [];

    for (let p = 1; p <= pagesToRead; p++) {
      const page = await doc.getPage(p);
      const content = await page.getTextContent();
      const pageText = content.items
        .map(item => ("str" in item ? item.str : ""))
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();
      if (pageText) parts.push(pageText);
    }

    await loadingTask.destroy();
    const fullText = parts.join("\n").trim();
    if (fullText.length < 25) {
      throw new Error(
        "يبدو إن ملف الـ PDF عبارة عن صورة ممسوحة ضوئيًا (Scanned) بدون نص قابل للنسخ. افتحه واحفظ نسخة نصية ATS أو الصق النص يدويًا."
      );
    }
    return fullText;
  }

  throw new Error("صيغة الملف غير مدعومة. ارفع ملف PDF أو Word (.docx) أو TXT/MD.");
}
