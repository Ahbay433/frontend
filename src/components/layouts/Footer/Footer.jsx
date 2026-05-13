import { useState, useEffect } from "react";
import { useLanguage } from "../../../context/LanguageContext";
import { fetchUiTranslations } from "../../../services/uiService";
import "./Footer.css";

const DEFAULT_STRINGS = {
  description: "Learn English vocabulary smarter with meanings, translations, quizzes, and games.",
  quickLinks: "Quick Links",
  grammar: "Grammar",
  home: "Home",
  quiz: "Quiz",
  games: "Games",
  tenses: "Tenses",
  idioms: "Idioms",
  phrasalVerbs: "Phrasal Verbs",
  vocabulary: "Vocabulary",
  rights: "All Rights Reserved."
};

function Footer() {
  const { targetLang } = useLanguage();
  const [t, setT] = useState(DEFAULT_STRINGS);

  useEffect(() => {
    const getTranslations = async () => {
      if (targetLang === 'en') {
        setT(DEFAULT_STRINGS);
        return;
      }
      
      const data = await fetchUiTranslations(targetLang);
      if (data) {
        setT(data);
      } else {
        setT(DEFAULT_STRINGS);
      }
    };

    getTranslations();
  }, [targetLang]);

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <h2>VocaVerse</h2>
          <p>{t.description}</p>
        </div>

        <div className="footer-links">
          <h3>{t.quickLinks}</h3>
          <ul>
            <li>{t.home}</li>
            <li>{t.quiz}</li>
            <li>{t.grammar}</li>
            <li>{t.games}</li>
          </ul>
        </div>

        <div className="footer-links">
          <h3>{t.grammar}</h3>
          <ul>
            <li>{t.tenses}</li>
            <li>{t.idioms}</li>
            <li>{t.phrasalVerbs}</li>
            <li>{t.vocabulary}</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 VocaVerse. {t.rights}
      </div>
    </footer>
  );
}

export default Footer;