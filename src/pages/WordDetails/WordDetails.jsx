import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import useFetchWord from "../../hooks/useFetchWord";
import { translateText } from "../../services/translationService";

import Navbar from "../../components/layouts/Navbar/Navbar";
import Footer from "../../components/layouts/Footer/Footer";
import Meaning from "../../components/features/Meaning/Meaning";
import Translation from "../../components/features/Translation/Translation";
import Synonyms from "../../components/features/Synonyms/Synonyms";
import Antonyms from "../../components/features/Antonyms/Antonyms";
import Pronunciation from "../../components/features/Pronunciation/Pronunciation";
import SearchBar from "../../components/ui/SearchBar/SearchBar";
import Loader from "../../components/ui/Loader/Loader";
import ErrorMessage from "../../components/ui/ErrorMessage/ErrorMessage";

import { useLanguage } from "../../context/LanguageContext";
import { useBookmarks } from "../../context/BookmarkContext";
import { FaBookmark, FaRegBookmark } from "react-icons/fa";
import "./WordDetails.css";

function WordDetails() {
  const { word } = useParams();
  const { data: wordData, loading, error } = useFetchWord(word);
  const { targetLang, setTargetLang, languages, currentLangName } = useLanguage();
  const [translation, setTranslation] = useState("");
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarks();
  const bookmarked = isBookmarked(word);

  const toggleBookmark = () => {
    if (bookmarked) {
      removeBookmark(word);
    } else {
      addBookmark({
        word,
        translation: translation,
      });
    }
  };

  useEffect(() => {
    const fetchTranslation = async () => {
      try {
        if (word) {
          if (targetLang === 'en') {
            setTranslation(word);
            return;
          }
          const translated = await translateText(word, targetLang);
          setTranslation(translated);
        }
      } catch (err) {
        // Handle error internally or suppress if translation fails
        setTranslation(word);
      }
    };
    fetchTranslation();
  }, [word, targetLang]);

  if (loading) return <><Navbar /><Loader /><Footer /></>;
  if (error) return <><Navbar /><ErrorMessage message={error} /><Footer /></>;

  return (
    <>
      <Navbar />

      <div className="worddetails-page">

        <div className="word-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div className="title-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <h1>{word}</h1>
            <button 
              className={`bookmark-btn ${bookmarked ? 'active' : ''}`} 
              onClick={toggleBookmark}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '1.8rem',
                cursor: 'pointer',
                color: bookmarked ? 'var(--color-accent)' : 'var(--color-muted)',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              {bookmarked ? <FaBookmark /> : <FaRegBookmark />}
            </button>
          </div>
          <select 
            className="language-select" 
            style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-muted)', cursor: 'pointer', fontFamily: 'var(--font-sans)' }}
            value={targetLang} 
            onChange={(e) => setTargetLang(e.target.value)}
          >
            {languages.map(lang => (
              <option key={lang.code} value={lang.code}>{lang.name}</option>
            ))}
          </select>
        </div>

        <div className="word-search-wrapper" style={{ marginBottom: '30px' }}>
          <SearchBar />
        </div>

        <Pronunciation
          word={word}
          text={
            wordData?.[0]?.phonetic ||
            wordData?.[0]?.phonetics?.find(p => p.text)?.text
          }
        />

        <Meaning
          targetLang={targetLang}
          langName={currentLangName}
          text={
            wordData?.flatMap(entry => 
              entry.meanings?.flatMap(m => 
                m.definitions?.map(d => d.definition)
              )
            ).find(Boolean)
          }
        />

        {targetLang !== 'en' && (
          <Translation
            langName={currentLangName}
            text={translation}
          />
        )}

        <Synonyms
          word={word}
          targetLang={targetLang}
          langName={currentLangName}
        />

        <Antonyms
          word={word}
          targetLang={targetLang}
          langName={currentLangName}
        />

      </div>

      <Footer />
    </>
  );
}

export default WordDetails;