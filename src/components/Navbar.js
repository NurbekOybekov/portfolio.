import React, { useState, useEffect } from "react";
import profile from "../data/profile";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Men haqimda", href: "#about" },
    { label: "Ko‘nikmalar", href: "#skills" },
    { label: "Loyihalar", href: "#projects" },
    { label: "Bog‘lanish", href: "#contact" },
  ];

  return React.createElement(
    "header",
    {
      className: `fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b border-emerald-500/20 ${
        scrolled
          ? "bg-[#070b14]/90 backdrop-blur-md shadow-lg shadow-black/30"
          : "bg-[#070b14]/75 backdrop-blur-sm"
      }`,
    },
    React.createElement(
      "div",
      {
        className:
          "max-w-6xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4",
      },
      React.createElement(
        "a",
        {
          href: "#hero",
          className: "flex items-center gap-3 group",
        },
        React.createElement(
          "span",
          {
            className:
              "w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-sky-400 p-[1px] transition-transform duration-300 group-hover:scale-105",
          },
          React.createElement(
            "span",
            {
              className:
                "w-full h-full rounded-[11px] bg-[#090e1a] flex items-center justify-center font-mono text-xs font-bold text-emerald-400",
            },
            "< />"
          )
        ),
        React.createElement(
          "span",
          {
            className:
              "text-base sm:text-lg font-bold tracking-tight text-slate-100 group-hover:text-emerald-300 transition-colors",
          },
          profile.brand
        )
      ),
      React.createElement(
        "nav",
        {
          className:
            "hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#0d1424]/90 border border-slate-800/90",
        },
        navLinks.map((item) =>
          React.createElement(
            "a",
            {
              key: item.href,
              href: item.href,
              className:
                "px-4 py-1.5 rounded-full text-sm text-slate-300 hover:text-white hover:bg-slate-800/80 transition-all duration-200",
            },
            item.label
          )
        )
      ),
      React.createElement(
        "div",
        { className: "hidden md:flex items-center" },
        React.createElement(
          "a",
          {
            href: "#contact",
            className:
              "inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-sky-400 hover:from-emerald-300 hover:to-sky-300 transition-all duration-200 shadow-md shadow-emerald-500/15",
          },
          React.createElement("span", {
            className: "w-2 h-2 rounded-full bg-slate-950",
          }),
          "Bog‘lanish"
        )
      ),
      React.createElement(
        "button",
        {
          type: "button",
          onClick: () => setMenuOpen((prev) => !prev),
          className:
            "md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#0d1424] border border-slate-800 text-slate-200 hover:border-emerald-500/40 transition-colors",
          "aria-label": "Menyu",
        },
        React.createElement(
          "span",
          { className: "font-mono text-sm" },
          menuOpen ? "X" : "="
        )
      )
    ),
    React.createElement("div", {
      className:
        "h-[1px] w-full bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent",
    }),
    menuOpen
      ? React.createElement(
          "div",
          {
            className:
              "md:hidden bg-[#080d18]/95 backdrop-blur-md border-b border-slate-800 px-5 py-4 flex flex-col gap-2",
          },
          navLinks.map((item) =>
            React.createElement(
              "a",
              {
                key: item.href,
                href: item.href,
                onClick: () => setMenuOpen(false),
                className:
                  "px-4 py-2.5 rounded-xl text-sm text-slate-200 hover:bg-slate-800/70 transition-colors",
              },
              item.label
            )
          ),
          React.createElement(
            "a",
            {
              href: "#contact",
              onClick: () => setMenuOpen(false),
              className:
                "mt-2 text-center px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-sky-400",
            },
            "Bog‘lanish"
          )
        )
      : null
  );
}

export default Navbar;
