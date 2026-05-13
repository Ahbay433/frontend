import { grammarTopics } from "../../../constants/grammarData";
import "./Grammar.css";

function Grammar() {
  return (
    <div className="grammar-container">
      <h2>Grammar Topics</h2>
      <div className="grammar-grid">
        {grammarTopics.length > 0 ? (
          grammarTopics.map((rule, index) => (
            <div key={index} className="grammar-card">
              <h3>{rule.topic}</h3>
              {rule.rule && <p>{rule.rule}</p>}
              {rule.example && <span className="example">Ex: {rule.example}</span>}
            </div>
          ))
        ) : (
          <p>No grammar rules available.</p>
        )}
      </div>
    </div>
  );
}

export default Grammar;