import axios from 'axios';

const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000/api';

export const fetchUiTranslations = async (lang) => {
  try {
    const response = await axios.get(`${API_URL}/ui/translations?lang=${lang}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching UI translations:', error);
    return null;
  }
};
