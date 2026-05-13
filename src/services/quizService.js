import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000/api";

/**
 * Fetch quiz questions from our backend.
 */
export const fetchQuizQuestions = async () => {
  try {
    const response = await axios.get(`${BACKEND_URL}/quiz`);
    
    // The backend already returns normalized questions:
    // { id, question, options, correctAnswer, englishWord }
    return response.data.map(q => ({
      ...q,
      answer: q.correctAnswer // Map for compatibility if needed
    }));

  } catch (error) {
    console.error("Quiz API Error:", error);
    throw new Error("Could not load questions. Try again.");
  }
};

// Keeping categories and difficulties for UI compatibility, 
// though the backend currently generates language-based quizzes.
export const CATEGORIES = [
  { label: "Language Quiz", value: "language" },
];

export const DIFFICULTIES = [
  { label: "General", value: "any" },
];