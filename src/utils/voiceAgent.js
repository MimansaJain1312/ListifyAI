// ─────────────────────────────────────────────────────────────────────────────
// Listify AI — Voice-Driven Listing Engine
// voiceAgent.js
//
// Supports:
//   - English (en-IN) via Web Speech API + Gemini 2.5 Flash
//   - Hindi (hi-IN) via Web Speech API + Gemini 2.5 Flash
//   - Assamese (as-IN) & fallback browsers via MediaRecorder + Gemini Multimodal Audio
// ─────────────────────────────────────────────────────────────────────────────

export const VOICE_LANGUAGES = [
  { id: "en", label: "English",            speechCode: "en-IN", usesAudioCapture: false, hint: "Speak in English" },
  { id: "hi", label: "Hindi (हिन्दी)",     speechCode: "hi-IN", usesAudioCapture: false, hint: "हिन्दी या Hinglish में बोलें" },
  { id: "as", label: "Assamese (অসমীয়া)", speechCode: "as-IN", usesAudioCapture: true,  hint: "অসমীয়াত কওক (Gemini Audio)" },
];

// ── Category keyword map (English offline fallback) ──────────────────────────
const CATEGORY_KEYWORDS = {
  "Electronics": ["phone", "mobile", "laptop", "computer", "headphone", "headset", "earphone", "earbud",
    "speaker", "bluetooth", "wireless", "charger", "cable", "tablet", "monitor", "keyboard",
    "mouse", "usb", "audio", "electronic", "gadget", "tech", "device", "smart"],
  "Gadgets": ["lamp", "light", "led", "desk lamp", "charger pad", "power bank", "smartwatch",
    "watch", "fitness", "tracker", "camera", "drone", "robot", "automation", "sensor",
    "bulb", "strip", "rgb", "gaming", "controller", "joystick", "webcam"],
  "Apparel & Fashion": ["shirt", "kurta", "dress", "cloth", "fabric", "cotton", "apparel", "fashion",
    "jeans", "trouser", "pant", "top", "blouse", "jacket", "coat", "sweater",
    "hoodie", "t-shirt", "tshirt", "skirt", "saree", "lehenga", "kurti", "wear",
    "outfit", "textile", "linen", "wool", "silk", "polyester", "mekhela", "chador", "gamosa"],
  "Home & Kitchen": ["mug", "cup", "plate", "bowl", "kitchen", "home", "decor", "ceramic", "glass",
    "pot", "pan", "knife", "cutlery", "cookware", "vessel", "utensil", "container",
    "bottle", "flask", "jar", "candle", "frame", "cushion", "pillow", "bedsheet",
    "towel", "curtain", "mat", "rug", "furniture", "shelf", "rack"],
  "Beauty": ["serum", "cream", "lotion", "moisturiser", "moisturizer", "skin", "face",
    "beauty", "cosmetic", "makeup", "lipstick", "foundation", "blush", "eyeshadow",
    "perfume", "deodorant", "shampoo", "conditioner", "hair", "nail", "sunscreen",
    "spf", "vitamin c", "retinol", "hyaluronic", "organic beauty", "skincare"],
  "Books": ["book", "planner", "journal", "diary", "notebook", "stationery", "pen", "pencil",
    "marker", "sketchbook", "notepad", "organiser", "organizer", "calendar", "agenda",
    "novel", "fiction", "non-fiction", "textbook", "guide", "manual"]
};

// ── Price extraction helpers ─────────────────────────────────────────────────
const PRICE_PATTERNS = [
  /(?:price|cost|costs?|worth|selling|sell(?:ing)? for|rupees?|inr|₹)\s*(?:is|are|at|of|around|approximately|about)?\s*(?:rs\.?|inr|₹)?\s*([\d,]+(?:\.\d{1,2})?)/i,
  /(?:rs\.?|inr|₹)\s*([\d,]+(?:\.\d{1,2})?)/i,
  /([\d,]+(?:\.\d{1,2})?)\s*(?:rupees?|inr|rs\.?|bucks?|रुपये|টকা)/i,
  /(?:^|\s)([\d]{3,6})\s*(?:only|flat)?(?:\s|$)/i,
];

// ── Title extraction helpers ─────────────────────────────────────────────────
const TITLE_INTRO_PATTERNS = [
  /(?:i (?:want to )?(?:list|sell|add|upload|post)|listing|product(?: name| title)?(?:\s+is)?|this is a?|it(?:'s| is) a?|(?:the )?product is)\s+(?:a[n]?\s+)?(.+?)(?:\.|,|and|it|which|that|for|at|priced|costs?|rupees?|inr|$)/i,
  /(?:selling|my product is|my item is)\s+(?:a[n]?\s+)?(.+?)(?:\.|,|and|it|which|that|for|at|priced|costs?|rupees?|inr|$)/i,
];

// ── Spec / description extraction ───────────────────────────────────────────
const SPEC_TRIGGERS = [
  "features", "feature", "includes", "include", "specifications", "spec", "specs",
  "description", "details", "about", "has", "have", "comes with", "equipped with",
  "made of", "made with", "material", "size", "dimension", "weight", "capacity",
  "battery", "screen", "display", "color", "colour", "warranty", "guarantee",
  "water", "resistant", "proof",
];

// ─── STEP 1A: Web Speech API — Live Transcript (English & Hindi) ─────────────
let _recognition = null;

export function isSpeechSupported() {
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function isAudioRecordingSupported() {
  return !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
}

/**
 * Starts microphone recording via Web Speech API and streams transcript text.
 */
export function startListening(onTranscript, onError, onEnd, langCode = "en-IN") {
  if (!isSpeechSupported()) {
    onError("Web Speech API is not supported in this browser. Please use Chrome or Edge.");
    return;
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  _recognition = new SpeechRecognition();
  _recognition.continuous      = true;
  _recognition.interimResults  = true;
  _recognition.lang            = langCode;
  _recognition.maxAlternatives = 1;

  let fullTranscript = "";

  _recognition.onresult = (event) => {
    let interim = "";
    let final   = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const result = event.results[i];
      if (result.isFinal) {
        final += result[0].transcript + " ";
        fullTranscript += result[0].transcript + " ";
      } else {
        interim += result[0].transcript;
      }
    }
    if (final)   onTranscript(fullTranscript.trim(), true);
    if (interim) onTranscript((fullTranscript + interim).trim(), false);
  };

  _recognition.onerror = (event) => {
    const msgMap = {
      "not-allowed":            "Microphone permission denied. Please allow microphone access and try again.",
      "no-speech":              "No speech detected. Please speak clearly and try again.",
      "network":                "Network error during speech recognition. Please check your connection.",
      "audio-capture":          "No microphone found. Please connect a microphone.",
      "language-not-supported": "Selected speech language is not supported by this browser. Try Assamese mode (Gemini Audio).",
    };
    onError(msgMap[event.error] || `Speech recognition error: ${event.error}`);
  };

  _recognition.onend = () => {
    onEnd && onEnd();
  };

  try {
    _recognition.start();
  } catch (e) {
    onError("Could not start speech recognition: " + e.message);
  }
}

export function stopListening() {
  if (_recognition) {
    try { _recognition.stop(); } catch (e) { /* ignore */ }
    _recognition = null;
  }
}

// ─── STEP 1B: MediaRecorder — Direct Audio Capture (Assamese & fallback) ─────
let _mediaRecorder = null;
let _mediaStream   = null;
let _audioChunks   = [];

export async function startAudioCapture() {
  if (!isAudioRecordingSupported()) {
    throw new Error("Microphone audio recording is not supported in this browser.");
  }

  _audioChunks = [];
  _mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });

  const preferredTypes = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg"];
  const mimeType = preferredTypes.find((t) => MediaRecorder.isTypeSupported(t)) || "";

  _mediaRecorder = mimeType
    ? new MediaRecorder(_mediaStream, { mimeType })
    : new MediaRecorder(_mediaStream);

  _mediaRecorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) _audioChunks.push(e.data);
  };

  _mediaRecorder.start(250);
}

export function stopAudioCapture() {
  return new Promise((resolve) => {
    if (!_mediaRecorder) {
      resolve(null);
      return;
    }

    const recorder = _mediaRecorder;
    const stream   = _mediaStream;
    const mimeType = recorder.mimeType || "audio/webm";

    recorder.onstop = () => {
      const blob = new Blob(_audioChunks, { type: mimeType });
      _audioChunks   = [];
      _mediaRecorder = null;
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
        _mediaStream = null;
      }
      resolve({ blob, mimeType: mimeType.split(";")[0] || "audio/webm" });
    };

    if (recorder.state !== "inactive") {
      recorder.stop();
    } else {
      resolve(null);
    }
  });
}

export function cancelAudioCapture() {
  if (_mediaRecorder && _mediaRecorder.state !== "inactive") {
    try { _mediaRecorder.stop(); } catch { /* ignore */ }
  }
  if (_mediaStream) {
    _mediaStream.getTracks().forEach((t) => t.stop());
    _mediaStream = null;
  }
  _mediaRecorder = null;
  _audioChunks   = [];
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result || "";
      const base64 = String(result).split(",")[1] || "";
      resolve(base64);
    };
    reader.onerror = () => reject(new Error("Failed to read recorded audio."));
    reader.readAsDataURL(blob);
  });
}

// ─── STEP 2: Offline Fallback Helpers ────────────────────────────────────────
function detectCategory(text) {
  const lower = text.toLowerCase();
  let bestCat = null;
  let bestScore = 0;

  for (const [cat, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    let score = 0;
    for (const kw of keywords) {
      if (lower.includes(kw)) score += kw.split(" ").length;
    }
    if (score > bestScore) { bestScore = score; bestCat = cat; }
  }
  return bestCat;
}

function extractPrice(text) {
  for (const pattern of PRICE_PATTERNS) {
    const m = text.match(pattern);
    if (m) {
      const raw = m[1].replace(/,/g, "");
      const num = parseFloat(raw);
      if (!isNaN(num) && num >= 1 && num <= 10000000) return num;
    }
  }
  return null;
}

function extractTitle(text) {
  for (const pattern of TITLE_INTRO_PATTERNS) {
    const m = text.match(pattern);
    if (m && m[1] && m[1].trim().length >= 3) {
      return capitalise(m[1].trim().replace(/\s+/g, " "));
    }
  }

  const words = text.split(/\s+/);
  const stopWords = new Set(["i", "want", "to", "list", "sell", "add", "upload", "this", "is", "a", "an", "the",
    "my", "product", "item", "and", "or", "for", "at", "it", "in", "on"]);
  const meaningful = words.filter((w) => w.length > 2 && !stopWords.has(w.toLowerCase()));
  if (meaningful.length >= 2) return capitalise(meaningful.slice(0, 5).join(" "));
  return null;
}

function capitalise(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function extractSpecs(text) {
  const lower = text.toLowerCase();
  const foundTrigger = SPEC_TRIGGERS.find((t) => lower.includes(t));
  if (!foundTrigger) return null;

  const idx = lower.indexOf(foundTrigger);
  const afterTrigger = text.slice(idx).trim();
  return afterTrigger.length > 10 ? afterTrigger : null;
}

function extractTags(text, category) {
  const tags = [];
  if (category) tags.push(category.toLowerCase().replace(/\s*&\s*/g, " ").split(" ")[0]);

  const lower = text.toLowerCase();
  const tagWords = ["wireless", "bluetooth", "organic", "cotton", "ceramic", "handmade", "leather",
    "premium", "luxury", "smart", "led", "solar", "eco", "sustainable", "waterproof",
    "fast charging", "noise cancelling", "adjustable", "portable", "foldable", "lightweight"];
  for (const tw of tagWords) {
    if (lower.includes(tw)) tags.push(tw);
  }
  return [...new Set(tags)].slice(0, 6);
}

function _demoParser(transcript, geminiError = null) {
  const title    = extractTitle(transcript);
  const category = detectCategory(transcript);
  const price    = extractPrice(transcript);
  const specs    = extractSpecs(transcript);
  const tags     = extractTags(transcript, category);

  const missingFields = [];
  if (!title)    missingFields.push("title");
  if (!category) missingFields.push("category");
  if (!price)    missingFields.push("price");

  return {
    transcript,
    title,
    category,
    price,
    specs,
    tags,
    translations: {},
    missingFields,
    sourceEngine: "offline",
    geminiError,
  };
}

// ─── STEP 3: Gemini Extraction Prompts & API Calls ───────────────────────────
const EXTRACTION_SCHEMA_INSTRUCTIONS = `
CATEGORIES AVAILABLE (pick exact match): Electronics, Gadgets, Apparel & Fashion, Home & Kitchen, Beauty, Books

CRITICAL LANGUAGE RULES:
- The seller may speak in English, Hindi (Devanagari or Hinglish), or Assamese (অসমীয়া or Romanized Assamese).
- You MUST translate and output "title", "category", "specs", and "tags" STRICTLY IN CLEAN ENGLISH ONLY (Latin/ASCII script). Do NOT leave Hindi or Assamese words in "title", "specs", or "tags".
- Extract "price" as a pure numeric value in INR (e.g. 2999).
- Write "specs" as a complete, well-structured English product description and technical specification paragraph capturing ALL features, materials, battery, dimensions, and warranty mentioned.
- Keep the original spoken text in "transcript", and put Hindi and Assamese translations ONLY inside "translations".

Return ONLY valid JSON:
{
  "transcript": "<accurate transcription of what the seller said>",
  "title": "<concise English product title, 5-80 chars, or null if not mentioned>",
  "category": "<one of the 6 exact English categories above, or null if unclear>",
  "price": <number in INR, or null if not mentioned>,
  "specs": "<complete English product description and technical specifications, or null if none mentioned>",
  "tags": ["<english-tag1>", "<english-tag2>", "<english-tag3>"],
  "translations": {
    "Hindi":    { "title": "<Hindi title>",    "desc": "<short Hindi description>" },
    "Assamese": { "title": "<Assamese title>", "desc": "<short Assamese description>" }
  }
}`;

function parseGeminiResult(raw, fallbackTranscript = "") {
  const jsonMatch = raw.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("No JSON found in Gemini response");
  const parsed = JSON.parse(jsonMatch[0]);

  const missingFields = [];
  if (!parsed.title)    missingFields.push("title");
  if (!parsed.category) missingFields.push("category");
  if (!parsed.price)    missingFields.push("price");

  return {
    transcript:   parsed.transcript || fallbackTranscript,
    title:        parsed.title      || null,
    category:     parsed.category   || null,
    price:        parsed.price      || null,
    specs:        parsed.specs      || null,
    tags:         Array.isArray(parsed.tags) ? parsed.tags : [],
    translations: parsed.translations && typeof parsed.translations === "object" ? parsed.translations : {},
    missingFields,
    sourceEngine: "gemini",
    geminiError:  null,
  };
}

const GEMINI_MODELS = ["gemini-3.5-flash-lite", "gemini-flash-latest"];

async function callGeminiAPI(parts, apiKey) {
  let lastError = null;
  for (const model of GEMINI_MODELS) {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          contents: [{ parts }],
          generationConfig: {
            temperature: 0.1,
            maxOutputTokens: 1200,
            responseMimeType: "application/json",
          },
        }),
      }
    );

    if (response.ok) {
      const data = await response.json();
      return data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    }

    const errText = await response.text().catch(() => "");
    lastError = new Error(`Gemini API error (${model}): ${response.status} ${errText.slice(0, 120)}`);
    if (response.status !== 404) throw lastError;
  }
  throw lastError || new Error("Gemini API request failed");
}

/**
 * Extracts structured product attributes from a spoken text transcript (English, Hindi, Assamese).
 */
export async function extractProductFromTranscript(transcript, languageHint = "English") {
  if (!transcript || transcript.trim().length < 3) {
    return { transcript: "", title: null, category: null, price: null, specs: null, tags: [], translations: {}, missingFields: ["title", "category", "price"], sourceEngine: "offline", geminiError: null };
  }

  const geminiKey = import.meta.env?.VITE_GEMINI_API_KEY;
  if (geminiKey) {
    try {
      const prompt = `You are a multilingual product listing extraction and translation agent for an Indian e-commerce platform (Listify AI).
Language hint: ${languageHint}
TRANSCRIPT: "${transcript}"
${EXTRACTION_SCHEMA_INSTRUCTIONS}`;
      const raw = await callGeminiAPI([{ text: prompt }], geminiKey);
      return parseGeminiResult(raw, transcript);
    } catch (e) {
      console.warn("Gemini extraction failed, falling back to offline parser:", e.message);
      return _demoParser(transcript, e.message);
    }
  }

  return _demoParser(transcript, "VITE_GEMINI_API_KEY is not loaded in this Vite server. Restart npm run dev after updating .env.");
}

/**
 * Extracts structured product attributes directly from recorded audio (Assamese, Hindi, English).
 */
export async function extractProductFromAudio(audioBlob, mimeType = "audio/webm", languageHint = "Assamese") {
  const geminiKey = import.meta.env?.VITE_GEMINI_API_KEY;
  if (!geminiKey) {
    throw new Error("VITE_GEMINI_API_KEY is required in .env to transcribe and extract Assamese audio.");
  }

  const base64Audio = await blobToBase64(audioBlob);
  if (!base64Audio) {
    throw new Error("Recorded audio was empty. Please try speaking again.");
  }

  const prompt = `You are a multilingual product listing extraction agent for an Indian e-commerce platform (Listify AI).
Listen carefully to the seller's voice recording. The speaker is likely speaking in ${languageHint} (or English/Hindi/Assamese).
Transcribe their speech accurately and extract all product details into the JSON format below.
${EXTRACTION_SCHEMA_INSTRUCTIONS}`;

  const raw = await callGeminiAPI(
    [
      { text: prompt },
      { inlineData: { mimeType, data: base64Audio } },
    ],
    geminiKey
  );

  return parseGeminiResult(raw, "");
}

// ─── STEP 4: Conversational Clarification Engine ────────────────────────────
const FIELD_QUESTIONS = {
  title:    "What is the product name or title?",
  category: "Which category does this product belong to — Electronics, Gadgets, Apparel & Fashion, Home & Kitchen, Beauty, or Books?",
  price:    "What is the selling price of this product in rupees?",
};

export function generateClarificationQuestion(missingFields) {
  if (!missingFields || missingFields.length === 0) return null;

  const priority = ["title", "category", "price"];
  const toAsk = priority.filter((f) => missingFields.includes(f));

  if (toAsk.length === 0) return null;
  if (toAsk.length === 1) return FIELD_QUESTIONS[toAsk[0]];

  if (toAsk.includes("title") && toAsk.includes("category") && toAsk.includes("price")) {
    return "Could you tell me the product name, category (Electronics, Gadgets, Apparel, Home & Kitchen, Beauty, or Books), and the selling price in rupees?";
  }
  if (toAsk.includes("title") && toAsk.includes("category")) {
    return "Could you tell me the product name and which category it belongs to?";
  }
  if (toAsk.includes("title") && toAsk.includes("price")) {
    return "Could you tell me the product name and its selling price in rupees?";
  }
  if (toAsk.includes("category") && toAsk.includes("price")) {
    return "Which category does the product belong to, and what is the selling price in rupees?";
  }

  return FIELD_QUESTIONS[toAsk[0]];
}

/**
 * Merges clarification answer into existing extracted data.
 * Uses Gemini API when available so answers in English, Hindi, or Assamese work seamlessly.
 */
export async function mergeClarification(existing, clarificationText) {
  const geminiKey = import.meta.env?.VITE_GEMINI_API_KEY;
  if (geminiKey && clarificationText.trim()) {
    try {
      const prompt = `You are updating a partially extracted Indian e-commerce product listing with the seller's follow-up answer.
The seller's answer may be in English, Hindi, or Assamese.

EXISTING DATA:
${JSON.stringify({
  title:        existing.title,
  category:     existing.category,
  price:        existing.price,
  specs:        existing.specs,
  tags:         existing.tags,
  translations: existing.translations,
})}

MISSING FIELDS: ${(existing.missingFields || []).join(", ")}
SELLER FOLLOW-UP ANSWER: "${clarificationText}"

Fill in any missing fields using the seller's follow-up answer, keep existing valid fields, and update translations (Hindi & Assamese) if title/specs changed.
${EXTRACTION_SCHEMA_INSTRUCTIONS}`;
      const raw = await callGeminiAPI([{ text: prompt }], geminiKey);
      const updated = parseGeminiResult(raw, existing.transcript || "");
      return {
        ...existing,
        title:        updated.title    || existing.title,
        category:     updated.category || existing.category,
        price:        updated.price    || existing.price,
        specs:        updated.specs    || existing.specs,
        tags:         updated.tags?.length ? updated.tags : (existing.tags || []),
        translations: Object.keys(updated.translations || {}).length ? updated.translations : (existing.translations || {}),
        missingFields: ["title", "category", "price"].filter((f) => !(updated[f] || existing[f])),
      };
    } catch (e) {
      console.warn("Gemini clarification merge failed, using fallback:", e.message);
    }
  }

  // Fallback local merge
  const merged = { ...existing };
  const still = [...(existing.missingFields || [])];

  if (still.includes("title")) {
    const t = extractTitle(clarificationText) || (clarificationText.trim().length > 2 ? capitalise(clarificationText.trim()) : null);
    if (t) { merged.title = t; still.splice(still.indexOf("title"), 1); }
  }
  if (still.includes("category")) {
    const c = detectCategory(clarificationText);
    if (c) { merged.category = c; still.splice(still.indexOf("category"), 1); }
  }
  if (still.includes("price")) {
    const p = extractPrice(clarificationText);
    if (p) { merged.price = p; still.splice(still.indexOf("price"), 1); }
  }

  if (!merged.specs && clarificationText.length > 20) {
    merged.specs = capitalise(clarificationText.trim());
  }

  merged.missingFields = still;
  return merged;
}
