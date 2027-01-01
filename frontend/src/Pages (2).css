import { useEffect, useState } from "react";

export default function useTypewriter(words) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [step, setStep] = useState({ word: 0, length: 0, deleting: false });

  useEffect(() => {
    if (still) return;
    const { word, length, deleting } = step;
    const full = length === words[word].length;
    const delay = !deleting && full ? 1400 : deleting ? 45 : 95;
    const timer = setTimeout(() => {
      if (!deleting && full) setStep({ word, length, deleting: true });
      else if (deleting && length === 0) setStep({ word: (word + 1) % words.length, length: 0, deleting: false });
      else setStep({ word, length: length + (deleting ? -1 : 1), deleting });
    }, delay);
    return () => clearTimeout(timer);
  }, [step, words, still]);

  return still ? words[0] : words[step.word].slice(0, step.length);
}
