# Listify AI — Comprehensive Project Documentation
### Universal Multimodal E-Commerce Listing & Marketplace Platform

> **Project Name:** Listify AI (`listify-ai` v1.0.0)  
> **Repository:** https://github.com/MimansaJain1312/ListifyAI

---

## Table of Contents
1. [Executive Summary](#1-executive-summary)
2. [Technology Stack & APIs Used](#2-technology-stack--apis-used)
3. [System Architecture & Directory Structure](#3-system-architecture--directory-structure)
4. [Core Platform Features (Design System, Seller Workspace & Buyer Marketplace)](#4-core-platform-features-design-system-seller-workspace--buyer-marketplace)
5. [Deep Dive: Multilingual Voice-Driven Listing Engine & Engineering Concepts](#5-deep-dive-multilingual-voice-driven-listing-engine--engineering-concepts)
6. [Proposed Work — Phase 3: Multimodal Vision Agent & Interactive Clarifier](#6-proposed-work--phase-3-multimodal-vision-agent--interactive-clarifier)

---

## 1. Executive Summary

**Listify AI** is a web-based universal e-commerce listing and marketplace platform designed to remove the friction of product catalog creation for merchants while delivering a responsive, multilingual shopping experience for buyers.

As built today, Listify AI provides two dedicated, role-separated portals—a **Seller Portal** and a **Buyer Marketplace**—covering six retail categories (**Electronics, Gadgets, Apparel & Fashion, Home & Kitchen, Beauty, and Books**). Sellers can onboard their stores, manage inventory, and create product listings either manually or through an AI-powered **Multilingual Voice-Driven Listing Engine** that understands spoken **English, Hindi, and Assamese**, extracts and normalizes structured English listing fields (title, category, price, full technical specifications, and tags), asks targeted follow-up questions if mandatory information is missing, and automatically generates Hindi and Assamese translations. Buyers can search and filter the marketplace, switch product display languages across five Indian languages (**English, Hindi, Assamese, Tamil, and Bengali**), view merchant storefronts, save items to a wishlist, and manage purchases through a persistent Shopping Bag and checkout flow.

---

## 2. Technology Stack & APIs Used

| Layer | Technology / Service | Purpose in Listify AI |
|---|---|---|
| **Frontend Framework** | React `^18.2.0`, ReactDOM `^18.2.0` | Component-based UI, state-driven routing, controlled forms, and state machines |
| **Build Tooling** | Vite `^5.2.0`, `@vitejs/plugin-react` `^4.2.1` | Fast ES-module bundling, Hot Module Replacement (HMR), and `import.meta.env` config |
| **Iconography & Visuals** | `lucide-react` `^0.383.0`, Custom SVG `LogoMark` | Crisp vector icons across navigation, categories, voice UI, and product medallions |
| **Styling System** | JavaScript Design Tokens (`src/styles/theme.js`) | 5-shade palette, glassmorphic gradient card presets, shadows, and ambient backgrounds |
| **Live Speech-to-Text** | Browser **Web Speech API** (`SpeechRecognition` / `webkitSpeechRecognition`) | Real-time streaming transcription for **English (`en-IN`)** and **Hindi (`hi-IN`)** |
| **Audio Capture** | Browser **MediaRecorder API** & `navigator.mediaDevices.getUserMedia` | Microphone audio stream capture (`audio/webm`, `mp4`, `ogg`) for **Assamese** and fallback browsers |
| **AI Extraction & Translation** | **Google Gemini Developer API** (`gemini-3.5-flash-lite`, fallback `gemini-flash-latest`) | Multimodal audio & text understanding, JSON extraction, English normalization, and Hindi/Assamese translation |
| **Offline NLP Fallback** | Custom JavaScript Regex & Keyword Engine (`_demoParser`) | Deterministic local extraction when offline or when no Gemini API key is configured |
| **Browser Utilities** | `FileReader` API, Clipboard API (`navigator.clipboard`), Fetch API | Base64 audio encoding for Gemini `inlineData`, one-click copy of specs, REST API calls |
| **Prepared LLM Helper** | Anthropic Claude helper (`src/utils/api.js`) | Prepared REST client (`generateListing`, `generateProfile`) reserved for future channel expansion |

---

## 3. System Architecture & Directory Structure

### High-Level Architecture
```
                         ┌──────────────────────────────────────────────┐
                         │               React Application              │
                         │                 (src/App.jsx)                │
                         │  Central State: sellers, products, buyers,   │
                         │  currentUser, page, selectedProduct,         │
                         │  viewSeller, buyerTab                        │
                         └─────────┬─────────────────────────┬──────────┘
                                   │                         │
            ┌──────────────────────▼───────┐       ┌─────────▼──────────────────────┐
            │       Seller Workspace       │       │        Buyer Storefront        │
            ├──────────────────────────────┤       ├────────────────────────────────┤
            │ • SellerOnboarding           │       │ • BuyerCatalog                 │
            │ • SellerDashboard            │       │   - Search & 7 Categories      │
            │ • ProductUpload              │       │   - 5 Display Languages        │
            │   ├─ Manual Entry Form       │       │   - Wishlist / Saved Items     │
            │   └─ VoiceUpload (Voice AI)  │       │   - Shopping Bag & Checkout    │
            │ • ProductDetail              │       │ • BuyerProductView             │
            │ • MeetTheMaker               │       │   - Specs, Q&A, Bag & Wishlist │
            └──────────────┬───────────────┘       └────────────────────────────────┘
                           │
            ┌──────────────▼────────────────────────────────────────────────────────┐
            │                Voice Agent Engine (src/utils/voiceAgent.js)           │
            ├──────────────────────────────┬────────────────────────────────────────┤
            │ English / Hindi              │ Assamese / Non-SpeechRecognition       │
            │ Web Speech API (en-IN/hi-IN) │ MediaRecorder API (audio/webm/mp4)     │
            └──────────────┬───────────────┴──────────────────┬─────────────────────┘
                           │                                  │
                           └──────────────┬───────────────────┘
                                          ▼
                   ┌──────────────────────────────────────────────┐
                   │   Gemini 3.5 Flash Lite (JSON Mode + Audio)  │
                   │   (Fallback: _demoParser Regex/Keyword NLP)  │
                   └──────────────────────┬───────────────────────┘
                                          ▼
                   ┌──────────────────────────────────────────────┐
                   │  HITL Clarifier -> Auto-Filled Product Form  │
                   └──────────────────────────────────────────────┘
```

### Repository Structure
```
ListifyAI/
├── index.html                           # HTML entry ("Listify AI — Universal Multimodal E-Commerce Engine")
├── package.json                         # listify-ai v1.0.0 dependencies and Vite scripts
├── vite.config.js                       # Vite + React plugin config
├── .gitignore                           # Excludes node_modules, dist, .env*, src/info.txt, .DS_Store
├── .env.example                         # Template for VITE_GEMINI_API_KEY & VITE_ANTHROPIC_API_KEY
├── public/
│   └── logo.jpg                         # Generated brand logo asset
└── src/
    ├── main.jsx                         # React root mount
    ├── App.jsx                          # Global state store, CSS injection, page router
    ├── styles/
    │   └── theme.js                     # Color palette, shadow helper, gradient card tokens
    ├── data/
    │   └── mockData.js                  # Initial SELLERS, PRODUCTS (with 5 translations), BUYERS, CATEGORIES, LANGUAGES
    ├── utils/
    │   ├── voiceAgent.js                # Multilingual voice capture, Gemini text/audio extractor, HITL clarifier
    │   └── api.js                       # Prepared Anthropic Claude helper functions
    ├── pages/
    │   ├── Landing.jsx                  # Hero landing page with Seller Portal & Buyer Marketplace cards
    │   ├── Auth.jsx                     # Dual-mode Sign In / Sign Up (Email, Phone/OTP, Quick Demo Login)
    │   └── SellerOnboarding.jsx         # New seller store setup wizard
    └── components/
        ├── shared/
        │   └── index.jsx                # LivelyPageBg, TopNav, ProductCard, ProductGraphic, CategoryIcon, Avatar, Btn, Badge, QARow
        ├── seller/
        │   ├── SellerDashboard.jsx      # Overview metrics, inquiry tips, notifications, inventory catalog search
        │   ├── ProductUpload.jsx        # Manual Entry & Voice Input toggle, icon/backdrop pickers, save handler
        │   ├── VoiceUpload.jsx          # Language selector, mic UI, live transcript, clarification, results review
        │   ├── ProductDetail.jsx        # Seller-facing listing preview, badges, specs, tags, copy summary
        │   └── MeetTheMaker.jsx         # Merchant bio, certifications, and store catalog grid
        └── buyer/
            ├── BuyerCatalog.jsx         # Marketplace grid, search, language switcher, categories, Saved & Bag tabs
            └── BuyerProductView.jsx     # Product details, Q&A accordion, store link, persistent Add/View Bag bar
```

---

## 4. Core Platform Features (Design System, Seller Workspace & Buyer Marketplace)

### 4.1 Design System & Visual Architecture (`src/styles/theme.js`, `src/components/shared/index.jsx`)
- **5-Shade Cohesive Palette:** Built around Deep Navy (`#131B2E`), Steel Blue (`#2E5077`), Ocean Teal (`#4D8098`), Seafoam Mint (`#D6EDE8`), and Light Pink (`#FFD6DC` / `#FFE6EA` / `#FFF2F4`).
- **Gradient Surfaces & Lively Backgrounds:** `<LivelyPageBg>` renders a multi-stop pastel canvas (`#FFD6DC → #F4E2E7 → #D6EDE8 → #BDDEE6`), layered radial glows, fine dot-matrix texture, and floating geometric orbs. Standardized card presets (`card`, `cardTinted`, `cardBlush`, `cardDark`, `cardTeal`) keep symmetric boxes visually consistent.
- **Vector Product Medallions & Brand Identity:** `<ProductGraphic>` pairs category-matched Lucide vector icons with concentric frosted-glass rings over customizable gradient backdrops, alongside the custom SVG `<LogoMark>` used in `Landing.jsx`, `Auth.jsx`, and `TopNav`.

### 4.2 Role-Separated Authentication & Seller Onboarding (`Landing.jsx`, `Auth.jsx`, `SellerOnboarding.jsx`)
- **Strict Role Entry:** Users enter through dedicated **Seller Portal** or **Buyer Marketplace** cards on `Landing.jsx` (with non-clickable static role badges in `TopNav`).
- **Authentication Options:** Email/password login, phone/OTP demo signup (`123456`), and one-click **Quick Demo Login** for 3 sellers (`Alex Vance`, `Rohan Kapoor`, `Kavitha Rao`) and 1 buyer (`Anjali Singh`).
- **Onboarding Wizard:** Newly registered sellers without `profileComplete` are routed to `SellerOnboarding.jsx` to define their store name, location, and business bio.

### 4.3 Seller Workspace (`SellerDashboard.jsx`, `ProductUpload.jsx`, `ProductDetail.jsx`, `MeetTheMaker.jsx`)
- **Seller Dashboard:** Hero header with merchant details, symmetric light-pink KPI cards (**Total Products** and **Target Channels**), customer inquiry tips, notifications panel, and an inventory catalog tab with live search.
- **Manual Product Upload Form:** Controlled inputs for Title, Category, Selling Price (`₹ INR`), Lucide Thumbnail Icon (`10` options), Card Backdrop Shading (`6` palette gradients), Target Platform Readiness Badges (`Amazon Eligible`, `Flipkart Compliant`, `Shopify Ready`), Technical Specifications, and Search Tags.
- **Product Detail & Merchant Storefront:** Displays complete technical specs, tags, one-click clipboard summary export, store bio, and certifications.

### 4.4 Buyer Marketplace & Shopping Bag (`BuyerCatalog.jsx`, `BuyerProductView.jsx`)
- **Discovery & Multilingual Browsing:** Real-time keyword search across titles and tags, `7` category chips (`All` + `6` categories), and a `5`-language display switcher (**English, Hindi, Assamese, Tamil, Bengali**).
- **Wishlist & Persistent Shopping Bag:** Heart wishlist toggle (`Saved` tab), prominent **View Bag** button in the marketplace header, **Add to Bag** controls on both catalog cards and `BuyerProductView.jsx`, `+` / `-` quantity steppers, item removal, live INR subtotal/total calculation, and order confirmation in the `Bag` tab.
- **Product Detail & FAQ:** Displays specifications, platform readiness badges, merchant storefront linking (`MeetTheMaker`), and interactive Q&A accordions (`<QARow>`).

---

## 5. Deep Dive: Multilingual Voice-Driven Listing Engine & Engineering Concepts

The core innovation of Listify AI is its **Voice-Driven Listing Engine**, implemented across [voiceAgent.js](file:///Users/mimansajain/Desktop/FYP%20Project/src/utils/voiceAgent.js), [VoiceUpload.jsx](file:///Users/mimansajain/Desktop/FYP%20Project/src/components/seller/VoiceUpload.jsx), and [ProductUpload.jsx](file:///Users/mimansajain/Desktop/FYP%20Project/src/components/seller/ProductUpload.jsx). Every step below pairs the **exact implementation workflow & technologies** with the **theoretical software/AI concepts** backing it.

```
[1. Select Language & Capture Voice]
    ├─ English / Hindi ──► Web Speech API (en-IN / hi-IN) ──► Live Streaming Text
    └─ Assamese / Fallback ─► MediaRecorder API ──► Audio Blob ──► Base64 Encoding
                                      │
                                      ▼
[2. Multimodal AI Extraction & Normalization (Gemini 3.5 Flash Lite)]
    ├─ Prompt + JSON Schema Enforcement (responseMimeType: "application/json")
    ├─ English Normalization (title, category, specs, tags strictly in English)
    └─ Auto-Translation (Hindi & Assamese titles/descriptions for Buyer Catalog)
                                      │
                   (On API error / missing key) ──► [3. Offline Regex Fallback (_demoParser)]
                                      │
                                      ▼
[4. Human-in-the-Loop (HITL) Clarification State Machine]
    └─ missingFields (title/category/price) ─► Prompt User ─► async mergeClarification()
                                      │
                                      ▼
[5. Review, Form Auto-Fill & Immutable State Commit]
    └─ "Use These Details" ─► ProductUpload Form + Translations ─► Save to App.jsx
```

---

### Step 1: Multilingual Voice Input & Dual-Channel Audio Capture
* **What Happens in the App:**
  1. On the `Voice Input` tab of `ProductUpload.jsx`, `VoiceUpload.jsx` presents three spoken-language pills defined by `VOICE_LANGUAGES` in `voiceAgent.js`: **English (`en-IN`)**, **Hindi (`hi-IN`)**, and **Assamese (`as-IN`)**.
  2. When the seller taps the microphone button (`handleStartRecording()`), the component inspects browser capabilities (`isSpeechSupported()`, `isAudioRecordingSupported()`) and the selected language's `usesAudioCapture` flag to pick the right capture channel:
     - **English & Hindi (on Chrome/Edge):** Calls `startListening(onTranscript, onError, onEnd, selectedLangObj.speechCode)` using the **Web Speech API** (`window.SpeechRecognition || window.webkitSpeechRecognition`) configured with `continuous = true`, `interimResults = true`, and `lang = "en-IN"` or `"hi-IN"`. As the seller speaks, interim and final transcripts stream live into the UI and are tracked inside mutable React refs (`transcriptRef`, `interimRef`, `phaseRef`).
     - **Assamese (or browsers without Web Speech API such as Safari/Firefox):** Calls `startAudioCapture()`, which requests microphone access via `navigator.mediaDevices.getUserMedia({ audio: true })` and records compressed audio chunks (`audio/webm;codecs=opus`, `audio/mp4`, or `audio/ogg`) through the **MediaRecorder API**. When the seller taps Stop, `stopAudioCapture()` finalizes the binary `Blob`, stops all hardware audio tracks to release the microphone, and uses `FileReader` (`blobToBase64()`) to convert the audio into a Base64 payload.
* **Technologies Used:** Browser Web Speech API (`SpeechRecognition`), `MediaDevices.getUserMedia`, `MediaRecorder API`, `Blob` & `FileReader` API, React `useRef` hooks.
* **Theoretical Concepts Applied:**
  - **Client-Side Streaming Automatic Speech Recognition (ASR):** Offloads acoustic-to-text decoding to the browser's speech engine for real-time user feedback (`interimResults`) in supported locales.
  - **Capability Detection & Platform-Constraint Bypass:** Because Chromium's Web Speech API does not support Assamese (`as-IN`), capability routing transparently switches to raw PCM/Opus audio capture (`MediaRecorder`) so Assamese speakers are never blocked by browser locale gaps.
  - **Closure Safety in Event-Driven Callbacks:** Async browser event listeners (`onresult`, `onend`) run inside stale closures if they read React state directly; storing live transcript buffers in `useRef` guarantees zero word loss when stopping or switching phases.

---

### Step 2: Multimodal AI Extraction, English Normalization & Translation
* **What Happens in the App:**
  1. Once recording stops (`handleStopAndProcess()`), `VoiceUpload.jsx` switches to the `processing` state and dispatches the payload to `voiceAgent.js`:
     - For **English / Hindi transcripts**: calls `extractProductFromTranscript(combined, languageHint)`.
     - For **Assamese / MediaRecorder audio**: calls `extractProductFromAudio(blob, mimeType, languageHint)`.
  2. Both functions call `callGeminiAPI(parts, apiKey)`, sending a `POST` request via the Fetch API to `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent` (with automatic failover to `gemini-flash-latest` on `404`), passing `VITE_GEMINI_API_KEY` inside the `x-goog-api-key` HTTP header.
  3. For audio, `parts` combines the text prompt and `{ inlineData: { mimeType, data: base64Audio } }`.
  4. `generationConfig` sets `temperature: 0.1`, `maxOutputTokens: 1200`, and `responseMimeType: "application/json"`.
  5. `EXTRACTION_SCHEMA_INSTRUCTIONS` directs Gemini to:
     - Accurately transcribe the speech (`transcript`), whether spoken in English, Hindi (Devanagari/Hinglish), or Assamese.
     - **Strictly normalize** `title`, `category` (one of the 6 exact catalog categories), `specs` (rich technical description & specifications), and `tags` into **clean English**, and extract `price` as a numeric INR value.
     - Automatically generate `translations.Hindi` and `translations.Assamese` (`{ title, desc }`) for buyer-side multilingual rendering.
  6. `parseGeminiResult()` parses the JSON response, sets `sourceEngine: "gemini"`, and computes `missingFields` by checking whether `title`, `category`, or `price` is null.
* **Technologies Used:** Google Gemini Developer API (`gemini-3.5-flash-lite`), Multimodal `inlineData` audio payload, JSON Response MIME enforcement, Fetch API, Vite `import.meta.env`.
* **Theoretical Concepts Applied:**
  - **Multimodal Foundation Models:** A unified vision/audio/text transformer processes raw audio waveforms directly alongside instructional text tokens (`inlineData` + prompt), eliminating the need for a separate Assamese Speech-to-Text pipeline.
  - **Zero-Shot Cross-Lingual Information Extraction & Normalization:** Without training custom Named Entity Recognition (NER) or machine-translation models, zero-shot prompting performs entity extraction, category classification, unit normalization (INR numbers), and Hindi/Assamese-to-English canonical translation in a single pass.
  - **Structured Output Constraint Enforcement:** Pairing low sampling temperature (`0.1`) with `responseMimeType: "application/json"` prevents conversational filler or markdown wrapping, yielding deterministic machine-readable schemas.
  - **API Key Hygiene:** Sending the key via `x-goog-api-key` HTTP headers (instead of `?key=` URL query params) avoids leaking credentials into browser history and server URL logs, while `.gitignore` excludes `.env` from version control.

---

### Step 3: Resilient Offline Fallback & System Transparency
* **What Happens in the App:**
  1. If `VITE_GEMINI_API_KEY` is missing from `.env` or if `callGeminiAPI` throws an HTTP/network error during transcript extraction, `extractProductFromTranscript` catches the exception and invokes `_demoParser(transcript, errorMessage)`.
  2. `_demoParser` runs five deterministic JavaScript extractors locally:
     - `extractTitle()`: matches `TITLE_INTRO_PATTERNS` regexes (`"I want to list..."`, `"selling..."`, etc.) up to price/conjunction delimiters, falling back to stop-word filtering for noun phrases.
     - `detectCategory()`: computes a weighted keyword match score across `CATEGORY_KEYWORDS` (multi-word matches score higher via `kw.split(" ").length`).
     - `extractPrice()`: runs `PRICE_PATTERNS` regexes matching currency markers (`₹`, `INR`, `Rs.`, `rupees`, `रुपये`, `টকা`) and validates ranges (`1` to `10,000,000`).
     - `extractSpecs()`: locates the first trigger in `SPEC_TRIGGERS` (`features`, `specifications`, `description`, `battery`, `warranty`, etc.) and captures the full remaining specification text.
     - `extractTags()`: builds up to 6 unique tags from the category and a curated attribute vocabulary (`tagWords`).
  3. The returned object marks `sourceEngine: "offline"` and attaches `geminiError`, which `VoiceUpload.jsx` renders as a visible status pill (**Gemini AI (English Normalized)** vs. **Offline Parser Fallback**) and warning banner.
* **Technologies Used:** JavaScript Regular Expressions, Set/String tokenization, `try/catch` async error boundary.
* **Theoretical Concepts Applied:**
  - **Graceful Degradation (Resilience Engineering):** Combining probabilistic LLM inference with a deterministic local rule-based parser ensures the English listing pipeline never hard-crashes during API outages or offline demos.
  - **Rule-Based Heuristic NLP:** Weighted bag-of-keywords scoring and regular-expression slot filling serve as a lightweight zero-dependency baseline.
  - **Observability & Error Transparency:** Exposing `sourceEngine` and `geminiError` prevents silent failure modes where a user might mistake offline fallback output for AI inference.

---

### Step 4: Human-in-the-Loop (HITL) Clarification State Machine
* **What Happens in the App:**
  1. `VoiceUpload.jsx` manages the entire session as a 5-state **Finite State Machine**: `idle` → `recording` → `processing` → `clarifying` → `results`.
  2. After extraction, `applyExtractionResult()` checks `result.missingFields`. If any mandatory field (`title`, `category`, `price`) is missing:
     - The UI transitions to `clarifying`.
     - `generateClarificationQuestion(missingFields)` produces a targeted, priority-ordered question (`title > category > price` — including combined questions if multiple fields are missing).
     - The seller sees a summary of what has already been extracted plus what is missing, and types a follow-up answer in **English, Hindi, or Assamese** (`clarifyAnswer`).
  3. Submitting the answer triggers `handleClarifySubmit()` → `await mergeClarification(extracted, answer)`:
     - When `VITE_GEMINI_API_KEY` is present, Gemini merges the existing partial JSON, the `missingFields` list, and the seller's follow-up reply (translating/normalizing into English and updating `translations`), with local regex merging as fallback.
     - If `missingFields` is now empty, the machine transitions to `results`; otherwise, it asks the next remaining question.
* **Technologies Used:** React state-driven FSM, async/await state transitions, Gemini contextual JSON patching.
* **Theoretical Concepts Applied:**
  - **Finite State Machine (FSM) UI Architecture:** Modeling the voice workflow as mutually exclusive states (`idle`, `recording`, `processing`, `clarifying`, `results`) eliminates invalid UI combinations (e.g., submitting results while still recording).
  - **Human-in-the-Loop (HITL) Validation & Hallucination Prevention:** Rather than letting the LLM guess an unseen selling price or fabricate a category, incomplete schemas trigger a targeted human verification loop, ensuring factual accuracy.
  - **Iterative Context Merging:** Preserves previously validated attributes across turns while selectively patching unresolved slots.

---

### Step 5: Review, Form Auto-Fill & Final Catalog Commit
* **What Happens in the App:**
  1. In the `results` phase, `VoiceUpload.jsx` displays the processed transcript along with structured preview cards for `Product Title`, `Category`, `Price (₹)`, `Specifications & Description`, and `Suggested Tags`.
  2. The seller can click **Re-record** (`handleReRecord()`, resetting refs/timers/capture streams) or **Use These Details** (`handleUseDetails()`).
  3. `handleUseDetails()` invokes `onExtracted({ title, category, price, specs, tags, translations })` in `ProductUpload.jsx` (`handleVoiceExtracted()`), which:
     - Populates the manual form fields (`title`, `category`, `price`, `specs`, `tags`),
     - Caches the Hindi/Assamese `translations` in `voiceTranslations`,
     - Sets `voiceFilled = true` (highlighting auto-filled inputs and showing a confirmation banner) and switches back to the `manual` view for final review, icon/backdrop selection, and badge toggling.
  4. Clicking **Save Product Listing** (`handleSave()`) builds the complete `newProduct` record (attaching `t: voiceTranslations || {}`) and commits it to `products` and `sellers[seller.id].products` in `App.jsx`, making it immediately searchable and multilingual in `BuyerCatalog.jsx`.
* **Technologies Used:** React callback props, controlled form components, immutable state updates (`setProducts`, `setSellers`).
* **Theoretical Concepts Applied:**
  - **Single Source of Truth (SSOT) & Unidirectional Data Flow:** Global catalog state lives centrally in `App.jsx` and updates via immutable object/array spreads, immediately synchronizing `SellerDashboard` and `BuyerCatalog`.
  - **AI-Assisted Human Review (Zero-Typing with Override):** Automates 100% of typing while preserving final seller control over pricing, visual styling, and marketplace readiness flags before committing to the catalog.

---

### Summary of Agentic AI Concepts Implemented
Even without external orchestration frameworks like LangGraph or vector-database RAG, Listify AI implements seven core **Agentic AI design patterns** across `voiceAgent.js`, `VoiceUpload.jsx`, and `ProductUpload.jsx`:

1. **Sense → Think → Act Loop (Perception–Reasoning–Action):** Captures live speech/audio (*Sense*), reasons over unstructured multilingual input with `gemini-3.5-flash-lite` (*Think*), and invokes either a clarification prompt or catalog form population (*Act*).
2. **Goal-Directed Task Decomposition:** Breaks catalog creation into discrete stages—Capture → Multilingual Extraction & Normalization → Schema Completeness Validation (`missingFields`) → Clarification & Slot Patching → Form Commit—instead of a single free-form chat reply.
3. **Human-in-the-Loop (HITL) Interrupt & Validation:** Rather than hallucinating missing prices or product names, the agent pauses at `clarifying`, triggers `generateClarificationQuestion()` (`title > category > price`), and resumes only after verified seller input.
4. **Stateful Turn-to-Turn Memory (`mergeClarification`):** Injects the existing partial JSON, unresolved `missingFields`, and the seller's follow-up reply back into Gemini so previously extracted attributes remain intact while missing slots are patched.
5. **Structured Output Contracts & Schema Guardrails:** `EXTRACTION_SCHEMA_INSTRUCTIONS` paired with `responseMimeType: "application/json"` and `temperature: 0.1` binds the LLM to a deterministic JSON interface (6 constrained categories, numeric INR price, English fields, and structured `translations`).
6. **Capability-Aware Tool Routing & Neuro-Symbolic Fallback:** Routes input channels dynamically between Web Speech API (`en-IN`, `hi-IN`) and `MediaRecorder` + Gemini multimodal `inlineData` (`as-IN` / unsupported browsers), fails over models (`gemini-3.5-flash-lite` → `gemini-flash-latest`), and falls back to symbolic regex/keyword rules (`_demoParser`) when offline.
7. **Cross-Lingual Canonical Grounding:** Treats English as the canonical internal representation for catalog consistency while simultaneously synthesizing localized `Hindi` and `Assamese` translations for the Buyer Marketplace.

> **Architectural Scope Note:** Currently, Listify AI operates as a **single goal-directed agent orchestrated by an explicit React Finite State Machine** (`idle → recording → processing → clarifying → results`) using zero-shot structured prompting. Multi-agent graph frameworks (such as **LangGraph**) and retrieval pipelines (**RAG**) are not yet used and become relevant when scaling to multi-channel compliance agents and semantic catalog retrieval in later phases.

---

## 6. Proposed Work — Phase 3: Multimodal Vision Agent & Interactive Clarifier

### 6.1 What Is to Be Done in Phase 3
Phase 3 introduces an **Image-First Listing Workflow (`Image AI`)**, allowing sellers to upload or snap a photo of a physical product and let a Multimodal Vision Agent generate the listing, followed by a preferred-mode (**Voice or Text**) clarification step for attributes that cannot be determined visually:

1. **Image-First Upload Tab (`ProductUpload.jsx` + new `ImageUpload.jsx`):**
   - Add a 3rd mode tab (`Image Input`) alongside `Manual Entry` and `Voice Input`.
   - Support drag-and-drop upload, file picker, and mobile/webcam capture (`accept="image/*"`, `capture="environment"`), with live image preview and client-side resizing/compression.
2. **Vision Inspection Agent (new `src/utils/visionAgent.js`):**
   - Analyze product photographs via Gemini multimodal `inlineData` (`image/jpeg`, `image/png`, `image/webp`) to extract:
     - Product `title` and `category`
     - Visual attributes: **color**, **material/finish**, **pattern/design**, **visible brand/label OCR text**, and **condition/packaging**
     - Generated English `specs` description, search `tags`, and `Hindi`/`Assamese` `translations`.
3. **Attribute Completeness & Confidence Evaluator:**
   - Assign per-field confidence (`high`, `medium`, `low`) and flag **non-visual missing fields** that cannot be inferred reliably from a photo alone—such as **exact selling price (`₹`)**, **warranty duration**, **internal hardware specs** (e.g., battery mAh), or **size variants**.
4. **Preferred-Mode Interactive Clarifier (Voice OR Text):**
   - Display detected attributes with confidence badges and let the seller supply missing or low-confidence details using **either**:
     - **Voice Reply** (reusing Phase 2's multilingual `voiceAgent.js` in English, Hindi, or Assamese), **or**
     - **Text Keyboard Input**.
5. **Visual-Input Fusion & Product Photo Rendering:**
   - Merge vision extractions and seller clarifications into a unified product record storing the compressed product image (`imageDataUrl`), and update `ProductCard`, `BuyerCatalog`, `BuyerProductView`, and `ProductDetail` to render real uploaded product photos alongside the `<ProductGraphic>` fallback.

### 6.2 Brief Overview of How Phase 3 Will Be Implemented

```
  Seller uploads/captures product photo (JPEG / PNG / WebP)
                    │
                    ▼
  Client-Side Canvas Resize & Base64 Encoding (ImageUpload.jsx)
                    │
                    ▼
  Vision Inspection Agent: extractProductFromImage() (visionAgent.js)
  ──► Gemini Multimodal API (Prompt + inlineData image)
                    │
                    ▼
  Structured Output + Confidence Map:
  { title, category, visualSpecs, ocrText, tags, translations,
    confidence: { title: "high", price: "low", specs: "medium" },
    missingFields: ["price", ...] }
                    │
         ┌──────────┴──────────┐
   Missing / Low         All Required Fields
   Confidence Fields     High Confidence
         │                     │
         ▼                     │
  Dual-Mode Clarifier          │
  (Voice via voiceAgent.js     │
   OR Text Keyboard Input)     │
         │                     │
         └──────────┬──────────┘
                    ▼
  mergeVisualClarification() ──► Populate ProductUpload Form + Render Real Photo
```

- **Step 1 — `src/utils/visionAgent.js`:**
  - Implement `compressImageToBase64(file, maxWidth = 1024)` using `FileReader` and HTML5 `<canvas>` to keep image payloads lightweight (`~100–300 KB`).
  - Implement `extractProductFromImage(base64Data, mimeType)` calling `generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent` with `inlineData` and `responseMimeType: "application/json"` to return structured attributes, OCR text, translations, per-field `confidence`, and `missingFields`.
  - Implement `mergeVisualClarification(visionResult, userInput, inputMode)` (reusing `voiceAgent.js` audio/speech capture when `inputMode === "voice"`).
- **Step 2 — `src/components/seller/ImageUpload.jsx`:**
  - Build a 4-state FSM UI (`upload` → `analyzing` → `clarifying` → `results`) styled in the Listify AI light-pink/mint/navy design system (`theme.js`), showing image preview, confidence badges, and a Voice/Text toggle inside the clarification panel.
- **Step 3 — Form & Catalog Integration:**
  - Add `"image"` mode to `ProductUpload.jsx`, persist `imageDataUrl` and `translations` on `newProduct`, and update `ProductCard`, `BuyerCatalog`, `BuyerProductView`, and `ProductDetail` to display `<img src={p.image} ... />` when present.
