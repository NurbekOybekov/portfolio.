import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return React.createElement(
    "div",
    {
      className:
        "min-h-screen bg-[#070b14] text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200 overflow-x-hidden",
    },
    React.createElement(Navbar),
    React.createElement(
      "main",
      null,
      React.createElement(Hero),
      React.createElement(About),
      React.createElement(Skills),
      React.createElement(Projects),
      React.createElement(Contact)
    ),
    React.createElement(Footer)
  );
}

export default App;