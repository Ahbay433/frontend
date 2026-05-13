import { useState, useEffect } from "react";
import { translateText } from "../../../services/translationService";
import "./Meaning.css";

function Meaning({ text, targetLang = 'en', langName = 'English' }) {
  const [translatedMeaning, setTranslatedMeaning] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchTranslation = async () => {
      if (!text) {
        setTranslatedMeaning("");
        return;
      }
      if (targetLang === 'en') {
        setTranslatedMeaning(text);
        return;
      }
      
      try {
        setIsLoading(true);
        const translated = await translateText(text, targetLang);
        setTranslatedMeaning(translated);
      } catch (err) {
        setTranslatedMeaning(text); // fallback to English
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchTranslation();
  }, [text, targetLang]);

  return (
    <div className="meaning-container">
      <div className="meaning-header">
        <h2>{langName} Meaning</h2>
      </div>

      <p className="meaning-text">
        {isLoading ? "Translating..." : (translatedMeaning || "No meaning available")}
      </p>
    </div>
  );
}

export default Meaning;