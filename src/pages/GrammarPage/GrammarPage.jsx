import Navbar from "../../components/layouts/Navbar/Navbar";
import Footer from "../../components/layouts/Footer/Footer";

import Grammar from "../../components/features/Grammar/Grammar";
import Idioms from "../../components/features/Idioms/Idioms";
import PhrasalVerbs from "../../components/features/PhrasalVerbs/PhrasalVerbs";
import OneWordSubstitution from "../../components/features/OneWordSubstitution/OneWordSubstitution";

import "./GrammarPage.css";

function GrammarPage() {
  return (
    <>
      <Navbar />

      <div className="grammar-page">

        <h1>English Grammar</h1>

        <p>
          Learn grammar concepts,
          idioms, phrasal verbs,
          and vocabulary skills.
        </p>

        <Grammar />

        <Idioms />

        <PhrasalVerbs />

        <OneWordSubstitution />

      </div>

      <Footer />
    </>
  );
}

export default GrammarPage;