"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = lineRef.current;
    if (!el) return;
    el.style.width = "0";
    setTimeout(() => { el.style.width = "120px"; }, 400);
  }, []);

  return (
    <section
      id="about"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "0 48px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decorative circle */}
      <div style={{
        position: "absolute",
        right: "-10vw",
        top: "50%",
        transform: "translateY(-50%)",
        width: "60vw",
        height: "60vw",
        borderRadius: "50%",
        border: "1px solid rgba(201,168,76,0.15)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        right: "-5vw",
        top: "50%",
        transform: "translateY(-50%)",
        width: "45vw",
        height: "45vw",
        borderRadius: "50%",
        border: "1px solid rgba(201,168,76,0.1)",
        pointerEvents: "none",
      }} />

      {/* Year marker */}
      <div style={{
        position: "absolute",
        right: "48px",
        bottom: "48px",
        fontFamily: "'DM Sans', sans-serif",
        fontSize: "0.75rem",
        letterSpacing: "0.2em",
        opacity: 0.35,
        writingMode: "vertical-rl",
      }}>
        EST. 2018
      </div>

      <div style={{ maxWidth: "800px", animation: "fadeUp 0.9s ease both" }}>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "0.8rem",
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          color: "var(--gold)",
          marginBottom: "24px",
          fontWeight: 500,
        }}>
          Boutique Creative Studio
        </p>

        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(3rem, 7vw, 6rem)",
          fontWeight: 900,
          lineHeight: 1.0,
          color: "var(--ink)",
          marginBottom: "8px",
          letterSpacing: "-0.03em",
        }}>
          We Build<br />
          <em style={{ color: "var(--gold)", fontStyle: "italic" }}>Brands</em> That<br />
          Last.
        </h1>

        <div ref={lineRef} style={{
          height: "2px",
          background: "var(--gold)",
          marginTop: "32px",
          marginBottom: "32px",
          transition: "width 0.8s cubic-bezier(0.4,0,0.2,1)",
        }} />

        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: "1.1rem",
          lineHeight: 1.7,
          color: "var(--ink)",
          opacity: 0.65,
          maxWidth: "480px",
          marginBottom: "48px",
          fontWeight: 300,
        }}>
          Strategy, design, and digital craft — woven together for businesses
          that care deeply about how they show up in the world.
        </p>

        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          <a href="#services" style={{
            background: "var(--ink)",
            color: "var(--cream)",
            padding: "16px 36px",
            borderRadius: "2px",
            fontSize: "0.85rem",
            fontWeight: 500,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            textDecoration: "none",
            transition: "background 0.2s, transform 0.2s",
            display: "inline-block",
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "var(--gold)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "var(--ink)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            Our Services
          </a>
          <a href="#work" style={{
            border: "1px solid rgba(26,26,46,0.3)",
            color: "var(--ink)",
            padding: "16px 36px",
            borderRadius: "2px",
            fontSize: "0.85rem",
            fontWeight: 500,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            textDecoration: "none",
            transition: "border-color 0.2s, transform 0.2s",
            display: "inline-block",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--gold)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(26,26,46,0.3)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            See Our Work
          </a>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
