"use client";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const inputStyle = {
    width: "100%",
    background: "transparent",
    border: "none",
    borderBottom: "1px solid rgba(245,240,232,0.25)",
    padding: "14px 0",
    color: "var(--cream)",
    fontFamily: "'DM Sans', sans-serif",
    fontSize: "1rem",
    outline: "none",
    marginBottom: "32px",
    transition: "border-color 0.2s",
  };

  return (
    <section id="contact" style={{ padding: "120px 48px", background: "var(--ink)" }}>
      <div style={{ maxWidth: "720px", margin: "0 auto" }}>
        <p style={{ fontFamily: "'DM Sans'", fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "16px", textAlign: "center" }}>
          Get In Touch
        </p>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "var(--cream)", textAlign: "center", lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: "16px" }}>
          Let's build something<br /><em style={{ color: "var(--gold)" }}>worth remembering.</em>
        </h2>
        <p style={{ fontFamily: "'DM Sans'", fontSize: "0.95rem", color: "var(--cream)", opacity: 0.45, textAlign: "center", marginBottom: "64px", lineHeight: 1.7, fontWeight: 300 }}>
          Tell us about your project. We'll get back to you within 48 hours.
        </p>

        {sent ? (
          <div style={{ textAlign: "center", padding: "64px 0" }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: "var(--gold)", marginBottom: "16px" }}>✦</div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: "var(--cream)", marginBottom: "12px" }}>Message received.</h3>
            <p style={{ fontFamily: "'DM Sans'", fontSize: "0.9rem", color: "var(--cream)", opacity: 0.5 }}>We'll be in touch soon.</p>
          </div>
        ) : (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 40px" }}>
              <div>
                <label style={{ fontFamily: "'DM Sans'", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--cream)", opacity: 0.4 }}>Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderBottomColor = "var(--gold)")}
                  onBlur={e => (e.target.style.borderBottomColor = "rgba(245,240,232,0.25)")}
                />
              </div>
              <div>
                <label style={{ fontFamily: "'DM Sans'", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--cream)", opacity: 0.4 }}>Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  style={inputStyle}
                  onFocus={e => (e.target.style.borderBottomColor = "var(--gold)")}
                  onBlur={e => (e.target.style.borderBottomColor = "rgba(245,240,232,0.25)")}
                />
              </div>
            </div>
            <div>
              <label style={{ fontFamily: "'DM Sans'", fontSize: "0.7rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--cream)", opacity: 0.4 }}>Tell us about your project</label>
              <textarea
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
                rows={4}
                style={{ ...inputStyle, resize: "none" }}
                onFocus={e => (e.target.style.borderBottomColor = "var(--gold)")}
                onBlur={e => (e.target.style.borderBottomColor = "rgba(245,240,232,0.25)")}
              />
            </div>
            <div style={{ textAlign: "center" }}>
              <button
                onClick={() => setSent(true)}
                style={{
                  background: "var(--gold)",
                  color: "var(--ink)",
                  padding: "16px 48px",
                  border: "none",
                  borderRadius: "2px",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  transition: "opacity 0.2s, transform 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.opacity = "0.85"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                Send Message
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
