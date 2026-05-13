import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000/api";

export const fetchDailyWord = async () => {
  try {
    const response = await axios.get(`${BACKEND_URL}/daily-word`);
    return response.data;
  } catch (error) {
    console.error("Error fetching daily word:", error);
    throw error;
  }
};

export const fetchGrammarRules = async () => {
  try {
    const response = await axios.get(`${BACKEND_URL}/grammar`);
    return response.data;
  } catch (error) {
    console.error("Error fetching grammar rules:", error);
    throw error;
  }
};

export const fetchIdioms = async () => {
  try {
    const response = await axios.get(`${BACKEND_URL}/idioms`);
    return response.data;
  } catch (error) {
    console.error("Error fetching idioms:", error);
    throw error;
  }
};
