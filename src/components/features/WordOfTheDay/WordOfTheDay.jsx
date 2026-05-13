import { useState, useEffect } from "react";
import { fetchDailyWord } from "../../../services/wordService";
import "./WordOfTheDay.css";

function WordOfTheDay() {
  const [wordData, setWordData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getWord = async () => {
      try {
        const data = await fetchDailyWord();
        setWordData(data);
      } catch (error) {
        console.error("Failed to fetch daily word:", error);
      } finally {
        setLoading(false);
      }
    };
    getWord();
  }, []);

  if (loading) return <div className="wotd-container">Loading...</div>;
  if (!wordData) return null;

  return (
    <div className="wotd-container">
      <h2>Word Of The Day</h2>
      <div className="wotd-card">
        <h3>{wordData.english}</h3>
        {wordData.pronunciation && <p className="pronunciation">/{wordData.pronunciation}/</p>}
        {wordData.meaning && <p>{wordData.meaning}</p>}
        <span className="marathi-word">{wordData.marathi}</span>
      </div>
    </div>
  );
}

export default WordOfTheDay;