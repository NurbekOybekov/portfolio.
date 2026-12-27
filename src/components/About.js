import React from "react";
import AnimatedText from "./AnimatedText";
import profile from "../data/profile";

function About() {
  const highlights = [
    {
      title: "Frontend Dasturlash",
      desc: "React, Tailwind CSS va toza JavaScript yordamida tezkor, responsiv hamda zamonaviy interfeyslar yarataman.",
      badge: "UI / UX",
      accent: "text-emerald-400 border-emerald-500/25 bg-emerald-500/10",
    },
    {
      title: "Telegram Botlar",
      desc: profile.telegramBotNote,
      badge: "BOTS",
      accent: "text-sky-400 border-sky-500/25 bg-sky-500/10",
    },
    {
      title: "Silliq Animatsiyalar",
      desc: "Sayt shablon ko‘rinishida qolmasligi uchun jonli tipografika va qulay mikro-interaksiyalar qo‘shaman.",
      badge: "MOTION",
      accent: "text-teal-300 border-teal-500/25 bg-teal-500/10",
    },
  ];

  return React.createElement(
    "section",
    {
      id: "about",
      className: "relative py-20 sm:py-28 px-5 sm:px-8",
    },
    React.createElement(
      "div",
      { className: "max-w-6xl mx-auto" },
      React.createElement(
        "div",
        { className: "mb-12" },
        React.createElement(
          "span",
          {
            className:
              "inline-block font-mono text-xs sm:text-sm tracking-widest uppercase text-emerald-400 mb-3",
          },
          "01 / Men haqimda"
        ),
        React.createElement(
          "h2",
          {
            className:
              "text-3xl sm:text-5xl font-bold tracking-tight text-slate-100",
          },
          React.createElement(AnimatedText, {
            text: "Kod va dizayn uyg‘unligi",
            className: "text-slate-100",
          })
        )
      ),
      React.createElement(
        "div",
        { className: "grid lg:grid-cols-12 gap-6" },
        React.createElement(
          "div",
          {
            className:
              "lg:col-span-7 rounded-3xl bg-[#0d1424]/85 border border-slate-800/90 p-7 sm:p-9 backdrop-blur-sm flex flex-col justify-between",
          },
          React.createElement(
            "div",
            { className: "space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg" },
            React.createElement(
              "p",
              null,
              "Men frontend dasturchiman. Maqsadim — shunchaki ishlaydigan sayt emas, balki foydalanuvchiga yoqadigan, tez ochiladigan va boshqalardan ajralib turadigan raqamli mahsulot yaratish."
            ),
            React.createElement(
              "p",
              { className: "text-slate-400" },
              "Klon platformalardan tortib admin panellar, moliya hisobi dasturlari, AI ustoz va onlayn do‘konlargacha real loyihalar ustida ishlaganman. Bundan tashqari, biznes va shaxsiy ehtiyojlar uchun Telegram botlar ham tayyorlab beraman."
            )
          ),
          React.createElement(
            "div",
            {
              className:
                "mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-3",
            },
            React.createElement(
              "a",
              {
                href: profile.contacts.telegramUrl,
                target: "_blank",
                rel: "noreferrer",
                className:
                  "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 hover:bg-emerald-500/20 transition-colors",
              },
              "Telegram: ",
              profile.contacts.telegram
            ),
            React.createElement(
              "span",
              {
                className:
                  "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm text-slate-400 bg-[#0b1120] border border-slate-800",
              },
              "7+ Tayyor loyiha"
            )
          )
        ),
        React.createElement(
          "div",
          { className: "lg:col-span-5 flex flex-col gap-4" },
          highlights.map((item) =>
            React.createElement(
              "div",
              {
                key: item.title,
                className:
                  "group rounded-2xl bg-[#0d1424]/85 border border-slate-800/90 hover:border-emerald-500/35 p-5 transition-all duration-300",
              },
              React.createElement(
                "div",
                { className: "flex items-center justify-between mb-2" },
                React.createElement(
                  "h3",
                  {
                    className:
                      "text-base sm:text-lg font-semibold text-slate-100 group-hover:text-emerald-300 transition-colors",
                  },
                  item.title
                ),
                React.createElement(
                  "span",
                  {
                    className: `font-mono text-[11px] px-2.5 py-1 rounded-lg border ${item.accent}`,
                  },
                  item.badge
                )
              ),
              React.createElement(
                "p",
                { className: "text-sm text-slate-400 leading-relaxed" },
                item.desc
              )
            )
          )
        )
      )
    )
  );
}

export default About;
