import "./WordCard.css";

function WordCard({

  word,
  meaning,
  translation

}) {

  return (
    <div className="wordcard">

      <h2>{word}</h2>

      <p className="meaning">
        {meaning}
      </p>

      <span className="translation">
        {translation}
      </span>

    </div>
  );
}

export default WordCard;