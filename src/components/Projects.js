import React, { useState } from "react";
import AnimatedText from "./AnimatedText";
import projects from "../data/projects";

function Projects() {
  const [activeCategory, setActiveCategory] = useState("Barchasi");

  const categories = [
    "Barchasi",
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];

  const filteredProjects =
    activeCategory === "Barchasi"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return React.createElement(
    "section",
    {
      id: "projects",
      className: "relative py-20 sm:py-28 px-5 sm:px-8",
    },
    React.createElement(
      "div",
      { className: "max-w-6xl mx-auto" },
      React.createElement(
        "div",
        {
          className:
            "flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10",
        },
        React.createElement(
          "div",
          null,
          React.createElement(
            "span",
            {
              className:
                "inline-block font-mono text-xs sm:text-sm tracking-widest uppercase text-emerald-400 mb-3",
            },
            "03 / Loyihalar"
          ),
          React.createElement(
            "h2",
            {
              className:
                "text-3xl sm:text-5xl font-bold tracking-tight text-slate-100",
            },
            React.createElement(AnimatedText, {
              text: "Tanlangan ishlarim",
              className: "text-slate-100",
            })
          )
        ),
        React.createElement(
          "p",
          { className: "max-w-md text-sm sm:text-base text-slate-400" },
          "Amaliyotda yaratilgan veb-ilovalar, boshqaruv panellari va AI loyihalar."
        )
      ),
      React.createElement(
        "div",
        { className: "flex flex-wrap gap-2 mb-10" },
        categories.map((cat) => {
          const isActive = activeCategory === cat;
          return React.createElement(
            "button",
            {
              key: cat,
              type: "button",
              onClick: () => setActiveCategory(cat),
              className: `px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 border ${
                isActive
                  ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/40"
                  : "bg-[#0d1424]/80 text-slate-400 border-slate-800 hover:text-slate-100 hover:border-slate-700"
              }`,
            },
            cat
          );
        })
      ),
      React.createElement(
        "div",
        { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6" },
        filteredProjects.map((project, index) => {
          const isFeatured = index === 0 && activeCategory === "Barchasi";
          return React.createElement(
            "article",
            {
              key: project.id,
              className: `group relative rounded-3xl bg-[#0d1424]/85 border border-slate-800/90 hover:border-emerald-500/40 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 ${
                isFeatured ? "lg:col-span-2" : ""
              }`,
            },
            React.createElement(
              "div",
              null,
              React.createElement(
                "div",
                { className: "flex items-center justify-between gap-3 mb-5" },
                React.createElement(
                  "span",
                  {
                    className:
                      "inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20",
                  },
                  React.createElement("span", {
                    className: "w-1.5 h-1.5 rounded-full bg-emerald-400",
                  }),
                  project.category
                ),
                React.createElement(
                  "span",
                  { className: "font-mono text-xs text-slate-500" },
                  "0",
                  project.id
                )
              ),
              React.createElement(
                "h3",
                {
                  className:
                    "text-xl sm:text-2xl font-bold text-slate-100 group-hover:text-emerald-300 transition-colors mb-3",
                },
                project.title
              ),
              React.createElement(
                "p",
                {
                  className:
                    "text-sm sm:text-base text-slate-400 leading-relaxed mb-6",
                },
                project.description
              )
            ),
            React.createElement(
              "div",
              null,
              React.createElement(
                "div",
                { className: "flex flex-wrap gap-2 mb-6" },
                project.tech.map((t) =>
                  React.createElement(
                    "span",
                    {
                      key: t,
                      className:
                        "text-xs px-2.5 py-1 rounded-lg bg-[#090e1a] border border-slate-800/90 text-slate-300",
                    },
                    t
                  )
                )
              ),
              React.createElement(
                "a",
                {
                  href: project.url,
                  target: "_blank",
                  rel: "noreferrer",
                  className:
                    "inline-flex items-center justify-between w-full px-4 py-3 rounded-2xl text-sm font-semibold text-slate-100 bg-[#090e1a] border border-slate-800 group-hover:bg-gradient-to-r group-hover:from-emerald-400 group-hover:to-sky-400 group-hover:text-slate-950 group-hover:border-transparent transition-all duration-300",
                },
                React.createElement("span", null, "Loyihani ochish"),
                React.createElement(
                  "span",
                  {
                    className:
                      "font-mono transition-transform duration-200 group-hover:translate-x-1",
                  },
                  "->"
                )
              )
            )
          );
        })
      )
    )
  );
}

export default Projects;