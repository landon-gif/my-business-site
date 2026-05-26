"use client";
export default function Footer() {
  return (
    <footer style={{
      background: "#111120",
      padding: "40px 48px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "16px",
      borderTop: "1px solid rgba(201,168,76,0.1)",
    }}>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", color: "var(--cream)", fontWeight: 700 }}>
        Meridian<span style={{ color: "var(--gold)" }}>&</span>Co.
      </div>
      <p style={{ fontFamily: "'DM Sans'", fontSize: "0.75rem", color: "var(--cream)", opacity: 0.3, letterSpacing: "0.1em" }}>
        © 2025 Meridian & Co. All rights reserved.
      </p>
      <div style={{ display: "flex", gap: "24px" }}>
        {["Twitter", "Instagram", "LinkedIn"].map(s => (
          <a key={s} href="#" style={{ fontFamily: "'DM Sans'", fontSize: "0.75rem", color: "var(--cream)", opacity: 0.4, textDecoration: "none", letterSpacing: "0.08em", transition: "opacity 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.opacity = "1")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "0.4")}
          >{s}</a>
        ))}
      </div>
    </footer>
  );
}
