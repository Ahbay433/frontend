import Navbar from "../../components/layouts/Navbar/Navbar";
import Footer from "../../components/layouts/Footer/Footer";
import SearchBar from "../../components/ui/SearchBar/SearchBar";
import DailyWord from "../../components/features/DailyWord/DailyWord";
import { useBookmarks } from "../../context/BookmarkContext";
import { Link } from "react-router-dom";

import {
  FaBookOpen,
  FaGlobeAsia,
  FaBrain
} from "react-icons/fa";

import "./Home.css";
import "../../styles/bookmarks.css";

function Home() {
  const { bookmarks } = useBookmarks();

  return (
    <>
      <Navbar />

      <div className="home">

        <section className="hero-section">

        

          <h1>
            Master English Vocabulary
            Faster & Smarter
          </h1>

          <p>
            Explore meanings, Marathi translations,
            pronunciation, synonyms,
            antonyms, quizzes,
            and interactive language tools
            in one futuristic platform.
          </p>

          <SearchBar />

          <DailyWord />

          <div className="hero-stats">

            <div className="stat-card">

              <div className="stat-icon">
                <FaBookOpen />
              </div>

              <div>

                <h3>50K+</h3>

                <p>
                  English Words
                </p>

              </div>

            </div>

            <div className="stat-card">

              <div className="stat-icon">
                <FaGlobeAsia />
              </div>

              <div>

                <h3>10+</h3>

                <p>
                  Languages
                </p>

              </div>

            </div>

            <div className="stat-card">

              <div className="stat-icon">
                <FaBrain />
              </div>

              <div>

                <h3>24/7</h3>

                <p>
                  AI Learning
                </p>

              </div>

            </div>

          </div>

        </section>

        {bookmarks.length > 0 && (
          <section className="saved-words-section">
            <div className="section-header">
              <h2>My Vocabulary</h2>
              <p>Words you've saved for later review</p>
            </div>
            <div className="bookmarks-grid">
              {bookmarks.map((b) => (
                <Link to={`/word/${b.word}`} key={b.word} className="bookmark-card glass-morphic">
                  <h3>{b.word}</h3>
                  <p>{b.translation}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

      </div>

      <Footer />
    </>
  );
}

export default Home;