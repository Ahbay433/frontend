import axios from 'axios';

const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000/api';

export const fetchGameWords = async () => {
  try {
    const response = await axios.get(`${API_URL}/games/words`);
    return response.data;
  } catch (error) {
    console.error('Error fetching game words:', error);
    return null;
  }
};
