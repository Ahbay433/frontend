import "./OneWordSubstitution.css";

function OneWordSubstitution() {

  const words = [
    {
      phrase: "A person who loves books",
      word: "Bibliophile"
    },

    {
      phrase: "A person who cannot hear",
      word: "Deaf"
    },

    {
      phrase: "A person who writes poems",
      word: "Poet"
    },

    {
      phrase: "A place where books are kept",
      word: "Library"
    }
  ];

  return (
    <div className="ows-container">

      <h2>One Word Substitution</h2>

      <div className="ows-list">

        {words.map((item, index) => (

          <div
            key={index}
            className="ows-card"
          >

            <h3>{item.phrase}</h3>

            <p>{item.word}</p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default OneWordSubstitution;