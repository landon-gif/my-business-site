"use client";

const services = [
  {
    number: "01",
    title: "Brand Strategy",
    desc: "We dig deep into your market, values, and vision — emerging with a strategy that gives every decision a north star.",
    detail: "Positioning · Messaging · Identity Systems",
  },
  {
    number: "02",
    title: "Web Design & Dev",
    desc: "Beautiful, fast, and purposeful websites built with modern technology that converts visitors into customers.",
    detail: "Next.js · Tailwind · CMS Integration",
  },
  {
    number: "03",
    title: "Content & Copy",
    desc: "Words that sound like you — only sharper. We craft copy that earns attention and builds trust.",
    detail: "Copywriting · SEO · Editorial",
  },
  {
    number: "04",
    title: "Growth & Analytics",
    desc: "Data-driven decisions without the jargon. We track what matters and help you grow with intention.",
    detail: "Analytics · CRO · Paid Media",
  },
];

export default function Services() {
  return (
    <section id="services" style={{ padding: "120px 48px", background: "var(--ink)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "80px", flexWrap: "wrap", gap: "24px" }}>
          <div>
            <p style={{ fontFamily: "'DM Sans'", fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "16px" }}>
              What We Do
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "var(--cream)", lineHeight: 1.1, letterSpacing: "-0.02em" }}>
              Full-service,<br /><em style={{ color: "var(--gold)" }}>fully committed.</em>
            </h2>
          </div>
          <p style={{ fontFamily: "'DM Sans'", fontSize: "0.95rem", color: "var(--cream)", opacity: 0.5, maxWidth: "280px", lineHeight: 1.7, fontWeight: 300 }}>
            We work with a small number of clients at a time — so every engagement gets our full attention.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1px", background: "rgba(201,168,76,0.15)" }}>
          {services.map((s) => (
            <div
              key={s.number}
              style={{
                background: "var(--ink)",
                padding: "48px 36px",
                cursor: "default",
                transition: "background 0.3s",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={e => (e.currentTarget.style.background = "#252540")}
              onMouseLeave={e => (e.currentTarget.style.background = "var(--ink)")}
            >
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "4rem", fontWeight: 900, color: "rgba(201,168,76,0.1)", marginBottom: "24px", lineHeight: 1 }}>
                {s.number}
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", color: "var(--cream)", marginBottom: "16px", fontWeight: 700 }}>
                {s.title}
              </h3>
              <p style={{ fontFamily: "'DM Sans'", fontSize: "0.9rem", color: "var(--cream)", opacity: 0.55, lineHeight: 1.7, marginBottom: "24px", fontWeight: 300 }}>
                {s.desc}
              </p>
              <p style={{ fontFamily: "'DM Sans'", fontSize: "0.7rem", color: "var(--gold)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                {s.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
