import React, { createContext, useContext, useState, useEffect } from 'react';
import { wordsList } from '../data/mock';

const AppContext = createContext();

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [learnedWords, setLearnedWords] = useState([]);
  const [starredWords, setStarredWords] = useState([]);
  const [currentTheme, setCurrentTheme] = useState('modern');
  const [language, setLanguage] = useState('tr');
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  // Load from localStorage
  useEffect(() => {
    const savedLearned = localStorage.getItem('learnedWords');
    const savedStarred = localStorage.getItem('starredWords');
    const savedTheme = localStorage.getItem('theme');
    const savedLanguage = localStorage.getItem('language');
    const savedIndex = localStorage.getItem('currentCardIndex');

    if (savedLearned) setLearnedWords(JSON.parse(savedLearned));
    if (savedStarred) setStarredWords(JSON.parse(savedStarred));
    if (savedTheme) setCurrentTheme(savedTheme);
    if (savedLanguage) setLanguage(savedLanguage);
    if (savedIndex) setCurrentCardIndex(parseInt(savedIndex));
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('learnedWords', JSON.stringify(learnedWords));
  }, [learnedWords]);

  useEffect(() => {
    localStorage.setItem('starredWords', JSON.stringify(starredWords));
  }, [starredWords]);

  useEffect(() => {
    localStorage.setItem('theme', currentTheme);
  }, [currentTheme]);

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('currentCardIndex', currentCardIndex.toString());
  }, [currentCardIndex]);

  const markWordAsLearned = (wordId) => {
    if (!learnedWords.includes(wordId)) {
      setLearnedWords([...learnedWords, wordId]);
    }
  };

  const toggleStarWord = (wordId) => {
    if (starredWords.includes(wordId)) {
      setStarredWords(starredWords.filter(id => id !== wordId));
    } else {
      setStarredWords([...starredWords, wordId]);
    }
  };

  const getNextWords = (count = 5) => {
    const nextWords = [];
    let index = currentCardIndex;
    
    while (nextWords.length < count && index < wordsList.length) {
      const word = wordsList[index];
      if (!learnedWords.includes(word.id)) {
        nextWords.push(word);
      }
      index++;
    }
    
    return nextWords;
  };

  const moveToNextSet = () => {
    let index = currentCardIndex;
    let foundCount = 0;
    
    while (foundCount < 5 && index < wordsList.length) {
      const word = wordsList[index];
      if (!learnedWords.includes(word.id)) {
        foundCount++;
      }
      index++;
    }
    
    setCurrentCardIndex(index);
  };

  const value = {
    learnedWords,
    starredWords,
    currentTheme,
    language,
    currentCardIndex,
    setCurrentTheme,
    setLanguage,
    markWordAsLearned,
    toggleStarWord,
    getNextWords,
    moveToNextSet,
    allWords: wordsList
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
