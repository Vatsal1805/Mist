import { useState, useEffect } from 'react';

export function useTypewriter(text, typingSpeed = 38, deleteSpeed = 18, pauseTime = 2500) {
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let timeout;

    if (isPaused) {
      timeout = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, pauseTime);
      return () => clearTimeout(timeout);
    }

    if (isDeleting) {
      if (displayedText === '') {
        setIsDeleting(false);
        return;
      }
      timeout = setTimeout(() => {
        setDisplayedText(prev => prev.slice(0, -1));
      }, deleteSpeed);
    } else {
      if (displayedText === text) {
        setIsPaused(true);
        return;
      }
      timeout = setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length + 1));
      }, typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, isPaused, text, typingSpeed, deleteSpeed, pauseTime]);

  return { displayedText, isDeleting, isPaused };
}
