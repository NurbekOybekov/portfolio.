import React from "react";
import AnimatedText from "./AnimatedText";

function Skills() {
  const skillGroups = [
    {
      title: "Frontend Asoslari",
      accent: "border-emerald-500/25 text-emerald-300",
      dot: "bg-emerald-400",
      items: ["JavaScript (ES6+)", "React", "HTML5 & CSS3", "Tailwind CSS"],
    },
    {
      title: "Interfeys va Tajriba",
      accent: "border-sky-500/25 text-sky-300",
      dot: "bg-sky-400",
      items: [
        "Responsiv dizayn",
        "Komponent arxitekturasi",
        "Interaktiv animatsiyalar",
        "Dashboard va UI tizimlar",
      ],
    },
    {
      title: "Bot va Integratsiya",
      accent: "border-teal-500/25 text-teal-300",
      dot: "bg-teal-400",
      items: [
        "Telegram bot yaratish",
        "API bilan ishlash",
        "Forma va holat boshqaruvi",
        "Toza va o‘qilishi oson kod",
      ],
    },
  ];

  return React.createElement(
    "section",
    {
      id: "skills",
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
              "inline-block font-mono text-xs sm:text-sm tracking-widest uppercase text-sky-400 mb-3",
          },
          "02 / Ko‘nikmalar"
        ),
        React.createElement(
          "h2",
          {
            className:
              "text-3xl sm:text-5xl font-bold tracking-tight text-slate-100",
          },
          React.createElement(AnimatedText, {
            text: "Ishlaydigan texnologiyalarim",
            className: "text-slate-100",
          })
        )
      ),
      React.createElement(
        "div",
        { className: "grid md:grid-cols-3 gap-6" },
        skillGroups.map((group) =>
          React.createElement(
            "div",
            {
              key: group.title,
              className:
                "rounded-3xl bg-[#0d1424]/85 border border-slate-800/90 p-7 flex flex-col justify-between hover:border-slate-700 transition-colors",
            },
            React.createElement(
              "div",
              null,
              React.createElement(
                "h3",
                { className: "text-xl font-bold text-slate-100 mb-5" },
                group.title
              ),
              React.createElement(
                "ul",
                { className: "space-y-3" },
                group.items.map((skill) =>
                  React.createElement(
                    "li",
                    {
                      key: skill,
                      className:
                        "flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#090e1a] border border-slate-800/80 text-sm text-slate-300",
                    },
                    React.createElement("span", null, skill),
                    React.createElement("span", {
                      className: `w-2 h-2 rounded-full ${group.dot}`,
                    })
                  )
                )
              )
            ),
            React.createElement(
              "div",
              {
                className: `mt-6 pt-4 border-t border-slate-800/70 font-mono text-xs ${group.accent}`,
              },
              "ACTIVE STACK"
            )
          )
        )
      )
    )
  );
}

export default Skills;