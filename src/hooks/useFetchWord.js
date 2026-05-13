import { useEffect, useState } from "react";

import {
  fetchWordData
} from "../services/dictionaryService";

function useFetchWord(word) {

  const [data, setData] = useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(null);

  useEffect(() => {

    const getWordData = async () => {

      try {

        setLoading(true);

        const result =
          await fetchWordData(word);

        setData(result);

      } catch (err) {

        setError(
          "Failed to fetch word data"
        );

      } finally {

        setLoading(false);

      }

    };

    if (word) {
      getWordData();
    }

  }, [word]);

  return {
    data,
    loading,
    error
  };
}

export default useFetchWord;