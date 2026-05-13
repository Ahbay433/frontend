import useThesaurus from "../../../hooks/useThesaurus";
import "./Antonyms.css";

function Antonyms({ word, targetLang = 'en', langName = 'English' }) {
  const { data: translatedWords, loading } = useThesaurus(word, targetLang, "antonyms");

  return (
    <div className="antonyms-container premium-card">
      <h2>{langName} Antonyms</h2>
      <div className="antonyms-list">
        {loading ? (
          <p className="loading-text">Loading...</p>
        ) : translatedWords.length > 0 ? (
          translatedWords.map((item, index) => (
            <span key={index} className="thesaurus-item">{item}</span>
          ))
        ) : (
          <p className="no-data">No antonyms available</p>
        )}
      </div>
    </div>
  );
}

export default Antonyms;