import React from "react";
import AnimatedText from "./AnimatedText";

function Hero() {
  return React.createElement(
    "section",
    {
      id: "hero",
      className:
        "relative min-h-screen flex items-center pt-24 pb-16 px-5 sm:px-8 overflow-hidden",
    },
    React.createElement("div", {
      className:
        "pointer-events-none absolute -top-28 -left-24 w-96 h-96 rounded-full bg-emerald-500/15 blur-3xl",
    }),
    React.createElement("div", {
      className:
        "pointer-events-none absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-sky-500/15 blur-3xl",
    }),
    React.createElement(
      "div",
      {
        className:
          "pointer-events-none absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:28px_28px] opacity-30",
      }
    ),
    React.createElement(
      "div",
      { className: "relative z-10 max-w-6xl mx-auto w-full" },
      React.createElement(
        "div",
        {
          className:
            "inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0d1424]/90 border border-emerald-500/25 text-xs sm:text-sm text-emerald-300 mb-7 shadow-sm",
        },
        React.createElement("span", {
          className: "w-2 h-2 rounded-full bg-emerald-400 animate-ping",
        }),
        React.createElement(
          "span",
          { className: "font-mono tracking-wide" },
          "REACT + TAILWIND CSS + JS"
        )
      ),
      React.createElement(
        "h1",
        {
          className:
            "text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] text-slate-100 mb-6",
        },
        React.createElement(AnimatedText, {
          text: "Zamonaviy veb",
          className: "text-slate-100 mr-3",
        }),
        React.createElement(AnimatedText, {
          text: "interfeyslar",
          className:
            "text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400",
        })
      ),
      React.createElement(
        "p",
        {
          className:
            "max-w-2xl text-base sm:text-lg text-slate-400 leading-relaxed mb-10",
        },
        "Tezkor, qulay va ko‘zga yoqimli veb-saytlar yarataman. Har bir detal, animatsiya va foydalanuvchi tajribasi shablon emas, balki alohida yondashuv bilan ishlab chiqiladi."
      ),
      React.createElement(
        "div",
        { className: "flex flex-wrap items-center gap-4" },
        React.createElement(
          "a",
          {
            href: "#projects",
            className:
              "group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm sm:text-base font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-sky-400 hover:from-emerald-300 hover:to-sky-300 shadow-lg shadow-emerald-500/20 transition-all duration-200 active:scale-95",
          },
          "Loyihalarni ko‘rish",
          React.createElement(
            "span",
            {
              className:
                "font-mono transition-transform duration-200 group-hover:translate-x-1",
            },
            "->"
          )
        ),
        React.createElement(
          "a",
          {
            href: "#contact",
            className:
              "inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm sm:text-base font-medium text-slate-200 bg-[#0d1424]/90 hover:bg-[#131d33] border border-slate-800 hover:border-emerald-500/40 transition-all duration-200",
          },
          "Bog‘lanish"
        )
      ),
      React.createElement(
        "div",
        {
          className:
            "mt-14 pt-8 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-xl",
        },
        React.createElement(
          "div",
          null,
          React.createElement(
            "div",
            { className: "text-2xl sm:text-3xl font-bold text-emerald-400" },
            "100%"
          ),
          React.createElement(
            "div",
            { className: "text-xs sm:text-sm text-slate-400 mt-1" },
            "Responsiv dizayn"
          )
        ),
        React.createElement(
          "div",
          null,
          React.createElement(
            "div",
            { className: "text-2xl sm:text-3xl font-bold text-sky-400" },
            "60fps"
          ),
          React.createElement(
            "div",
            { className: "text-xs sm:text-sm text-slate-400 mt-1" },
            "Silliq animatsiya"
          )
        ),
        React.createElement(
          "div",
          { className: "col-span-2 sm:col-span-1" },
          React.createElement(
            "div",
            { className: "text-2xl sm:text-3xl font-bold text-teal-300" },
            "Clean JS"
          ),
          React.createElement(
            "div",
            { className: "text-xs sm:text-sm text-slate-400 mt-1" },
            "Tartibli arxitektura"
          )
        )
      )
    )
  );
}

export default Hero;