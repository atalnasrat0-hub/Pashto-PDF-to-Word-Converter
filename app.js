// ===== Translations: Kandahari Pashto (default) & English =====
const translations = {
  ps: {
    pageTitle: "پښتو لیک‌بدل — PDF څخه Word ته",
    langButton: "English",
    tagline: "د PDF فایلونه په آسانه توګه Word ته واړوئ",
    privacyBadge: "🔒 ستاسو فایلونه په بشپړه توګه خوندي دي — هیڅ شی سرور ته نه ځي",
    heroTitle: "هر ډول پښتو PDF په Word (.docx) بدل کړئ",
    heroSubtitle:
      "که ستاسو فایل د لیکلو وړ وي یا سکن سوی (عکس)، زموږ وسیله یې په سمه پښتو املا، دقیق واټن او له ښي خوا څخه چپ خوا ته درته اړوي.",
    dropTitle: "خپل PDF فایل دلته راکش کړئ یا کلیک وکړئ",
    dropHint: "د ډیجیټل او سکن سویو دواړو PDF فایلونو ملاتړ کوي",
    selectFile: "د فایل انتخاب",
    modeLabel: "د لوستلو طریقه:",
    modeAuto: "په خپله (Auto)",
    modeText: "لیکلی PDF",
    modeOcr: "سکن سوی (OCR)",
    advSummary: "پرمختللي تنظیمات (د کلمو واټن، کرښي، املا او Word بڼه)",
    spaceRatioLabel: "د کلمو د واټن حساسیت:",
    spaceNormal: "نورمال (0.14)",
    spaceTight: "تنګ Megasoft (0.09)",
    spaceWide: "پراخ (0.20)",
    digitsLabel: "د شمېرو بڼه:",
    digitsNone: "بې له بدلون څخه",
    digitsPashto: "پښتو شمېري (۰-۹)",
    digitsWestern: "انګلیسي شمېري (0-9)",
    styleLabel: "لیکدود:",
    styleNone: "لیکدود مه بدلوه",
    styleKandahari: "کندهاری (کي، یې، سو)",
    styleEastern: "مشرقي (کې، یې، شو)",
    optJoinLines: "د یوه پرګراف ماتي سوي کرښي سره وتړه",
    optFixLigatures: "د PDF سرچپه لیګېچري سم کړه (اسالم ← اسلام)",
    optFixPunctuation: "لیکنښي سمي کړه (؟ ، ؛)",
    optFixMinistryGlyphs: "د زړو کتابونو کوډونه سم کړه (3/4/5←ې، 6←ډ، 7←ړ، 8←ږ)",
    optPageBreak: "هر مخ په Word کي پر جلا صفحه پیل کړه",
    feat1Title: "چټک او وړیا",
    feat1Desc: "ټول کار ستاسو په براوزر کي ترسره کیږي، هیڅ حساب یا پیسو ته اړتیا نسته.",
    feat2Title: "د سکن سویو فایلونو OCR",
    feat2Desc: "ان هغه پښتو کتابونه چي د عکس په بڼه دي، په متن بدلوي.",
    feat3Title: "پر هر موبایل او کمپیوټر",
    feat3Desc: "په آیفون، انډرایډ، ټابلیټ او کمپیوټر کي په پوره اسانتیا کار کوي.",
    footerText: "© ۲۰۲۶ پښتو لیک‌بدل — د پښتو ژبي لپاره جوړ سوی",
    previewTitle: "د PDF پاڼي",
    extractBtn: "متن راوباسه",
    cancelExtract: "لغوه کول",
    downloadDocx: "Word (.docx) ښکته کړئ",
    ocrRetryBtn: "بیا د OCR په مرسته راوباسه",
    extractingBtn: "کار روان دی...",
    clearFile: "پاکول",
    resultTitle: "راایستل سوی متن",
    copyText: "کاپي کول",
    copiedText: "کاپي سو!",
    ocrNoteAfterText:
      "که متن سم نه ښکاري، جلا (تورو-تورو) وي یا سره ګډوډ (mushed) وي، نو مهرباني وکړئ د OCR په مرسته یې بیا راوباسئ.",
    resultHint:
      "تاسو کولای سئ دلته متن سم کړئ او بیا د Word (.docx) فایل په توګه ښکته کړئ.",
    invalidFile: "مهرباني وکړئ یوازي د PDF فایل انتخاب کړئ.",
    pdfLibMissing: "PDF.js کتابتون بار نه سو. د انټرنیټ اړیکه وګورئ.",
    ocrLibMissing: "Tesseract.js (OCR) کتابتون بار نه سو. د انټرنیټ اړیکه وګورئ.",
    docxLibMissing: "docx کتابتون بار نه سو. د انټرنیټ اړیکه وګورئ.",
    emptyTextError: "د Word فایل جوړولو لپاره لومړی متن راوباسئ یا ولیکئ.",
    extractCancelled: "د متن راایستلو پروسه لغوه سوه.",
    docxDone: (name) => `${name} په بریالیتوب ښکته سو.`,
    docxError: "د Word (.docx) فایل په جوړولو کي ستونزه راغله.",
    loadingPdf: (name, sizeMB) => `${name} (${sizeMB} MB) لوستل کیږي...`,
    pdfLoaded: (name, pages, shown) =>
      pages > shown
        ? `${name} — ټولټال پاڼي: ${pages} (لومړۍ ${shown} پاڼي ښکاره سوي)`
        : `${name} — ټولټال پاڼي: ${pages}`,
    pageLabel: (num) => `پاڼه ${num}`,
    pdfError: "د دې PDF فایل په لوستلو کي ستونزه راغله. ښایي خراب یا کوډ سوی وي.",
    extractProgress: (page, total, mode) =>
      `پاڼه ${page} له ${total} څخه (${mode === "ocr" ? "OCR" : "لیکلی متن"})...`,
    autoFallbackProgress: (page, total) =>
      `پاڼه ${page} له ${total} څخه (ډیجیټل متن ګډوډ و، OCR ته واوښت)...`,
    ocrLoading: "د پښتو OCR انجن چمتو کیږي (لومړی ځل لږ وخت نیسي)...",
    extractionDone: (pages, words, ocrPages) =>
      ocrPages > 0
        ? `بشپړ سو — ${pages} پاڼي (${ocrPages} په OCR)، شاوخوا ${words} کلمې.`
        : `بشپړ سو — ${pages} پاڼي، شاوخوا ${words} کلمې.`,
    extractionError: "د متن په راایستلو کي ستونزه راغله.",
    pageHeader: (num) => `--- پاڼه ${num} ---`,
  },
  en: {
    pageTitle: "پښتو لیک‌بدل — Pashto PDF to Word",
    langButton: "پښتو",
    tagline: "Easily convert Pashto PDF files into editable Word documents",
    privacyBadge: "🔒 100% private — your files never leave your browser",
    heroTitle: "Convert Any Pashto PDF to Word (.docx)",
    heroSubtitle:
      "Whether your PDF is digital text or scanned images, it preserves Pashto Unicode, accurate word spacing, and proper RTL formatting.",
    dropTitle: "Drag & drop your PDF here, or click to browse",
    dropHint: "Supports both digital text PDFs and scanned image PDFs",
    selectFile: "Select File",
    modeLabel: "Reading mode:",
    modeAuto: "Auto",
    modeText: "Digital PDF",
    modeOcr: "Scanned (OCR)",
    advSummary: "Advanced settings (word spacing, line joining, grammar & Word layout)",
    spaceRatioLabel: "Word spacing sensitivity:",
    spaceNormal: "Normal (0.14)",
    spaceTight: "Tight Megasoft (0.09)",
    spaceWide: "Wide (0.20)",
    digitsLabel: "Digit format:",
    digitsNone: "Keep as-is",
    digitsPashto: "Pashto digits (۰-۹)",
    digitsWestern: "Western digits (0-9)",
    styleLabel: "Dialect / orthography:",
    styleNone: "Do not convert style",
    styleKandahari: "Kandahari (کي، یې، سو)",
    styleEastern: "Eastern (کې، یې، شو)",
    optJoinLines: "Join broken lines inside paragraphs",
    optFixLigatures: "Fix reversed PDF ligatures (اسالم ← اسلام)",
    optFixPunctuation: "Normalize Pashto punctuation (؟ ، ؛)",
    optFixMinistryGlyphs: "Fix legacy book codes (3/4/5←ې, 6←ډ, 7←ړ, 8←ږ)",
    optPageBreak: "Start each PDF page on a new Word page",
    feat1Title: "Fast & Free",
    feat1Desc: "Everything runs locally in your browser with no account or fees.",
    feat2Title: "OCR for Scanned PDFs",
    feat2Desc: "Extracts Pashto text even from image-based or scanned books.",
    feat3Title: "Works on Every Device",
    feat3Desc: "Responsive design for iPhone, Android, tablet, and desktop.",
    footerText: "© 2026 پښتو لیک‌بدل — Built for the Pashto language",
    previewTitle: "PDF Pages",
    extractBtn: "Extract Text",
    cancelExtract: "Cancel",
    downloadDocx: "Download Word (.docx)",
    ocrRetryBtn: "Re-run with OCR",
    extractingBtn: "Extracting...",
    clearFile: "Clear",
    resultTitle: "Extracted Text",
    copyText: "Copy Text",
    copiedText: "Copied!",
    ocrNoteAfterText:
      "If the text doesn't look right, is separated letter-by-letter, or is mushed together, re-run it with OCR.",
    resultHint:
      "You can review and edit the text here, then download it as a Word (.docx) document.",
    invalidFile: "Please select a valid PDF file.",
    pdfLibMissing: "PDF.js failed to load. Check your internet connection.",
    ocrLibMissing: "Tesseract.js (OCR) failed to load. Check your internet connection.",
    docxLibMissing: "docx.js failed to load. Check your internet connection.",
    emptyTextError: "Extract or enter text before generating a Word file.",
    extractCancelled: "Text extraction was cancelled.",
    docxDone: (name) => `Downloaded ${name}.`,
    docxError: "Could not generate the Word (.docx) file.",
    loadingPdf: (name, sizeMB) => `Loading ${name} (${sizeMB} MB)...`,
    pdfLoaded: (name, pages, shown) =>
      pages > shown
        ? `${name} — Total pages: ${pages} (showing first ${shown} previews)`
        : `${name} — Total pages: ${pages}`,
    pageLabel: (num) => `Page ${num}`,
    pdfError: "Could not read this PDF. It may be corrupted or password-protected.",
    extractProgress: (page, total, mode) =>
      `Page ${page} of ${total} (${mode === "ocr" ? "OCR" : "Digital text"})...`,
    autoFallbackProgress: (page, total) =>
      `Page ${page} of ${total} (garbled digital text, switching to OCR)...`,
    ocrLoading: "Loading Pashto OCR engine (first run may take a moment)...",
    extractionDone: (pages, words, ocrPages) =>
      ocrPages > 0
        ? `Done — ${pages} page(s) (${ocrPages} via OCR), ~${words} words.`
        : `Done — ${pages} page(s), ~${words} words.`,
    extractionError: "An error occurred while extracting text.",
    pageHeader: (num) => `--- Page ${num} ---`,
  },
};

const PDFJS_WORKER_URL =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
const MAX_PREVIEW_PAGES = 20;
const ARABIC_RE = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
const PRESENTATION_FORMS_RE = /[\uFB50-\uFDFF\uFE70-\uFEFF]/g;
const PAGE_MARKER_RE = /^(?:---|===)?\s*(?:پاڼه|Page)\s+\d+\s*(?:---|===)?$/i;
const PDF_COUNTER_NOISE_RE = /\b\d+\s*of\s*\d+\s*pages?\b/i;
const PASHTO_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

const REVERSED_LIGATURES = [
  [/اسالم/g, "اسلام"],
  [/سالم/g, "سلام"],
  [/کالم/g, "کلام"],
  [/غالم/g, "غلام"],
  [/مالمت/g, "ملامت"],
  [/اعالم/g, "اعلام"],
  [/انقالب/g, "انقلاب"],
  [/اخالق/g, "اخلاق"],
  [/عالمت/g, "علامت"],
  [/تالش/g, "تلاش"],
  [/پالن/g, "پلان"],
  [/اهلل/g, "الله"],
  [/الاله/g, "لا اله"],
];

function readStorage(key, fallback) {
  try {
    return window.localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors
  }
}

function unshapeArabicForms(str) {
  if (!str || !PRESENTATION_FORMS_RE.test(str)) return str;
  PRESENTATION_FORMS_RE.lastIndex = 0;
  return str.replace(PRESENTATION_FORMS_RE, (ch) => ch.normalize("NFKC"));
}

function toPashtoDigits(str) {
  return str.replace(/[0-9\u0660-\u0669]/g, (ch) => {
    const code = ch.charCodeAt(0);
    const idx = code <= 57 ? code - 48 : code - 0x0660;
    return PASHTO_DIGITS[idx] ?? ch;
  });
}

function toWesternDigits(str) {
  return str.replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (ch) => {
    const code = ch.charCodeAt(0);
    const base = code >= 0x06f0 ? 0x06f0 : 0x0660;
    return String(code - base);
  });
}

function fixLegacyMinistryGlyphs(text) {
  const map = { "3": "ې", "4": "ې", "5": "ې", "6": "ډ", "7": "ړ", "8": "ږ" };
  return text.replace(
    /([\u0600-\u06FF])([345678])(?=[\u0600-\u06FF\s،؛:.!?؟»)\]]|$)/g,
    (_, before, d) => `${before}${map[d] || d}`
  );
}

function fixReversedLigatures(text) {
  let out = text;
  for (const [re, replacement] of REVERSED_LIGATURES) {
    out = out.replace(re, replacement);
  }
  return out;
}

function applyPashtoStyle(text, style) {
  if (style === "kandahari") {
    return text
      .replace(/(^|\s)کې(?=$|\s|[،؛:.!?؟»)\]])/g, "$1کي")
      .replace(/(^|\s)چې(?=$|\s|[،؛:.!?؟»)\]])/g, "$1چي")
      .replace(/(^|\s)شو(?=$|\s|[،؛:.!?؟»)\]])/g, "$1سو")
      .replace(/(^|\s)شوه(?=$|\s|[،؛:.!?؟»)\]])/g, "$1سوه")
      .replace(/(^|\s)شوی(?=$|\s|[،؛:.!?؟»)\]])/g, "$1سوی")
      .replace(/(^|\s)شوي(?=$|\s|[،؛:.!?؟»)\]])/g, "$1سوي");
  }
  if (style === "eastern") {
    return text
      .replace(/(^|\s)کي(?=$|\s|[،؛:.!?؟»)\]])/g, "$1کې")
      .replace(/(^|\s)چي(?=$|\s|[،؛:.!?؟»)\]])/g, "$1چې")
      .replace(/(^|\s)سو(?=$|\s|[،؛:.!?؟»)\]])/g, "$1شو")
      .replace(/(^|\s)سوه(?=$|\s|[،؛:.!?؟»)\]])/g, "$1شوه")
      .replace(/(^|\s)سوی(?=$|\s|[،؛:.!?؟»)\]])/g, "$1شوی")
      .replace(/(^|\s)سوي(?=$|\s|[،؛:.!?؟»)\]])/g, "$1شوي");
  }
  return text;
}

function isGarbledDigitalText(text) {
  const compact = (text || "").replace(/\s+/g, "");
  if (compact.length < 25) return true;

  const tokens = text.trim().split(/\s+/).filter(Boolean);
  if (tokens.length < 5) return false;

  const singleCharTokens = tokens.filter((tok) => ARABIC_RE.test(tok) && tok.length === 1).length;
  const singleCharRatio = singleCharTokens / tokens.length;
  const hasCounterNoise = PDF_COUNTER_NOISE_RE.test(text);

  return singleCharRatio >= 0.24 || (hasCounterNoise && singleCharRatio >= 0.14);
}

function normalizePashtoText(text, options = {}) {
  if (!text) return "";
  const {
    digitsMode = "none",
    style = "none",
    fixMinistryGlyphs = false,
    fixLigatures = true,
    fixPunctuation = true,
    joinLines = false,
  } = options;

  let out = unshapeArabicForms(text)
    .normalize("NFC")
    .replace(/\u0643/g, "ک")
    .replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, "");

  if (fixMinistryGlyphs) {
    out = fixLegacyMinistryGlyphs(out);
  }
  if (fixLigatures) {
    out = fixReversedLigatures(out);
  }

  out = out
    .replace(/\b\d+\s*of\s*\d+\s*pages?\b/gi, "")
    .replace(/[ \t]+/g, " ");

  if (fixPunctuation) {
    out = out
      .replace(/\?/g, "؟")
      .replace(/,(?=[\u0600-\u06FF\s])/g, "،")
      .replace(/;(?=[\u0600-\u06FF\s])/g, "؛")
      .replace(/\.{2,}\s*۰/g, "،")
      .replace(/\s+([،؛:.!?؟»)\]])/g, "$1")
      .replace(/([«(\[])\s+/g, "$1");
  }

  if (joinLines) {
    out = out.replace(/([^\n.!?:؟»])\n(?!--- |=== |Page )([^\n])/g, "$1 $2");
  }

  out = applyPashtoStyle(out, style);

  if (digitsMode === "pashto") {
    out = toPashtoDigits(out);
  } else if (digitsMode === "western") {
    out = toWesternDigits(out);
  }

  return out.replace(/\n{3,}/g, "\n\n").trim();
}

function buildSafeDocxFileName(fileName) {
  const base = (fileName || "pashto-document")
    .replace(/\.pdf$/i, "")
    .replace(/[\\/:*?"<>|]+/g, "-")
    .trim();
  return `${base || "pashto-document"}.docx`;
}

function groupTextItemsIntoLines(items, spaceRatio = 0.14) {
  if (!Array.isArray(items) || items.length === 0) return "";

  const spans = [];
  for (const item of items) {
    const raw = typeof item.str === "string" ? unshapeArabicForms(item.str).normalize("NFC") : "";
    const tx = item.transform || [1, 0, 0, 1, 0, 0];
    const x = tx[4] || 0;
    const y = tx[5] || 0;
    const width = Math.abs(Number(item.width) || 0);
    const fontSize = Math.max(
      Math.abs(tx[0] || 0),
      Math.abs(tx[3] || 0),
      Number(item.height) || 0,
      10
    );

    if (!raw.trim()) {
      if (spans.length && !spans[spans.length - 1].trailingSpace) {
        spans[spans.length - 1].trailingSpace = true;
      }
      continue;
    }

    spans.push({
      raw,
      text: raw.trim(),
      x,
      y,
      width,
      fontSize,
      trailingSpace: /\s$/.test(raw),
      leadingSpace: /^\s/.test(raw),
    });
  }

  if (!spans.length) return "";

  const clusters = [];
  for (const span of spans) {
    let target = null;
    for (let i = clusters.length - 1; i >= Math.max(0, clusters.length - 5); i -= 1) {
      const c = clusters[i];
      const tol = Math.max(4, Math.min(c.fontSize, span.fontSize) * 0.45);
      if (Math.abs(c.y - span.y) <= tol) {
        target = c;
        break;
      }
    }

    if (target) {
      target.items.push(span);
      target.y = (target.y * target.count + span.y) / (target.count + 1);
      target.count += 1;
    } else {
      clusters.push({ y: span.y, fontSize: span.fontSize, count: 1, items: [span] });
    }
  }

  clusters.sort((a, b) => b.y - a.y);

  const ratio = Number.isFinite(spaceRatio) && spaceRatio > 0 ? spaceRatio : 0.14;
  const lines = [];

  for (const cluster of clusters) {
    const itemsInLine = cluster.items;
    const hasRtl = itemsInLine.some((s) => ARABIC_RE.test(s.text));
    const ordered = [...itemsInLine].sort((a, b) => (hasRtl ? b.x - a.x : a.x - b.x));

    let line = "";
    let prev = null;

    for (const cur of ordered) {
      if (!prev) {
        line = cur.text;
        prev = cur;
        continue;
      }

      const gap = hasRtl
        ? Math.max(0, prev.x - (cur.x + cur.width))
        : Math.max(0, cur.x - (prev.x + prev.width));
      const baseSize = Math.max(prev.fontSize, cur.fontSize, 10);
      const spaceThreshold = Math.max(1.5, baseSize * ratio);

      const isPunct = /^[،؛:.!?؟»)\]]+$/.test(cur.text);
      if (isPunct) {
        line += cur.text;
      } else if (prev.trailingSpace || cur.leadingSpace || gap > spaceThreshold) {
        line += ` ${cur.text}`;
      } else {
        line += cur.text;
      }

      prev = cur;
    }

    const cleaned = line.replace(/[ \t]+/g, " ").trim();
    if (cleaned) lines.push(cleaned);
  }

  return lines.join("\n").trim();
}

function initApp() {
  const htmlEl = document.documentElement;
  const langToggle = document.getElementById("langToggle");
  const langLabel = document.getElementById("langLabel");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const dropZone = document.getElementById("dropZone");
  const selectFileBtn = document.getElementById("selectFileBtn");
  const fileInput = document.getElementById("fileInput");
  const statusBox = document.getElementById("statusBox");
  const previewSection = document.getElementById("previewSection");
  const previewMeta = document.getElementById("previewMeta");
  const previewGrid = document.getElementById("previewGrid");
  const extractBtn = document.getElementById("extractBtn");
  const cancelExtractBtn = document.getElementById("cancelExtractBtn");
  const downloadDocxBtn = document.getElementById("downloadDocxBtn");
  const ocrRetryBtn = document.getElementById("ocrRetryBtn");
  const clearFileBtn = document.getElementById("clearFileBtn");
  const progressWrap = document.getElementById("progressWrap");
  const progressText = document.getElementById("progressText");
  const progressPercent = document.getElementById("progressPercent");
  const progressFill = document.getElementById("progressFill");
  const resultSection = document.getElementById("resultSection");
  const resultProgressAnchor = document.getElementById("resultProgressAnchor");
  const resultMeta = document.getElementById("resultMeta");
  const extractedText = document.getElementById("extractedText");
  const copyTextBtn = document.getElementById("copyTextBtn");

  const pdfSpaceRatio = document.getElementById("pdfSpaceRatio");
  const digitsMode = document.getElementById("digitsMode");
  const writingStyle = document.getElementById("writingStyle");
  const optJoinLines = document.getElementById("optJoinLines");
  const optFixLigatures = document.getElementById("optFixLigatures");
  const optFixPunctuation = document.getElementById("optFixPunctuation");
  const optFixMinistryGlyphs = document.getElementById("optFixMinistryGlyphs");
  const optPageBreak = document.getElementById("optPageBreak");

  if (!langToggle || !themeToggle || !dropZone || !fileInput) return;

  let currentLang = readStorage("lekbadal_lang", "ps");
  if (!translations[currentLang]) currentLang = "ps";

  let currentTheme = readStorage("lekbadal_theme", "light");
  if (currentTheme !== "light" && currentTheme !== "dark") currentTheme = "light";

  let currentPdfDoc = null;
  let currentFileName = "";
  let renderToken = 0;
  let isExtracting = false;
  let cancelRequested = false;
  let ocrWorker = null;

  if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL;
  }

  function getNormalizeOptions(allowJoinLines = true) {
    return {
      digitsMode: digitsMode ? digitsMode.value : "none",
      style: writingStyle ? writingStyle.value : "none",
      fixMinistryGlyphs: Boolean(optFixMinistryGlyphs && optFixMinistryGlyphs.checked),
      fixLigatures: Boolean(!optFixLigatures || optFixLigatures.checked),
      fixPunctuation: Boolean(!optFixPunctuation || optFixPunctuation.checked),
      joinLines: allowJoinLines && Boolean(optJoinLines && optJoinLines.checked),
    };
  }

  function getSelectedMode() {
    const selected = document.querySelector('input[name="pdfMode"]:checked');
    return selected ? selected.value : "auto";
  }

  function setSelectedMode(mode) {
    const radio = document.querySelector(`input[name="pdfMode"][value="${mode}"]`);
    if (radio) radio.checked = true;
  }

  function moveProgressTo(target) {
    if (!progressWrap || !target) return;
    if (target === "result" && resultProgressAnchor) {
      resultProgressAnchor.appendChild(progressWrap);
    } else if (target === "preview" && previewGrid && previewSection) {
      previewSection.insertBefore(progressWrap, previewGrid);
    }
  }

  function applyLanguage(lang) {
    currentLang = translations[lang] ? lang : "ps";
    const t = translations[currentLang];

    htmlEl.setAttribute("lang", currentLang);
    htmlEl.setAttribute("dir", currentLang === "ps" ? "rtl" : "ltr");
    document.title = t.pageTitle;
    if (langLabel) langLabel.textContent = t.langButton;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(t, key) && typeof t[key] === "string") {
        el.textContent = t[key];
      }
    });

    if (extractBtn && isExtracting) {
      extractBtn.textContent = t.extractingBtn;
    }

    if (currentPdfDoc && previewMeta) {
      previewMeta.textContent = t.pdfLoaded(
        currentFileName,
        currentPdfDoc.numPages,
        MAX_PREVIEW_PAGES
      );
    }

    previewGrid?.querySelectorAll(".preview-page-label").forEach((el) => {
      const pageNum = Number(el.dataset.page);
      if (pageNum) el.textContent = t.pageLabel(pageNum);
    });

    writeStorage("lekbadal_lang", currentLang);
  }

  function applyTheme(theme) {
    currentTheme = theme === "dark" ? "dark" : "light";
    htmlEl.setAttribute("data-theme", currentTheme);
    if (themeIcon) {
      themeIcon.textContent = currentTheme === "dark" ? "☀️" : "🌙";
    }
    writeStorage("lekbadal_theme", currentTheme);
  }

  function showStatus(message, isError = false) {
    if (!statusBox) return;
    statusBox.textContent = message;
    statusBox.classList.toggle("error", isError);
    statusBox.classList.remove("hidden");
  }

  function setProgress(percent, text) {
    const safePct = Math.max(0, Math.min(100, Math.round(percent)));
    progressWrap?.classList.remove("hidden");
    if (progressFill) progressFill.style.width = `${safePct}%`;
    if (progressPercent) progressPercent.textContent = `${safePct}%`;
    if (progressText && text) progressText.textContent = text;
  }

  function hideProgress() {
    progressWrap?.classList.add("hidden");
    if (progressFill) progressFill.style.width = "0%";
    if (progressPercent) progressPercent.textContent = "0%";
    if (progressText) progressText.textContent = "";
    moveProgressTo("preview");
  }

  async function terminateOcrWorker() {
    if (!ocrWorker) return;
    const worker = ocrWorker;
    ocrWorker = null;
    try {
      await worker.terminate();
    } catch {
      // Ignore cleanup failures
    }
  }

  function resetAll() {
    renderToken += 1;
    currentPdfDoc = null;
    currentFileName = "";
    isExtracting = false;
    cancelRequested = false;
    terminateOcrWorker();
    if (extractBtn) {
      extractBtn.disabled = false;
      extractBtn.textContent = translations[currentLang].extractBtn;
    }
    cancelExtractBtn?.classList.add("hidden");
    if (ocrRetryBtn) ocrRetryBtn.disabled = false;
    if (downloadDocxBtn) downloadDocxBtn.disabled = false;
    if (previewGrid) previewGrid.innerHTML = "";
    if (previewMeta) previewMeta.textContent = "";
    if (previewSection) previewSection.classList.add("hidden");
    if (resultSection) resultSection.classList.add("hidden");
    if (extractedText) extractedText.value = "";
    if (resultMeta) resultMeta.textContent = "";
    if (statusBox) statusBox.classList.add("hidden");
    hideProgress();
  }

  async function renderPreviews(pdfDoc, token) {
    const t = translations[currentLang];
    if (!previewGrid || !previewSection) return;

    previewGrid.innerHTML = "";
    previewSection.classList.remove("hidden");

    const pagesToRender = Math.min(pdfDoc.numPages, MAX_PREVIEW_PAGES);

    for (let pageNum = 1; pageNum <= pagesToRender; pageNum += 1) {
      if (token !== renderToken) return;

      const page = await pdfDoc.getPage(pageNum);
      const viewport = page.getViewport({ scale: 0.45 });

      const item = document.createElement("div");
      item.className = "preview-item";

      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);

      await page.render({ canvasContext: ctx, viewport }).promise;
      if (token !== renderToken) return;

      const label = document.createElement("span");
      label.className = "preview-page-label";
      label.dataset.page = String(pageNum);
      label.textContent = t.pageLabel(pageNum);

      item.appendChild(canvas);
      item.appendChild(label);
      previewGrid.appendChild(item);
    }
  }

  async function getOcrWorker() {
    if (ocrWorker) return ocrWorker;
    if (!window.Tesseract || typeof window.Tesseract.createWorker !== "function") {
      throw new Error("OCR_MISSING");
    }
    setProgress(5, translations[currentLang].ocrLoading);
    ocrWorker = await window.Tesseract.createWorker("pus");
    return ocrWorker;
  }

  async function runOcrOnPage(page) {
    const worker = await getOcrWorker();
    const viewport = page.getViewport({ scale: 2.5 });
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);

    await page.render({ canvasContext: ctx, viewport }).promise;
    if (cancelRequested) return "";
    const { data } = await worker.recognize(canvas);
    return normalizePashtoText(data && data.text ? data.text : "", getNormalizeOptions(false));
  }

  async function extractAllText(overrideMode = null, isOcrRetry = false) {
    if (!currentPdfDoc || isExtracting) return;

    const t = translations[currentLang];
    const mode = overrideMode || getSelectedMode();
    const totalPages = currentPdfDoc.numPages;
    const token = renderToken;
    const spaceRatio = pdfSpaceRatio ? parseFloat(pdfSpaceRatio.value) : 0.14;

    moveProgressTo(isOcrRetry ? "result" : "preview");

    isExtracting = true;
    cancelRequested = false;
    if (extractBtn) {
      extractBtn.disabled = true;
      extractBtn.textContent = t.extractingBtn;
    }
    cancelExtractBtn?.classList.remove("hidden");
    if (ocrRetryBtn) ocrRetryBtn.disabled = true;
    if (downloadDocxBtn) downloadDocxBtn.disabled = true;
    statusBox?.classList.add("hidden");

    const outputParts = [];
    let ocrPagesCount = 0;

    try {
      for (let pageNum = 1; pageNum <= totalPages; pageNum += 1) {
        if (token !== renderToken || cancelRequested) break;

        const page = await currentPdfDoc.getPage(pageNum);
        let pageText = "";
        let usedMode = mode;

        if (mode === "text" || mode === "auto") {
          setProgress(
            ((pageNum - 1) / totalPages) * 100,
            t.extractProgress(pageNum, totalPages, "text")
          );
          const content = await page.getTextContent();
          const rawPage = groupTextItemsIntoLines(content.items, spaceRatio);
          const normalizedDigital = normalizePashtoText(rawPage, getNormalizeOptions(true));

          if (isGarbledDigitalText(normalizedDigital)) {
            setProgress(
              ((pageNum - 1) / totalPages) * 100,
              t.autoFallbackProgress(pageNum, totalPages)
            );
            pageText = await runOcrOnPage(page);
            usedMode = "ocr";
            ocrPagesCount += 1;
          } else {
            pageText = normalizedDigital;
            usedMode = "text";
          }
        }

        if (!cancelRequested && mode === "ocr") {
          setProgress(
            ((pageNum - 1) / totalPages) * 100,
            t.extractProgress(pageNum, totalPages, "ocr")
          );
          pageText = await runOcrOnPage(page);
          usedMode = "ocr";
          ocrPagesCount += 1;
        }

        if (cancelRequested) break;

        outputParts.push(`${t.pageHeader(pageNum)}\n${pageText}`);
        setProgress(
          (pageNum / totalPages) * 100,
          t.extractProgress(pageNum, totalPages, usedMode)
        );
      }

      if (cancelRequested) {
        showStatus(t.extractCancelled, false);
        hideProgress();
        return;
      }

      const fullText = outputParts.join("\n\n").trim();
      const wordCount = fullText ? fullText.split(/\s+/).length : 0;

      if (extractedText) extractedText.value = fullText;
      if (resultMeta) {
        resultMeta.textContent = t.extractionDone(totalPages, wordCount, ocrPagesCount);
      }
      resultSection?.classList.remove("hidden");

      if (!isOcrRetry) {
        resultSection?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch (err) {
      if (cancelRequested) {
        showStatus(t.extractCancelled, false);
        hideProgress();
      } else if (err && err.message === "OCR_MISSING") {
        showStatus(t.ocrLibMissing, true);
        hideProgress();
      } else {
        showStatus(t.extractionError, true);
        hideProgress();
      }
    } finally {
      if (token === renderToken) {
        isExtracting = false;
        cancelRequested = false;
        if (extractBtn) {
          extractBtn.disabled = false;
          extractBtn.textContent = t.extractBtn;
        }
        cancelExtractBtn?.classList.add("hidden");
        if (ocrRetryBtn) ocrRetryBtn.disabled = false;
        if (downloadDocxBtn) downloadDocxBtn.disabled = false;
      }
    }
  }

  async function downloadDocx() {
    const t = translations[currentLang];
    const rawText = normalizePashtoText(
      extractedText ? extractedText.value : "",
      { ...getNormalizeOptions(false) }
    );

    if (!rawText) {
      showStatus(t.emptyTextError, true);
      return;
    }

    const docxLib = window.docx;
    if (!docxLib || !docxLib.Document || !docxLib.Packer || !docxLib.Paragraph) {
      showStatus(t.docxLibMissing, true);
      return;
    }

    if (downloadDocxBtn) downloadDocxBtn.disabled = true;

    try {
      const { Document, Packer, Paragraph, TextRun, AlignmentType, PageBreak } = docxLib;
      const lines = rawText.split(/\r?\n/);
      const paragraphs = [];
      const addPageBreaks = Boolean(!optPageBreak || optPageBreak.checked);
      let seenFirstPage = false;

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;

        const isPageMarker = PAGE_MARKER_RE.test(trimmed);
        if (isPageMarker) {
          if (seenFirstPage && addPageBreaks) {
            paragraphs.push(
              new Paragraph({
                children: [new PageBreak()],
              })
            );
          }
          seenFirstPage = true;

          paragraphs.push(
            new Paragraph({
              bidirectional: true,
              alignment: AlignmentType.RIGHT,
              spacing: { before: 120, after: 180 },
              children: [
                new TextRun({
                  text: trimmed,
                  bold: true,
                  size: 24,
                  font: "Noto Naskh Arabic",
                  color: "0D7A65",
                }),
              ],
            })
          );
          continue;
        }

        const isRtlLine = ARABIC_RE.test(trimmed);
        paragraphs.push(
          new Paragraph({
            bidirectional: isRtlLine,
            alignment: isRtlLine ? AlignmentType.RIGHT : AlignmentType.LEFT,
            spacing: { after: 140, line: 300 },
            children: [
              new TextRun({
                text: trimmed,
                size: 26,
                font: "Noto Naskh Arabic",
              }),
            ],
          })
        );
      }

      if (!paragraphs.length) {
        paragraphs.push(
          new Paragraph({
            bidirectional: true,
            alignment: AlignmentType.RIGHT,
            children: [new TextRun({ text: rawText, font: "Noto Naskh Arabic" })],
          })
        );
      }

      const doc = new Document({
        sections: [
          {
            properties: {},
            children: paragraphs,
          },
        ],
      });

      const blob = await Packer.toBlob(doc);
      const outName = buildSafeDocxFileName(currentFileName);
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = outName;
      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showStatus(t.docxDone(outName), false);
    } catch {
      showStatus(t.docxError, true);
    } finally {
      if (downloadDocxBtn) downloadDocxBtn.disabled = false;
    }
  }

  async function handleFile(file) {
    const t = translations[currentLang];
    if (!file) return;

    const isPdf =
      file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      resetAll();
      showStatus(t.invalidFile, true);
      return;
    }

    if (!window.pdfjsLib || typeof window.pdfjsLib.getDocument !== "function") {
      showStatus(t.pdfLibMissing, true);
      return;
    }

    resetAll();
    const token = renderToken;
    const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
    showStatus(t.loadingPdf(file.name, sizeMB), false);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const loadingTask = window.pdfjsLib.getDocument({ data: arrayBuffer });
      const pdfDoc = await loadingTask.promise;

      if (token !== renderToken) return;

      currentPdfDoc = pdfDoc;
      currentFileName = file.name;

      if (previewMeta) {
        previewMeta.textContent = t.pdfLoaded(file.name, pdfDoc.numPages, MAX_PREVIEW_PAGES);
      }
      statusBox?.classList.add("hidden");

      await renderPreviews(pdfDoc, token);
    } catch {
      if (token !== renderToken) return;
      resetAll();
      showStatus(t.pdfError, true);
    }
  }

  langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "ps" ? "en" : "ps");
  });

  themeToggle.addEventListener("click", () => {
    applyTheme(currentTheme === "light" ? "dark" : "light");
  });

  extractBtn?.addEventListener("click", () => extractAllText(null, false));
  cancelExtractBtn?.addEventListener("click", async () => {
    cancelRequested = true;
    await terminateOcrWorker();
  });
  downloadDocxBtn?.addEventListener("click", downloadDocx);
  ocrRetryBtn?.addEventListener("click", () => {
    setSelectedMode("ocr");
    extractAllText("ocr", true);
  });
  clearFileBtn?.addEventListener("click", resetAll);

  copyTextBtn?.addEventListener("click", async () => {
    if (!extractedText || !extractedText.value) return;
    try {
      await navigator.clipboard.writeText(extractedText.value);
      copyTextBtn.textContent = translations[currentLang].copiedText;
      setTimeout(() => {
        copyTextBtn.textContent = translations[currentLang].copyText;
      }, 1600);
    } catch {
      extractedText.select();
    }
  });

  selectFileBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    fileInput.click();
  });

  dropZone.addEventListener("click", () => fileInput.click());

  dropZone.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fileInput.click();
    }
  });

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    handleFile(file);
    e.target.value = "";
  });

  ["dragenter", "dragover"].forEach((eventName) => {
    dropZone.addEventListener(eventName, (e) => {
      e.preventDefault();
      dropZone.classList.add("drag-over");
    });
  });

  ["dragleave", "drop"].forEach((eventName) => {
    dropZone.addEventListener(eventName, (e) => {
      e.preventDefault();
      dropZone.classList.remove("drag-over");
    });
  });

  dropZone.addEventListener("drop", (e) => {
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    handleFile(file);
  });

  applyTheme(currentTheme);
  applyLanguage(currentLang);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
