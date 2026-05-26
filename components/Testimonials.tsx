"use client";

const testimonials = [
  {
    quote: "Meridian didn't just design our website — they helped us understand who we are. The clarity we gained is worth more than the deliverables.",
    name: "Sarah Chen",
    role: "Founder, Alderton Coffee",
  },
  {
    quote: "Working with this team felt like having a creative director, strategist, and developer in one. Rare combination, exceptional results.",
    name: "James Okafor",
    role: "Managing Partner, Vestry Legal",
  },
  {
    quote: "They asked questions no one had ever asked us before. And then they built something that finally looked like us.",
    name: "Mira Delacroix",
    role: "Creative Director, Luminae Interiors",
  },
];

export default function Testimonials() {
  return (
    <section style={{ padding: "120px 48px", background: "#F0EAD8" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <p style={{ fontFamily: "'DM Sans'", fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "16px", textAlign: "center" }}>
          Client Words
        </p>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", color: "var(--ink)", textAlign: "center", marginBottom: "72px", letterSpacing: "-0.02em" }}>
          What they say.
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "32px" }}>
          {testimonials.map((t, i) => (
            <div key={i} style={{
              background: "var(--cream)",
              padding: "40px",
              borderRadius: "2px",
              position: "relative",
            }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "4rem", color: "var(--gold)", opacity: 0.3, lineHeight: 0.8, marginBottom: "16px" }}>
                "
              </div>
              <p style={{ fontFamily: "'DM Sans'", fontSize: "0.95rem", lineHeight: 1.75, color: "var(--ink)", opacity: 0.75, marginBottom: "32px", fontWeight: 300, fontStyle: "italic" }}>
                {t.quote}
              </p>
              <div style={{ borderTop: "1px solid rgba(201,168,76,0.25)", paddingTop: "20px" }}>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 700, color: "var(--ink)", marginBottom: "4px" }}>{t.name}</p>
                <p style={{ fontFamily: "'DM Sans'", fontSize: "0.75rem", color: "var(--gold)", letterSpacing: "0.1em" }}>{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
