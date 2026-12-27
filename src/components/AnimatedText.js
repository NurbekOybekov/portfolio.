import React, { useState } from "react";

function AnimatedText({ text, className = "" }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return React.createElement(
    "span",
    {
      className: `inline-flex flex-wrap cursor-pointer select-none ${className}`,
      onMouseLeave: () => setHoveredIndex(null),
    },
    text.split("").map((char, index) => {
      if (char === " ") {
        return React.createElement(
          "span",
          { key: index, className: "inline-block w-2 sm:w-3" },
          "\u00A0"
        );
      }

      const distance =
        hoveredIndex === null ? 99 : Math.abs(hoveredIndex - index);

      let transformClass = "translate-y-0 scale-100";
      let colorClass = "";

      if (distance === 0) {
        transformClass = "-translate-y-3 scale-125 -rotate-3";
        colorClass = "text-emerald-300";
      } else if (distance === 1) {
        transformClass = "-translate-y-1.5 scale-110 rotate-2";
        colorClass = "text-sky-300";
      } else if (distance === 2) {
        transformClass = "-translate-y-0.5 scale-105";
      }

      return React.createElement(
        "span",
        {
          key: index,
          onMouseEnter: () => setHoveredIndex(index),
          className: `inline-block transition-all duration-200 ease-out ${transformClass} ${colorClass}`,
        },
        char
      );
    })
  );
}

export default AnimatedText;
