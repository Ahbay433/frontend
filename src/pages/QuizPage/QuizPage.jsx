import Navbar from "../../components/layouts/Navbar/Navbar";
import Footer from "../../components/layouts/Footer/Footer";
import Quiz from "../../components/features/Quiz/Quiz";
import "./QuizPage.css";

function QuizPage() {
  return (
    <>
      <Navbar />
      <div className="quiz-page">
        <Quiz />
      </div>
      <Footer />
    </>
  );
}

export default QuizPage;