import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./SearchBar.css";

function SearchBar() {

  const [word, setWord] = useState("");

  const navigate = useNavigate();

  const handleSearch = () => {

    if (!word.trim()) return;

    navigate(`/word/${word}`);
  };

  return (
    <div className="search-bar">

      <input
        type="text"
        placeholder="Search English word..."
        value={word}
        onChange={(e) => setWord(e.target.value)}
      />

      <button onClick={handleSearch}>
        Search
      </button>

    </div>
  );
}

export default SearchBar;