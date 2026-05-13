import { useState, useEffect } from "react";
import { translateText } from "../services/translationService";
import { fetchSynonyms, fetchAntonyms } from "../services/thesaurusService";

function useThesaurus(word, targetLang, type = "synonyms") {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const getData = async () => {
      if (!word) return;
      
      try {
        setLoading(true);
        setError(null);

        // 1. Fetch raw words from Datamuse
        const rawWords = type === "synonyms" 
          ? await fetchSynonyms(word) 
          : await fetchAntonyms(word);
        
        const topWords = rawWords.slice(0, 5);

        if (topWords.length === 0) {
          if (isMounted) setData([]);
          return;
        }

        // 2. Handle English (no translation needed)
        if (targetLang === 'en') {
          if (isMounted) setData(topWords);
          return;
        }

        // 3. Translate individually for accuracy
        const translations = await Promise.all(
          topWords.map(async (w) => {
            try {
              return await translateText(w, targetLang);
            } catch {
              return w;
            }
          })
        );
        
        if (isMounted) {
          const uniqueTranslations = [...new Set(translations.filter(t => t && t.trim()))];
          setData(uniqueTranslations);
        }
      } catch (err) {
        if (isMounted) setError("Failed to load thesaurus data");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    getData();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [word, targetLang, type]);

  return { data, loading, error };
}

export default useThesaurus;
