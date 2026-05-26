"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: scrolled ? "12px 48px" : "24px 48px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled ? "rgba(245,240,232,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(201,168,76,0.2)" : "none",
        transition: "all 0.4s ease",
      }}
    >
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700, color: "var(--ink)", letterSpacing: "-0.02em" }}>
        Meridian<span style={{ color: "var(--gold)" }}>&</span>Co.
      </div>
      <div style={{ display: "flex", gap: "2.5rem", alignItems: "center" }}>
        {["About", "Services", "Work", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.85rem",
              fontWeight: 500,
              color: "var(--ink)",
              textDecoration: "none",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              opacity: 0.7,
              transition: "opacity 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "1")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "0.7")}
          >
            {item}
          </a>
        ))}
        <a
          href="#contact"
          style={{
            background: "var(--ink)",
            color: "var(--cream)",
            padding: "10px 22px",
            borderRadius: "2px",
            fontSize: "0.8rem",
            fontWeight: 500,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            textDecoration: "none",
            transition: "background 0.2s",
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "var(--gold)")}
          onMouseLeave={e => (e.currentTarget.style.background = "var(--ink)")}
        >
          Get Started
        </a>
      </div>
    </nav>
  );
}
