import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000/api";

export const translateText = async (text, to, from = "en") => {
  try {
    const response = await axios.post(`${BACKEND_URL}/translate`, {
      text,
      from,
      to
    });

    // The backend returns { english, marathi, translation, source }
    return response.data.translation || response.data.marathi;

  } catch (error) {
    console.error("Translation API Error:", error);
    throw error;
  }
};