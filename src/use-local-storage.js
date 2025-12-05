import { useState, useEffect } from "react";
export default function useLocalStorage(keyName, initialValue) {
  const [value, setValue] = useState(() => {
    const item = localStorage.getItem(keyName);
    console.log("item", item);
    return item ? JSON.parse(item) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(keyName, JSON.stringify(value));
  }, [value, keyName]);

  return [value, setValue];
}
