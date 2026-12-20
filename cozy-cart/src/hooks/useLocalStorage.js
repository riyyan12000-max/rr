import { useState, useEffect } from "react";

// CUSTOM HOOK
// Works like useState, but also saves the value in LocalStorage,
// so the data is still there after a page refresh.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // storage can be blocked, the app still works without it
    }
  }, [key, value]);

  return [value, setValue];
}
