"use client";

import React, { useState, useCallback, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Features from "./components/Features";
import HowToOrder from "./components/HowToOrder";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { usePageMotion } from "./gsap/use-page-motion";

export default function Landing() {
  const { containerRef } = usePageMotion();
  const [theme, setTheme] = useState<"dark" | "light">("light");

  // Load saved theme preference on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("rbx_theme") as "dark" | "light" | null;
      if (savedTheme === "light" || savedTheme === "dark") {
        setTheme(savedTheme);
      } else {
        setTheme("light");
      }
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const nextTheme = prev === "dark" ? "light" : "dark";
      if (typeof window !== "undefined") {
        localStorage.setItem("rbx_theme", nextTheme);
      }
      return nextTheme;
    });
  }, []);

  return (
    <div
      className={`landing-root ${theme === "light" ? "light-theme" : ""}`}
      ref={containerRef}
      data-theme={theme}
    >
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="landing-main-wrapper">
        <Hero />
        <Products />
        <Features />
        <HowToOrder />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
