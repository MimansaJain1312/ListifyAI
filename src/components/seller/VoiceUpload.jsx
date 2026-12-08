import { useState, useRef, useEffect } from "react";
import {
  Mic, MicOff, RefreshCw, ArrowRight, Loader, CheckCircle, AlertCircle,
  Cpu, MessageSquare, Tag, Folder, IndianRupee, FileText, Sparkles, HelpCircle, Globe,
} from "lucide-react";
import { C, card, cardTinted, cardBlush, cardDark, sh } from "../../styles/theme.js";
import {
  VOICE_LANGUAGES,
  isSpeechSupported,
  isAudioRecordingSupported,
  startListening,
  stopListening,
  startAudioCapture,
  stopAudioCapture,
  cancelAudioCapture,
  extractProductFromTranscript,
  extractProductFromAudio,
  generateClarificationQuestion,
  mergeClarification,
} from "../../utils/voiceAgent.js";

// ─────────────────────────────────────────────────────────────────────────────
// VoiceUpload — Multilingual Voice Recording & Gemini AI Extraction Panel
// ─────────────────────────────────────────────────────────────────────────────

const VOICE_PRIMARY = "#2E5077";
const VOICE_ACCENT  = "#4D8098";
const VOICE_LIGHT   = "#D6EDE8";

const EXAMPLE_PROMPTS = [
  "English: \"I want to list wireless Bluetooth headphones, priced at 2499 rupees, features 30 hour battery and active noise cancellation\"",
  "Hindi: \"मैं एक ऑर्गेनिक कॉटन कुर्ता शर्ट बेचना चाहता हूँ, कीमत 1199 रुपये है, सांस लेने योग्य कपड़ा और सभी साइज में उपलब्ध है\"",
  "Assamese: \"মই এটা হাতেৰে বনোৱা মাটিৰ কফি মগৰ চেট বিক্ৰী কৰিব বিচাৰোঁ, দাম ৭৯৯ টকা, চাৰিটা কাপ আছে\"",
];

export default function VoiceUpload({ onExtracted, onCancel }) {
  const [voiceLang,      setVoiceLang]      = useState("en"); // en | hi | as
  const [phase,          setPhase]          = useState("idle"); // idle | recording | processing | results | clarifying
  const [transcript,     setTranscript]     = useState("");
  const [interimText,    setInterimText]    = useState("");
  const [extracted,      setExtracted]      = useState(null);
  const [clarifyQ,       setClarifyQ]       = useState("");
  const [clarifyAnswer,  setClarifyAnswer]  = useState("");
  const [clarifyLoading, setClarifyLoading] = useState(false);
  const [errorMsg,       setErrorMsg]       = useState("");
  const [durationSecs,   setDurationSecs]   = useState(0);
  const [exampleIdx,     setExampleIdx]     = useState(0);
  const [pulseAnim,      setPulseAnim]      = useState(false);
  const [recordingMode,  setRecordingMode]  = useState("speech"); // speech | audio

  const timerRef      = useRef(null);
  const transcriptRef = useRef("");
  const interimRef    = useRef("");
  const phaseRef      = useRef("idle");

  const speechOk = isSpeechSupported();
  const audioOk  = isAudioRecordingSupported();
  const canRecordAny = speechOk || audioOk;

  const selectedLangObj = VOICE_LANGUAGES.find((l) => l.id === voiceLang) || VOICE_LANGUAGES[0];

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    const iv = setInterval(() => setExampleIdx((i) => (i + 1) % EXAMPLE_PROMPTS.length), 4500);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    if (phase === "recording") {
      const iv = setInterval(() => setPulseAnim((p) => !p), 600);
      return () => clearInterval(iv);
    }
    setPulseAnim(false);
  }, [phase]);

  useEffect(() => {
    if (phase === "recording") {
      timerRef.current = setInterval(() => setDurationSecs((s) => s + 1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [phase]);

  const applyExtractionResult = (result) => {
    setExtracted(result);
    if (result.transcript) {
      setTranscript(result.transcript);
      transcriptRef.current = result.transcript;
    }

    if (result.missingFields && result.missingFields.length > 0) {
      const q = generateClarificationQuestion(result.missingFields);
      setClarifyQ(q);
      setClarifyAnswer("");
      setPhase("clarifying");
    } else {
      setPhase("results");
    }
  };

  const handleStartRecording = async () => {
    setErrorMsg("");
    setTranscript("");
    setInterimText("");
    transcriptRef.current = "";
    interimRef.current = "";
    setDurationSecs(0);
    setExtracted(null);

    // Assamese (or browsers without Web Speech API) use MediaRecorder + Gemini Multimodal Audio
    const useAudio = selectedLangObj.usesAudioCapture || !speechOk;

    if (useAudio) {
      if (!audioOk) {
        setErrorMsg("Audio recording is not supported in this browser.");
        return;
      }
      setRecordingMode("audio");
      setPhase("recording");
      try {
        await startAudioCapture();
      } catch (e) {
        setErrorMsg("Could not access microphone: " + e.message);
        setPhase("idle");
      }
      return;
    }

    // English & Hindi use Web Speech API for live streaming transcript
    setRecordingMode("speech");
    setPhase("recording");
    startListening(
      (text, isFinal) => {
        if (isFinal) {
          transcriptRef.current = text;
          interimRef.current = "";
          setTranscript(text);
          setInterimText("");
        } else {
          const baseLen = transcriptRef.current ? transcriptRef.current.length + 1 : 0;
          const tail = text.slice(baseLen);
          interimRef.current = tail;
          setInterimText(tail);
        }
      },
      (err) => {
        setErrorMsg(err);
        setPhase("idle");
      },
      () => {
        if (phaseRef.current === "recording") handleStopAndProcess();
      },
      selectedLangObj.speechCode
    );
  };

  const handleStopAndProcess = async () => {
    setPhase("processing");

    if (recordingMode === "audio") {
      try {
        const captured = await stopAudioCapture();
        if (!captured || !captured.blob || captured.blob.size < 500) {
          setErrorMsg("No audio captured. Please tap the mic and speak clearly.");
          setPhase("idle");
          return;
        }
        const result = await extractProductFromAudio(
          captured.blob,
          captured.mimeType,
          selectedLangObj.label
        );
        applyExtractionResult(result);
      } catch (e) {
        setErrorMsg("Audio extraction failed: " + e.message);
        setPhase("idle");
      }
      return;
    }

    stopListening();
    const combined = `${transcriptRef.current} ${interimRef.current}`.trim();
    if (!combined || combined.length < 3) {
      setErrorMsg("No speech detected. Please try again and speak clearly.");
      setPhase("idle");
      return;
    }

    try {
      const result = await extractProductFromTranscript(combined, selectedLangObj.label);
      applyExtractionResult(result);
    } catch (e) {
      setErrorMsg("Extraction failed: " + e.message);
      setPhase("idle");
    }
  };

  const handleClarifySubmit = async () => {
    if (!clarifyAnswer.trim() || clarifyLoading) return;
    setClarifyLoading(true);
    try {
      const merged = await mergeClarification(extracted, clarifyAnswer.trim());
      setExtracted(merged);

      if (merged.missingFields && merged.missingFields.length > 0) {
        const q = generateClarificationQuestion(merged.missingFields);
        setClarifyQ(q);
        setClarifyAnswer("");
      } else {
        setPhase("results");
      }
    } finally {
      setClarifyLoading(false);
    }
  };

  const handleUseDetails = () => {
    if (!extracted) return;
    onExtracted({
      title:        extracted.title        || "",
      category:     extracted.category     || "Electronics",
      price:        extracted.price        || "",
      specs:        extracted.specs        || "",
      tags:         (extracted.tags || []).join(", "),
      translations: extracted.translations || {},
    });
  };

  const handleReRecord = () => {
    stopListening();
    cancelAudioCapture();
    setPhase("idle");
    setTranscript("");
    setInterimText("");
    transcriptRef.current = "";
    interimRef.current = "";
    setExtracted(null);
    setErrorMsg("");
    setClarifyAnswer("");
    setDurationSecs(0);
  };

  const formatDuration = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  if (!canRecordAny) {
    return (
      <div style={{ ...card, padding: 28, textAlign: "center", border: `2px dashed ${C.a}` }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: "linear-gradient(135deg, #2E5077, #4D8098)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
          <MicOff size={26} color="#D6EDE8" />
        </div>
        <div style={{ fontSize: 16, fontWeight: 800, color: C.td, marginBottom: 8 }}>
          Voice Input Not Supported
        </div>
        <p style={{ fontSize: 13, color: C.tm, lineHeight: 1.7, marginBottom: 20 }}>
          Your browser doesn't support microphone speech or audio capture.<br />
          Please use <strong>Google Chrome</strong>, <strong>Microsoft Edge</strong>, or enable microphone permissions.
        </p>
        <button
          onClick={onCancel}
          style={{
            background: "linear-gradient(135deg, #2E5077, #4D8098)", border: "none",
            borderRadius: 10, padding: "9px 20px", cursor: "pointer", fontSize: 13, color: "#fff", fontWeight: 700,
          }}
        >
          Switch to Manual Entry
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* ── Error message ── */}
      {errorMsg && (
        <div style={{ display: "flex", gap: 10, alignItems: "flex-start", background: "#FEF2F2", border: "1px solid #FCA5A5", borderRadius: 12, padding: "12px 16px" }}>
          <AlertCircle size={18} color="#DC2626" style={{ flexShrink: 0 }} />
          <span style={{ fontSize: 13, color: "#DC2626" }}>{errorMsg}</span>
        </div>
      )}

      {/* ── IDLE PHASE — Language Picker + Instructions + Mic button ── */}
      {phase === "idle" && (
        <div style={{ ...card, padding: 28, textAlign: "center", borderTop: `4px solid ${C.a}` }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: C.tm, marginBottom: 14, textTransform: "uppercase", letterSpacing: 0.7 }}>
            Select Spoken Language
          </div>

          {/* Language Selector */}
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 22, flexWrap: "wrap" }}>
            {VOICE_LANGUAGES.map((l) => {
              const active = voiceLang === l.id;
              return (
                <button
                  key={l.id}
                  onClick={() => setVoiceLang(l.id)}
                  style={{
                    padding: "8px 16px", borderRadius: 20,
                    border: `1.5px solid ${active ? C.pxd : "rgba(46,80,119,0.28)"}`,
                    background: active
                      ? "linear-gradient(135deg, #131B2E 0%, #2E5077 60%, #4D8098 100%)"
                      : "linear-gradient(135deg, #FFF2F4 0%, #FFD6DC 100%)",
                    color: active ? "#FFFFFF" : C.pxd,
                    cursor: "pointer", fontSize: 13, fontWeight: 700,
                    display: "inline-flex", alignItems: "center", gap: 6,
                    boxShadow: active ? sh(2) : sh(1),
                    transition: "all 0.2s",
                  }}
                >
                  <Globe size={13} color={active ? "#FFD6DC" : C.p} />
                  {l.label}
                </button>
              );
            })}
          </div>

          {/* Step guide — Symmetric Light Pink boxes */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 24 }}>
            {[
              { n: "1", Icon: Mic,         label: "Press Mic & Speak" },
              { n: "2", Icon: Cpu,         label: "AI Extracts Details" },
              { n: "3", Icon: CheckCircle, label: "Review & Save" },
            ].map((s) => {
              const Icon = s.Icon;
              return (
                <div key={s.n} style={{
                  background: "linear-gradient(145deg, #FFF2F4 0%, #FFE4E8 48%, #FFD6DC 100%)",
                  border: "1px solid rgba(46,80,119,0.20)",
                  borderRadius: 14, padding: 16, boxShadow: sh(1),
                }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 10,
                    background: "linear-gradient(135deg, #131B2E, #2E5077)",
                    display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 8px",
                  }}>
                    <Icon size={20} color="#FFD6DC" />
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: C.pxd }}>{s.label}</div>
                </div>
              );
            })}
          </div>

          {/* Example prompt */}
          <div style={{
            ...cardBlush, borderRadius: 12,
            padding: "13px 16px", marginBottom: 24, fontSize: 12, color: C.pxd,
            fontStyle: "italic", lineHeight: 1.6, minHeight: 54,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            transition: "all 0.3s",
          }}>
            <MessageSquare size={15} color={C.p} style={{ flexShrink: 0 }} />
            <span>{EXAMPLE_PROMPTS[exampleIdx]}</span>
          </div>

          {/* BIG MIC BUTTON */}
          <button
            onClick={handleStartRecording}
            style={{
              width: 100, height: 100, borderRadius: "50%",
              background: `linear-gradient(135deg, #131B2E 0%, ${VOICE_PRIMARY} 52%, ${VOICE_ACCENT} 100%)`,
              border: "3px solid rgba(255,214,220,0.65)", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 16px",
              boxShadow: `0 10px 32px rgba(46, 80, 119, 0.45)`,
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.07)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <Mic size={42} color="#FFD6DC" />
          </button>
          <div style={{ fontSize: 15, fontWeight: 800, color: VOICE_PRIMARY }}>Tap to Start Recording</div>
          <div style={{ fontSize: 12, color: C.tl, marginTop: 4 }}>
            Speak naturally in English, Hindi (हिन्दी), or Assamese (অসমীয়া)
          </div>
        </div>
      )}

      {/* ── RECORDING PHASE ── */}
      {phase === "recording" && (
        <div style={{ ...card, padding: 28, textAlign: "center", borderTop: "4px solid #DC2626" }}>
          <div style={{ position: "relative", display: "inline-block", marginBottom: 20 }}>
            <div style={{
              position: "absolute", inset: -12, borderRadius: "50%",
              border: `3px solid ${VOICE_PRIMARY}`,
              opacity: pulseAnim ? 0.7 : 0.2,
              transform: pulseAnim ? "scale(1.2)" : "scale(1)",
              transition: "all 0.6s ease",
              pointerEvents: "none",
            }} />
            <div style={{
              position: "absolute", inset: -24, borderRadius: "50%",
              border: `2px solid ${VOICE_ACCENT}`,
              opacity: pulseAnim ? 0.35 : 0.1,
              transform: pulseAnim ? "scale(1.35)" : "scale(1)",
              transition: "all 0.6s ease",
              pointerEvents: "none",
            }} />
            <button
              onClick={handleStopAndProcess}
              style={{
                width: 100, height: 100, borderRadius: "50%",
                background: `linear-gradient(135deg, #DC2626, #B91C1C)`,
                border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: `0 8px 32px rgba(220,38,38,0.45)`,
                position: "relative", zIndex: 1,
              }}
            >
              <MicOff size={40} color="#fff" />
            </button>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 8 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#DC2626", animation: "pulse 1s infinite" }} />
            <span style={{ fontSize: 14, fontWeight: 700, color: "#DC2626" }}>
              Recording ({selectedLangObj.label}) — {formatDuration(durationSecs)}
            </span>
          </div>

          <div style={{ fontSize: 12, color: C.tl, marginBottom: 20 }}>Tap the mic to stop and extract</div>

          <div style={{
            ...cardTinted, borderRadius: 12,
            padding: "14px 16px", minHeight: 80, textAlign: "left",
            fontSize: 13, color: C.td, lineHeight: 1.7,
          }}>
            {recordingMode === "audio" ? (
              <span style={{ color: C.tm, fontStyle: "italic", display: "inline-flex", alignItems: "center", gap: 6 }}>
                <Mic size={14} color={C.p} /> Recording audio in {selectedLangObj.label}... Gemini AI will transcribe and extract all details when you stop.
              </span>
            ) : (transcript || interimText) ? (
              <>
                <span style={{ color: C.td }}>{transcript} </span>
                <span style={{ color: C.tl }}>{interimText}</span>
              </>
            ) : (
              <span style={{ color: C.tm, fontStyle: "italic", display: "inline-flex", alignItems: "center", gap: 6 }}>
                <Mic size={14} color={C.p} /> Listening in {selectedLangObj.label}... speak now
              </span>
            )}
          </div>
        </div>
      )}

      {/* ── PROCESSING PHASE ── */}
      {phase === "processing" && (
        <div style={{ ...cardDark, padding: 48, textAlign: "center" }}>
          <div style={{ marginBottom: 20 }}>
            <Loader size={48} color="#FFD6DC" style={{ animation: "spin 1s linear infinite" }} />
          </div>
          <div style={{ fontSize: 17, fontWeight: 800, color: "#FFFFFF", marginBottom: 8 }}>
            Gemini AI Extracting Details...
          </div>
          <div style={{ fontSize: 13, color: "#D6EDE8", lineHeight: 1.7 }}>
            Understanding {selectedLangObj.label} speech & generating<br />
            title, category, price, full specifications, and translations
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 20, flexWrap: "wrap" }}>
            {["Transcribe", "Detect Category", "Extract Specs", "Translate"].map((step) => (
              <div key={step} style={{
                background: "rgba(255,214,220,0.16)", border: "1px solid rgba(255,214,220,0.32)",
                borderRadius: 20, padding: "4px 12px",
                fontSize: 11, fontWeight: 700, color: "#FFD6DC",
                display: "flex", alignItems: "center", gap: 5,
              }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#FFD6DC" }} />
                {step}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── CLARIFICATION PHASE ── */}
      {phase === "clarifying" && extracted && (
        <div style={{ ...card, padding: 24, borderTop: `4px solid ${C.p}` }}>
          <div style={{ display: "flex", gap: 10, marginBottom: 18, alignItems: "flex-start" }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: `linear-gradient(135deg, ${VOICE_PRIMARY}, ${VOICE_ACCENT})`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <AlertCircle size={18} color="#FFD6DC" />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 800, color: C.td, marginBottom: 2 }}>
                Clarification Needed
              </div>
              <div style={{ fontSize: 12, color: C.tm }}>
                Some details weren't clear from your recording
              </div>
            </div>
          </div>

          <div style={{ ...cardTinted, borderRadius: 12, padding: "12px 14px", marginBottom: 16, fontSize: 12 }}>
            <div style={{ fontWeight: 800, color: VOICE_PRIMARY, marginBottom: 6 }}>What I extracted so far:</div>
            {extracted.title    && <div style={{ color: C.td, marginBottom: 3 }}>Title: <strong>{extracted.title}</strong></div>}
            {extracted.category && <div style={{ color: C.td, marginBottom: 3 }}>Category: <strong>{extracted.category}</strong></div>}
            {extracted.price    && <div style={{ color: C.td, marginBottom: 3 }}>Price: <strong>₹{extracted.price}</strong></div>}
            {extracted.missingFields?.length > 0 && (
              <div style={{ color: "#DC2626", marginTop: 6, display: "flex", alignItems: "center", gap: 5, fontWeight: 700 }}>
                <HelpCircle size={13} /> Missing: {extracted.missingFields.join(", ")}
              </div>
            )}
          </div>

          <div style={{ fontSize: 14, fontWeight: 700, color: C.td, marginBottom: 10, display: "flex", alignItems: "center", gap: 7 }}>
            <Cpu size={16} color={C.p} /> {clarifyQ}
          </div>

          <input
            type="text"
            value={clarifyAnswer}
            onChange={(e) => setClarifyAnswer(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleClarifySubmit()}
            placeholder="Answer in English, Hindi, or Assamese..."
            autoFocus
            style={{
              width: "100%", padding: "11px 14px", borderRadius: 10,
              border: `2px solid ${VOICE_PRIMARY}`, fontSize: 14,
              background: "rgba(255,255,255,0.88)", color: C.td,
              outline: "none", boxSizing: "border-box",
              fontFamily: "inherit", marginBottom: 12,
            }}
          />

          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={handleReRecord}
              style={{
                flex: 1, padding: "10px 0", borderRadius: 10,
                background: VOICE_LIGHT, border: `1px solid ${C.bd}`,
                cursor: "pointer", fontSize: 13, fontWeight: 700, color: C.pxd,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              }}
            >
              <RefreshCw size={14} /> Re-record
            </button>
            <button
              onClick={handleClarifySubmit}
              disabled={!clarifyAnswer.trim() || clarifyLoading}
              style={{
                flex: 2, padding: "10px 0", borderRadius: 10,
                background: clarifyAnswer.trim() && !clarifyLoading
                  ? `linear-gradient(135deg,${VOICE_PRIMARY},${VOICE_ACCENT})`
                  : C.bd,
                border: "none", cursor: clarifyAnswer.trim() && !clarifyLoading ? "pointer" : "not-allowed",
                fontSize: 13, fontWeight: 700, color: "#fff",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              }}
            >
              {clarifyLoading ? "Updating..." : <>Submit Answer <ArrowRight size={14} /></>}
            </button>
          </div>
        </div>
      )}

      {/* ── RESULTS PHASE ── */}
      {phase === "results" && extracted && (
        <div style={{ ...card, padding: 24, borderTop: `4px solid ${C.a}` }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <CheckCircle size={22} color={C.p} />
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, color: C.td }}>AI Extraction Complete!</div>
                <div style={{ fontSize: 12, color: C.tm }}>Review the extracted details before applying</div>
              </div>
            </div>
            <span style={{
              background: extracted.sourceEngine === "gemini"
                ? "linear-gradient(135deg, #131B2E, #2E5077)"
                : "#FEF3C7",
              color: extracted.sourceEngine === "gemini" ? "#FFD6DC" : "#92400E",
              borderRadius: 20, padding: "4px 12px", fontSize: 11, fontWeight: 700,
            }}>
              {extracted.sourceEngine === "gemini" ? "Gemini AI (English Normalized)" : "Offline Parser Fallback"}
            </span>
          </div>

          {extracted.geminiError && (
            <div style={{ background: "#FEF2F2", border: "1px solid #FCA5A5", borderRadius: 10, padding: "10px 14px", marginBottom: 14, fontSize: 12, color: "#B91C1C" }}>
              Gemini fallback reason: {extracted.geminiError}
            </div>
          )}

          {transcript && (
            <div style={{ ...cardTinted, borderRadius: 10, padding: "10px 14px", marginBottom: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.p, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>
                Voice Transcript Processed ({selectedLangObj.label})
              </div>
              <div style={{ fontSize: 12, color: C.pxd, fontStyle: "italic", lineHeight: 1.6 }}>
                "{transcript.length > 220 ? transcript.slice(0, 220) + "..." : transcript}"
              </div>
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
            {[
              { label: "Product Title",  value: extracted.title,    Icon: Sparkles,    key: "title" },
              { label: "Category",       value: extracted.category, Icon: Folder,      key: "category" },
              { label: "Price (₹)",      value: extracted.price ? `₹${extracted.price}` : null, Icon: IndianRupee, key: "price" },
              { label: "Specifications & Description", value: extracted.specs, Icon: FileText, key: "specs" },
            ].map(({ label, value, Icon, key }) => (
              <div key={key} style={{
                display: "flex", gap: 12, alignItems: "flex-start",
                background: value ? "linear-gradient(135deg, #D6EDE8, #BFE2DA)" : "#FEF2F2",
                border: `1px solid ${value ? VOICE_PRIMARY + "38" : "#FCA5A5"}`,
                borderRadius: 10, padding: "11px 14px",
              }}>
                <div style={{
                  width: 30, height: 30, borderRadius: 8, flexShrink: 0,
                  background: value ? "rgba(46,80,119,0.14)" : "rgba(220,38,38,0.12)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <Icon size={15} color={value ? VOICE_PRIMARY : "#DC2626"} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: value ? VOICE_PRIMARY : "#DC2626", marginBottom: 2, textTransform: "uppercase", letterSpacing: 0.5 }}>
                    {label}
                  </div>
                  <div style={{ fontSize: 13, color: value ? C.td : "#DC2626", fontWeight: value ? 600 : 400, fontStyle: value ? "normal" : "italic" }}>
                    {value || "Not detected"}
                  </div>
                </div>
              </div>
            ))}

            {extracted.tags && extracted.tags.length > 0 && (
              <div style={{ ...cardTinted, borderRadius: 10, padding: "10px 14px" }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: VOICE_PRIMARY, marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5, display: "flex", alignItems: "center", gap: 5 }}>
                  <Tag size={12} /> Suggested Tags
                </div>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {extracted.tags.map((tag) => (
                    <span key={tag} style={{
                      background: "rgba(46,80,119,0.14)", color: VOICE_PRIMARY,
                      borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 700,
                    }}>
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={handleReRecord}
              style={{
                flex: 1, padding: "11px 0", borderRadius: 12,
                background: VOICE_LIGHT, border: `1px solid ${C.bd}`,
                cursor: "pointer", fontSize: 13, fontWeight: 700, color: C.pxd,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              }}
            >
              <RefreshCw size={14} /> Re-record
            </button>
            <button
              onClick={handleUseDetails}
              style={{
                flex: 2, padding: "11px 0", borderRadius: 12,
                background: `linear-gradient(135deg,${VOICE_PRIMARY},${VOICE_ACCENT})`,
                border: "none", cursor: "pointer",
                fontSize: 14, fontWeight: 700, color: "#fff",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                boxShadow: `0 4px 16px ${VOICE_PRIMARY}40`,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-1px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              Use These Details <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
