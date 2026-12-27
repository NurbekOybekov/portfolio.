import React from "react";
import profile from "../data/profile";

function Footer() {
  const year = new Date().getFullYear();

  const navLinks = [
    { label: "Men haqimda", href: "#about" },
    { label: "Ko‘nikmalar", href: "#skills" },
    { label: "Loyihalar", href: "#projects" },
    { label: "Bog‘lanish", href: "#contact" },
  ];

  return React.createElement(
    "footer",
    {
      className:
        "relative border-t border-emerald-500/20 bg-[#050810] pt-14 pb-10 px-5 sm:px-8 overflow-hidden",
    },
    React.createElement("div", {
      className:
        "pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[32rem] h-48 rounded-full bg-emerald-500/10 blur-3xl",
    }),
    React.createElement(
      "div",
      { className: "relative z-10 max-w-6xl mx-auto" },
      React.createElement(
        "div",
        { className: "grid md:grid-cols-12 gap-10 pb-10 border-b border-slate-800/80" },
        React.createElement(
          "div",
          { className: "md:col-span-5" },
          React.createElement(
            "a",
            {
              href: "#hero",
              className: "inline-flex items-center gap-3 mb-4 group",
            },
            React.createElement(
              "span",
              {
                className:
                  "w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-sky-400 p-[1px] transition-transform duration-300 group-hover:scale-105",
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
                  "text-xl font-bold tracking-tight text-slate-100 group-hover:text-emerald-300 transition-colors",
              },
              profile.brand
            )
          ),
          React.createElement(
            "p",
            { className: "text-sm sm:text-base text-slate-400 leading-relaxed max-w-sm" },
            "Tezkor, qulay va zamonaviy veb-saytlar hamda buyurtma asosida Telegram botlar yarataman."
          )
        ),
        React.createElement(
          "div",
          { className: "md:col-span-3" },
          React.createElement(
            "h4",
            {
              className:
                "font-mono text-xs uppercase tracking-widest text-emerald-400 mb-4",
            },
            "Bo‘limlar"
          ),
          React.createElement(
            "ul",
            { className: "space-y-2.5" },
            navLinks.map((item) =>
              React.createElement(
                "li",
                { key: item.href },
                React.createElement(
                  "a",
                  {
                    href: item.href,
                    className:
                      "text-sm text-slate-400 hover:text-slate-100 transition-colors",
                  },
                  item.label
                )
              )
            )
          )
        ),
        React.createElement(
          "div",
          { className: "md:col-span-4" },
          React.createElement(
            "h4",
            {
              className:
                "font-mono text-xs uppercase tracking-widest text-sky-400 mb-4",
            },
            "Aloqa"
          ),
          React.createElement(
            "ul",
            { className: "space-y-2.5 text-sm" },
            React.createElement(
              "li",
              null,
              React.createElement(
                "a",
                {
                  href: profile.contacts.telegramUrl,
                  target: "_blank",
                  rel: "noreferrer",
                  className:
                    "text-slate-300 hover:text-emerald-300 transition-colors",
                },
                "Telegram: ",
                profile.contacts.telegram
              )
            ),
            React.createElement(
              "li",
              null,
              React.createElement(
                "a",
                {
                  href: profile.contacts.instagramUrl,
                  target: "_blank",
                  rel: "noreferrer",
                  className:
                    "text-slate-300 hover:text-sky-300 transition-colors",
                },
                "Instagram: ",
                profile.contacts.instagram
              )
            ),
            React.createElement(
              "li",
              null,
              React.createElement(
                "a",
                {
                  href: profile.contacts.phoneHref,
                  className:
                    "text-slate-300 hover:text-teal-300 transition-colors",
                },
                "Telefon: ",
                profile.contacts.phone
              )
            )
          )
        )
      ),
      React.createElement(
        "div",
        {
          className:
            "pt-7 flex flex-col sm:flex-row items-center justify-between gap-4",
        },
        React.createElement(
          "div",
          { className: "text-xs sm:text-sm text-slate-500" },
          "© ",
          year,
          " ",
          profile.brand,
          " • React, Tailwind CSS & JavaScript"
        ),
        React.createElement(
          "a",
          {
            href: "#hero",
            className:
              "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-300 bg-[#0d1424] border border-slate-800 hover:border-emerald-500/40 hover:text-emerald-300 transition-all",
          },
          "Tepaga qaytish",
          React.createElement("span", { className: "font-mono" }, "↑")
        )
      )
    )
  );
}

export default Footer;
