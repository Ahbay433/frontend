import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000/api";

export const fetchSynonyms = async (word) => {
  try {
    const response = await axios.get(`${BACKEND_URL}/synonyms/${word}`);
    
    // The backend returns { word, synonyms: [] }
    // We map it to the format expected by the frontend if necessary
    return response.data.synonyms.map(syn => ({ word: syn }));

  } catch (error) {
    console.error("Synonym API Error:", error);
    throw error;
  }
};

export const fetchAntonyms = async (word) => {
  try {
    const response = await axios.get(`${BACKEND_URL}/antonyms/${word}`);
    
    // The backend returns { word, antonyms: [] }
    return response.data.antonyms.map(ant => ({ word: ant }));

  } catch (error) {
    console.error("Antonym API Error:", error);
    throw error;
  }
};