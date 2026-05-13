import "./SearchSuggestions.css";

function SearchSuggestions({ suggestions, onSelect }) {

  return (
    <div className="suggestions-container">

      {suggestions.length > 0 ? (

        suggestions.map((word, index) => (

          <div
            key={index}
            className="suggestion-item"
            onClick={() => onSelect(word)}
          >

            {word}

          </div>

        ))

      ) : (

        <p className="no-suggestions">
          No suggestions found
        </p>

      )}

    </div>
  );
}

export default SearchSuggestions;