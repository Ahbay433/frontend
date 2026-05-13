import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "https://api.dictionaryapi.dev/api/v2/entries/en";

export const fetchWordData = async (word) => {
  try {
    const response = await axios.get(`${BASE_URL}/${word}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};