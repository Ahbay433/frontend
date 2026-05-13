import axios from 'axios';

const DATAMUSE_URL = 'https://api.datamuse.com/words';

export const fetchSynonyms = async (word) => {
  try {
    const response = await axios.get(`${DATAMUSE_URL}?rel_syn=${word}`);
    return response.data.map(item => item.word);
  } catch (error) {
    console.error('Error fetching synonyms:', error);
    return [];
  }
};

export const fetchAntonyms = async (word) => {
  try {
    const response = await axios.get(`${DATAMUSE_URL}?rel_ant=${word}`);
    return response.data.map(item => item.word);
  } catch (error) {
    console.error('Error fetching antonyms:', error);
    return [];
  }
};
