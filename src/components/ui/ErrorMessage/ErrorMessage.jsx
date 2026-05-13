import "./ErrorMessage.css";

function ErrorMessage({ message }) {

  return (
    <div className="error-message">

      <h3>Error</h3>

      <p>{message}</p>

    </div>
  );
}

export default ErrorMessage;