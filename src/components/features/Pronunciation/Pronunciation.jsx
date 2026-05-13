import {
  FaVolumeUp
} from "react-icons/fa";

import "./Pronunciation.css";

function Pronunciation({ text, word }) {

  const speakWord = () => {

    if (!word) return;

    const speech =
      new SpeechSynthesisUtterance(word);

    speech.lang = "en-US";

    window.speechSynthesis.speak(speech);

  };

  return (
    <div className="pronunciation-container">

      <div className="pronunciation-header">

        <h2>Pronunciation</h2>

        <button onClick={speakWord}>
          <FaVolumeUp />
        </button>

      </div>

      <p>
        {text || "No pronunciation available"}
      </p>

    </div>
  );
}

export default Pronunciation;