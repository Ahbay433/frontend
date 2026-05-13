import useThesaurus from "../../../hooks/useThesaurus";
import "./Synonyms.css";

function Synonyms({ word, targetLang = 'en', langName = 'English' }) {
  const { data: translatedWords, loading } = useThesaurus(word, targetLang, "synonyms");

  return (
    <div className="synonyms-container premium-card">
      <h2>{langName} Synonyms</h2>
      <div className="synonyms-list">
        {loading ? (
          <p className="loading-text">Loading...</p>
        ) : translatedWords.length > 0 ? (
          translatedWords.map((item, index) => (
            <span key={index} className="thesaurus-item">{item}</span>
          ))
        ) : (
          <p className="no-data">No synonyms available</p>
        )}
      </div>
    </div>
  );
}

export default Synonyms;