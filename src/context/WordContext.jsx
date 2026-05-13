import {
  createContext,
  useState
} from "react";

export const WordContext =
  createContext();

function WordProvider({ children }) {

  const [wordData, setWordData] =
    useState(null);

  return (
    <WordContext.Provider
      value={{
        wordData,
        setWordData
      }}
    >

      {children}

    </WordContext.Provider>
  );
}

export default WordProvider;