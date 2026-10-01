"use client";

import React from "react";
import { motion } from "framer-motion";

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number; // base delay in seconds
  stagger?: number; // delay between characters in seconds
  duration?: number;
  tag?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  textAlign?: "left" | "center" | "right";
}

export function SplitText({
  text,
  className = "",
  delay = 0.1,
  stagger = 0.035,
  duration = 0.6,
  tag = "h1",
  textAlign = "center",
}: SplitTextProps) {
  const words = text.split(" ");
  let charCounter = 0;

  const Tag = motion[tag] as any;

  return (
    <Tag
      className={`${className} flex flex-wrap ${
        textAlign === "center"
          ? "justify-center"
          : textAlign === "right"
          ? "justify-end"
          : "justify-start"
      } gap-x-[0.28em] gap-y-[0.1em]`}
      style={{ textAlign }}
    >
      {words.map((word, wordIndex) => {
        const chars = Array.from(word);
        return (
          <span
            key={`word-${wordIndex}`}
            className="split-parent overflow-hidden inline-block whitespace-nowrap"
            style={{ willChange: "transform, opacity" }}
          >
            {chars.map((char, charIdx) => {
              const currentDelay = delay + charCounter * stagger;
              charCounter += 1;

              return (
                <motion.span
                  key={`char-${wordIndex}-${charIdx}`}
                  className="split-char inline-block"
                  initial={{
                    y: "115%",
                    opacity: 0,
                    filter: "blur(8px)",
                  }}
                  animate={{
                    y: "0%",
                    opacity: 1,
                    filter: "blur(0px)",
                  }}
                  transition={{
                    duration,
                    delay: currentDelay,
                    ease: [0.215, 0.61, 0.355, 1],
                  }}
                  style={{ willChange: "transform, opacity" }}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
