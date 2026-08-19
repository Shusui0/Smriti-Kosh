import React, { createContext, useContext, useState } from 'react';

const AccessibilityContext = createContext({
  theme: 'dark',
  setTheme: () => {},
  fontSize: 'normal',
  setFontSize: () => {},
  readAloud: () => {}
});

export const AccessibilityProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');
  const [fontSize, setFontSize] = useState('normal');

  const readAloud = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <AccessibilityContext.Provider value={{ theme, setTheme, fontSize, setFontSize, readAloud }}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => useContext(AccessibilityContext);
export default AccessibilityContext;
