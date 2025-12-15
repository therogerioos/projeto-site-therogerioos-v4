"use client";

import { useEffect, useState } from "react";

export function useRandomPhrase(phrases: string[], interval = 2000) {
  const [phrase, setPhrase] = useState("");

  useEffect(() => {
    // evita chamada síncrona de setState
    const timeout = setTimeout(() => {
      setPhrase(phrases[Math.floor(Math.random() * phrases.length)]);
    }, 0);

    const id = setInterval(() => {
      const random = phrases[Math.floor(Math.random() * phrases.length)];
      setPhrase(random);
    }, interval);

    return () => {
      clearTimeout(timeout);
      clearInterval(id);
    };
  }, [phrases, interval]);

  return phrase;
}
