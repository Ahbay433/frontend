import { createContext, useContext, useState, useEffect } from "react";

const BookmarkContext = createContext();

export const BookmarkProvider = ({ children }) => {
  const [bookmarks, setBookmarks] = useState([]);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("vocaverse_bookmarks");
    if (saved) {
      setBookmarks(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage when bookmarks change
  useEffect(() => {
    localStorage.setItem("vocaverse_bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  const addBookmark = (wordData) => {
    if (!bookmarks.find((b) => b.word === wordData.word)) {
      setBookmarks([...bookmarks, wordData]);
    }
  };

  const removeBookmark = (word) => {
    setBookmarks(bookmarks.filter((b) => b.word !== word));
  };

  const isBookmarked = (word) => {
    return !!bookmarks.find((b) => b.word === word);
  };

  return (
    <BookmarkContext.Provider value={{ bookmarks, addBookmark, removeBookmark, isBookmarked }}>
      {children}
    </BookmarkContext.Provider>
  );
};

export const useBookmarks = () => {
  const context = useContext(BookmarkContext);
  if (!context) {
    throw new Error("useBookmarks must be used within a BookmarkProvider");
  }
  return context;
};
