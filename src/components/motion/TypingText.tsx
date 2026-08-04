"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

type TypingTextProps = {
  words: string[];
  className?: string;
  typeSpeed?: number;
  deleteSpeed?: number;
  holdMs?: number;
};

export default function TypingText({
  words,
  className,
  typeSpeed = 70,
  deleteSpeed = 40,
  holdMs = 1600,
}: TypingTextProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;

    const word = words[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), holdMs);
    } else if (deleting && text === "") {
      timeout = setTimeout(() => {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      }, 300);
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            deleting
              ? word.slice(0, prev.length - 1)
              : word.slice(0, prev.length + 1),
          );
        },
        deleting ? deleteSpeed : typeSpeed,
      );
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, reduceMotion, typeSpeed, deleteSpeed, holdMs]);

  return (
    <span className={className}>
      <span aria-hidden="true">{reduceMotion ? words[0] : text}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[0.9em] w-[0.55em] animate-pulse bg-coral-500 align-[-0.05em] motion-reduce:animate-none"
      />
      <span className="sr-only">{words.join(", ")}</span>
    </span>
  );
}
