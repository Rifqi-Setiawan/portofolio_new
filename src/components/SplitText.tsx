"use client";

import React, { useMemo } from "react";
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

function SplitTextComponent({
  text,
  className = "",
  delay = 0.1,
  stagger = 0.03,
  duration = 0.5,
  tag = "h1",
  textAlign = "center",
}: SplitTextProps) {
  const words = useMemo(() => text.split(" "), [text]);

  const Tag = motion[tag] as any;

  let globalCharIdx = 0;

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
            key={`w-${wordIndex}`}
            className="overflow-hidden inline-block whitespace-nowrap"
          >
            {chars.map((char, charIdx) => {
              const currentDelay = delay + globalCharIdx * stagger;
              globalCharIdx += 1;

              return (
                <motion.span
                  key={`c-${wordIndex}-${charIdx}`}
                  className="inline-block will-change-transform"
                  initial={{
                    y: "100%",
                    opacity: 0,
                  }}
                  animate={{
                    y: "0%",
                    opacity: 1,
                  }}
                  transition={{
                    duration,
                    delay: currentDelay,
                    ease: [0.215, 0.61, 0.355, 1],
                  }}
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

export const SplitText = React.memo(SplitTextComponent);
