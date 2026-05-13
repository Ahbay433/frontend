import "./ExampleSentence.css";

function ExampleSentence() {

  const examples = [
    "She felt happy after hearing the good news.",

    "He happily helped his friend.",

    "The children were happy to play outside."
  ];

  return (
    <div className="example-container">

      <h2>Example Sentences</h2>

      <div className="example-list">

        {examples.map((sentence, index) => (

          <div
            key={index}
            className="example-card"
          >

            <p>{sentence}</p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default ExampleSentence;