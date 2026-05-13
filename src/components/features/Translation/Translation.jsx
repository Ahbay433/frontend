import "./Translation.css";

function Translation({ text, langName = "Language" }) {
  return (
    <div className="translation-container">
      <h2>{langName} Translation</h2>
      <p className="translation-text">
        {text || "No translation available"}
      </p>
    </div>
  );
}

export default Translation;