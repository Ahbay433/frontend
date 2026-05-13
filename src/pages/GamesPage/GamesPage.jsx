import Navbar from "../../components/layouts/Navbar/Navbar";
import Footer from "../../components/layouts/Footer/Footer";

import WordGames from "../../components/features/WordGames/WordGames";

import "./GamesPage.css";

function GamesPage() {
  return (
    <>
      <Navbar />

      <div className="games-page">

        <h1>Vocabulary Games</h1>

        <p>
          Improve your English vocabulary
          with fun interactive games.
        </p>

        <WordGames />

      </div>

      <Footer />
    </>
  );
}

export default GamesPage;