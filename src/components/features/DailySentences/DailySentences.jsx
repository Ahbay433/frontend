import "./DailySentences.css";

function DailySentences() {

  const sentences = [
    {
      english: "How are you?",
      marathi: "तू कसा आहेस?"
    },

    {
      english: "I am learning English.",
      marathi: "मी इंग्रजी शिकत आहे."
    },

    {
      english: "Practice makes perfect.",
      marathi: "सराव परिपूर्ण बनवतो."
    }
  ];

  return (
    <div className="daily-container">

      <h2>Daily English Sentences</h2>

      <div className="sentence-list">

        {sentences.map((item, index) => (

          <div
            key={index}
            className="sentence-card"
          >

            <h3>{item.english}</h3>

            <p>{item.marathi}</p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default DailySentences;