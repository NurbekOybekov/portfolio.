import React, { useState } from "react";
import AnimatedText from "./AnimatedText";
import profile from "../data/profile";

function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyPhone = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(profile.contacts.phone).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  const cards = [
    {
      title: "Telegram",
      value: profile.contacts.telegram,
      desc: "Tezkor aloqa, veb-sayt va Telegram bot buyurtmalari uchun.",
      href: profile.contacts.telegramUrl,
      action: "Telegramda yozish",
      accent: "text-sky-400 border-sky-500/25 bg-sky-500/10",
      hoverBorder: "hover:border-sky-500/40",
      tag: "TG",
    },
    {
      title: "Instagram",
      value: profile.contacts.instagram,
      desc: "Yangi ishlarim, jarayonlar va shaxsiy profilim.",
      href: profile.contacts.instagramUrl,
      action: "Profilga o‘tish",
      accent: "text-emerald-400 border-emerald-500/25 bg-emerald-500/10",
      hoverBorder: "hover:border-emerald-500/40",
      tag: "IG",
    },
  ];

  return React.createElement(
    "section",
    {
      id: "contact",
      className: "relative py-20 sm:py-28 px-5 sm:px-8",
    },
    React.createElement("div", {
      className:
        "pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 w-[28rem] h-72 rounded-full bg-emerald-500/10 blur-3xl",
    }),
    React.createElement(
      "div",
      { className: "relative z-10 max-w-6xl mx-auto" },
      React.createElement(
        "div",
        { className: "mb-12" },
        React.createElement(
          "span",
          {
            className:
              "inline-block font-mono text-xs sm:text-sm tracking-widest uppercase text-sky-400 mb-3",
          },
          "04 / Bog‘lanish"
        ),
        React.createElement(
          "h2",
          {
            className:
              "text-3xl sm:text-5xl font-bold tracking-tight text-slate-100 mb-4",
          },
          React.createElement(AnimatedText, {
            text: "Loyiha boshlaymizmi?",
            className: "text-slate-100",
          })
        ),
        React.createElement(
          "p",
          { className: "max-w-xl text-base text-slate-400 leading-relaxed" },
          "Veb-sayt, admin panel yoki Telegram bot kerak bo‘lsa, quyidagi istalgan usul orqali bemalol bog‘lanishingiz mumkin."
        )
      ),
      React.createElement(
        "div",
        { className: "grid md:grid-cols-3 gap-6" },
        cards.map((card) =>
          React.createElement(
            "a",
            {
              key: card.title,
              href: card.href,
              target: "_blank",
              rel: "noreferrer",
              className: `group rounded-3xl bg-[#0d1424]/85 border border-slate-800/90 ${card.hoverBorder} p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1`,
            },
            React.createElement(
              "div",
              null,
              React.createElement(
                "div",
                { className: "flex items-center justify-between mb-5" },
                React.createElement(
                  "span",
                  {
                    className: `font-mono text-xs px-3 py-1 rounded-lg border ${card.accent}`,
                  },
                  card.tag
                ),
                React.createElement(
                  "span",
                  {
                    className:
                      "font-mono text-xs text-slate-500 group-hover:text-emerald-300 transition-colors",
                  },
                  "->"
                )
              ),
              React.createElement(
                "h3",
                { className: "text-xl font-bold text-slate-100 mb-1" },
                card.title
              ),
              React.createElement(
                "p",
                { className: "font-mono text-sm text-emerald-300 mb-3" },
                card.value
              ),
              React.createElement(
                "p",
                { className: "text-sm text-slate-400 leading-relaxed" },
                card.desc
              )
            ),
            React.createElement(
              "div",
              {
                className:
                  "mt-6 pt-4 border-t border-slate-800/70 text-sm font-semibold text-slate-200 group-hover:text-emerald-300 transition-colors",
              },
              card.action
            )
          )
        ),
        React.createElement(
          "div",
          {
            className:
              "rounded-3xl bg-[#0d1424]/85 border border-slate-800/90 hover:border-teal-500/40 p-7 flex flex-col justify-between transition-all duration-300",
          },
          React.createElement(
            "div",
            null,
            React.createElement(
              "div",
              { className: "flex items-center justify-between mb-5" },
              React.createElement(
                "span",
                {
                  className:
                    "font-mono text-xs px-3 py-1 rounded-lg border text-teal-300 border-teal-500/25 bg-teal-500/10",
                },
                "TEL"
              ),
              React.createElement(
                "span",
                { className: "w-2 h-2 rounded-full bg-emerald-400 animate-pulse" }
              )
            ),
            React.createElement(
              "h3",
              { className: "text-xl font-bold text-slate-100 mb-1" },
              "Telefon"
            ),
            React.createElement(
              "p",
              { className: "font-mono text-sm text-teal-300 mb-3" },
              profile.contacts.phone
            ),
            React.createElement(
              "p",
              { className: "text-sm text-slate-400 leading-relaxed" },
              "To‘g‘ridan-to‘g‘ri qo‘ng‘iroq qilish yoki raqamni nusxalab olish uchun."
            )
          ),
          React.createElement(
            "div",
            { className: "mt-6 pt-4 border-t border-slate-800/70 flex gap-3" },
            React.createElement(
              "a",
              {
                href: profile.contacts.phoneHref,
                className:
                  "flex-1 text-center px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-sky-400 hover:from-emerald-300 hover:to-sky-300 transition-all",
              },
              "Qo‘ng‘iroq"
            ),
            React.createElement(
              "button",
              {
                type: "button",
                onClick: handleCopyPhone,
                className:
                  "px-4 py-2.5 rounded-xl text-sm font-medium text-slate-200 bg-[#090e1a] border border-slate-800 hover:border-emerald-500/40 transition-colors",
              },
              copied ? "Nusxalandi" : "Nusxa"
            )
          )
        )
      )
    )
  );
}

export default Contact;
