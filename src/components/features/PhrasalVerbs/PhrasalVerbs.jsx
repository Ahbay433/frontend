import "./PhrasalVerbs.css";

function PhrasalVerbs() {

  const phrasalVerbs = [
    {
      verb: "Give up",
      meaning: "To stop trying"
    },

    {
      verb: "Look after",
      meaning: "To take care of"
    },

    {
      verb: "Carry on",
      meaning: "To continue"
    },

    {
      verb: "Turn on",
      meaning: "To start a machine"
    }
  ];

  return (
    <div className="phrasal-container">

      <h2>Phrasal Verbs</h2>

      <div className="phrasal-list">

        {phrasalVerbs.map((item, index) => (

          <div
            key={index}
            className="phrasal-card"
          >

            <h3>{item.verb}</h3>

            <p>{item.meaning}</p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default PhrasalVerbs;