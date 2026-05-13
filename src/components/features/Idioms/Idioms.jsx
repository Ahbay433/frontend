import "./Idioms.css";

function Idioms() {

  const idioms = [
    {
      idiom: "Break the ice",
      meaning: "To start a conversation"
    },

    {
      idiom: "Piece of cake",
      meaning: "Something very easy"
    },

    {
      idiom: "Hit the sack",
      meaning: "Go to sleep"
    },

    {
      idiom: "Once in a blue moon",
      meaning: "Very rarely"
    }
  ];

  return (
    <div className="idioms-container">

      <h2>Popular Idioms</h2>

      <div className="idioms-list">

        {idioms.map((item, index) => (

          <div
            key={index}
            className="idiom-card"
          >

            <h3>{item.idiom}</h3>

            <p>{item.meaning}</p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Idioms;