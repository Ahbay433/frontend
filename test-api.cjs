const axios = require('axios');

async function testApi() {
  try {
    const word = 'happy';
    console.log('Fetching dictionary for:', word);
    const dictRes = await axios.get(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    console.log('Dict data length:', dictRes.data.length);
    console.log('Phonetic:', dictRes.data[0]?.phonetic);
    console.log('Definition:', dictRes.data[0]?.meanings?.[0]?.definitions?.[0]?.definition);
    
    console.log('Fetching translation for:', word);
    const transRes = await axios.get('https://translate.googleapis.com/translate_a/single', {
      params: { client: 'gtx', sl: 'auto', tl: 'mr', dt: 't', q: word }
    });
    console.log('Translation:', transRes.data[0][0][0]);
  } catch (error) {
    console.error('API Error:', error.message);
  }
}

testApi();
