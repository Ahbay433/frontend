import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaCalendarDay, FaArrowRight } from "react-icons/fa";
import { fetchDailyWord } from "../../../services/dailyWordService";
import "./DailyWord.css";

function DailyWord() {
  const [wordData, setWordData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadDailyWord = async () => {
      try {
        const data = await fetchDailyWord();
        setWordData(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadDailyWord();
  }, []);

  if (loading) return <div className="daily-word-skeleton"></div>;
  if (!wordData) return null;

  return (
    <div className="daily-word-card glass-morphic" onClick={() => navigate(`/word/${wordData.english}`)}>
      <div className="daily-word-header">
        <FaCalendarDay className="icon" />
        <span>Word of the Day</span>
      </div>
      
      <div className="daily-word-content">
        <h2 className="word">{wordData.english}</h2>
        <p className="pronunciation">{wordData.pronunciation || "/.../"}</p>
        <p className="meaning">{wordData.marathi}</p>
      </div>

      <div className="daily-word-footer">
        <span>Learn more</span>
        <FaArrowRight />
      </div>
    </div>
  );
}

export default DailyWord;
