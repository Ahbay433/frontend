import Navbar from "../../components/layouts/Navbar/Navbar";
import Footer from "../../components/layouts/Footer/Footer";
import WordOfTheDay from "../../components/features/WordOfTheDay/WordOfTheDay";

import "./DailyWordPage.css";

function DailyWordPage() {
  return (
    <>
      <Navbar />

      <div className="dailyword-page">

        <h1>Daily Word</h1>

        <p>
          Learn one new English word every day.
        </p>

        <WordOfTheDay />

      </div>

      <Footer />
    </>
  );
}

export default DailyWordPage;