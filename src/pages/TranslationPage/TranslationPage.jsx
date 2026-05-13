import { useState, useRef } from "react";
import {
  FaExchangeAlt,
  FaMicrophone,
  FaVolumeUp,
  FaCopy,
  FaCheck,
  FaTimes,
  FaSpinner,
} from "react-icons/fa";

import Navbar from "../../components/layouts/Navbar/Navbar";
import Footer from "../../components/layouts/Footer/Footer";
import { translateText } from "../../services/translationService";

import "./TranslationPage.css";

const LANGUAGES = [
  { name: "English", code: "en" },
  { name: "Marathi", code: "mr" },
  { name: "Hindi", code: "hi" },
  { name: "Gujarati", code: "gu" },
  { name: "Tamil", code: "ta" },
  { name: "Bengali", code: "bn" },
  { name: "Telugu", code: "te" },
  { name: "Kannada", code: "kn" },
  { name: "Punjabi", code: "pa" },
  { name: "French", code: "fr" },
  { name: "German", code: "de" },
  { name: "Spanish", code: "es" },
  { name: "Italian", code: "it" },
  { name: "Portuguese", code: "pt" },
  { name: "Russian", code: "ru" },
  { name: "Japanese", code: "ja" },
  { name: "Korean", code: "ko" },
  { name: "Chinese (Simplified)", code: "zh-CN" },
  { name: "Arabic", code: "ar" },
  { name: "Turkish", code: "tr" },
];

const MAX_CHARS = 5000;

function TranslationPage() {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [sourceLang, setSourceLang] = useState("en");
  const [targetLang, setTargetLang] = useState("mr");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const recognitionRef = useRef(null);

  /* ─── Translate ─────────────────────────────── */
  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    setIsLoading(true);
    setError("");
    setTranslatedText("");

    try {
      const result = await translateText(inputText, targetLang, sourceLang);
      setTranslatedText(result);
    } catch (err) {
      console.error(err);
      setError("Translation failed. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  /* ─── Ctrl+Enter shortcut ───────────────────── */
  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      handleTranslate();
    }
  };

  /* ─── Swap languages ────────────────────────── */
  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(translatedText);
    setTranslatedText(inputText);
    setError("");
  };

  /* ─── Copy to clipboard ─────────────────────── */
  const copyTranslation = () => {
    if (!translatedText) return;
    navigator.clipboard.writeText(translatedText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  /* ─── Text-to-speech ────────────────────────── */
  const speakText = (text, lang) => {
    if (!text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    window.speechSynthesis.speak(utterance);
  };

  /* ─── Voice input (speech-to-text) ─────────── */
  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Voice input is not supported in your browser.");
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = sourceLang;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setInputText((prev) => (prev ? prev + " " + transcript : transcript));
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  };

  /* ─── Clear ─────────────────────────────────── */
  const clearAll = () => {
    setInputText("");
    setTranslatedText("");
    setError("");
  };

  /* ─── Render ─────────────────────────────────── */
  return (
    <>
      <Navbar />

      <div className="translate-page">
        {/* Hero */}
        <div className="translate-hero">
          <h1 className="translate-hero-title">Translate</h1>
          <p className="translate-hero-sub">
            Instantly translate text between {LANGUAGES.length}+ languages
          </p>
        </div>

        <div className="translate-container">
          {/* ── LEFT BOX ─ Input ── */}
          <div className="translate-box">
            <div className="translate-header">
              <select
                value={sourceLang}
                onChange={(e) => setSourceLang(e.target.value)}
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>

            <textarea
              placeholder={"Enter text…\n(Ctrl + Enter to translate)"}
              value={inputText}
              onChange={(e) => {
                if (e.target.value.length <= MAX_CHARS)
                  setInputText(e.target.value);
              }}
              onKeyDown={handleKeyDown}
              spellCheck
            />

            <div className="translate-footer">
              <span className="char-count">
                {inputText.length} / {MAX_CHARS}
              </span>

              <div className="translate-actions">
                {/* Voice Input */}
                <button
                  className={`icon-btn${isListening ? " listening" : ""}`}
                  onClick={startListening}
                  title={isListening ? "Stop listening" : "Voice input"}
                >
                  <FaMicrophone />
                </button>

                {/* Speak Input */}
                <button
                  className="icon-btn"
                  onClick={() => speakText(inputText, sourceLang)}
                  title="Read input aloud"
                  disabled={!inputText}
                >
                  <FaVolumeUp />
                </button>

                {/* Clear */}
                <button
                  className="icon-btn"
                  onClick={clearAll}
                  title="Clear all"
                  disabled={!inputText}
                >
                  <FaTimes />
                </button>

                {/* Translate */}
                <button
                  className="translate-btn"
                  onClick={handleTranslate}
                  disabled={isLoading || !inputText.trim()}
                >
                  {isLoading ? (
                    <>
                      <FaSpinner className="spin" />
                      Translating…
                    </>
                  ) : (
                    "Translate"
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* ── SWAP BUTTON ── */}
          <div className="swap-wrapper">
            <button
              className="swap-btn"
              onClick={swapLanguages}
              title="Swap languages"
            >
              <FaExchangeAlt />
            </button>
          </div>

          {/* ── RIGHT BOX ─ Output ── */}
          <div className="translate-box output-box">
            <div className="translate-header">
              <select
                value={targetLang}
                onChange={(e) => setTargetLang(e.target.value)}
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>

            <div
              className={`translated-content${
                !translatedText && !error && !isLoading ? " is-placeholder" : ""
              }${error ? " has-error" : ""}`}
            >
              {error ? (
                <span className="error-msg">{error}</span>
              ) : isLoading ? (
                <span className="loading-dots">
                  <span />
                  <span />
                  <span />
                </span>
              ) : (
                translatedText || "Translation will appear here"
              )}
            </div>

            <div className="translate-footer">
              <span />
              <div className="translate-actions">
                {/* Speak Output */}
                <button
                  className="icon-btn"
                  onClick={() => speakText(translatedText, targetLang)}
                  title="Listen to translation"
                  disabled={!translatedText}
                >
                  <FaVolumeUp />
                </button>

                {/* Copy */}
                <button
                  className={`icon-btn${copied ? " copied" : ""}`}
                  onClick={copyTranslation}
                  title={copied ? "Copied!" : "Copy translation"}
                  disabled={!translatedText}
                >
                  {copied ? <FaCheck /> : <FaCopy />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default TranslationPage;