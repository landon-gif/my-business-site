"use client";

const projects = [
  { title: "Alderton Coffee", category: "Brand Identity + Web", year: "2024", color: "#6B4F3A" },
  { title: "Vestry Legal", category: "Strategy + Digital", year: "2024", color: "#2C4A3E" },
  { title: "Luminae Interiors", category: "Web Design + Content", year: "2023", color: "#7A5C3A" },
  { title: "Northgate Capital", category: "Brand Refresh + Dev", year: "2023", color: "#3A3A5C" },
  { title: "Fern & Root Co.", category: "Full Brand System", year: "2022", color: "#4A6741" },
  { title: "The Morrow Hotel", category: "Web + Copywriting", year: "2022", color: "#5C3A3A" },
];

export default function Work() {
  return (
    <section id="work" style={{ padding: "120px 48px", background: "var(--cream)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <p style={{ fontFamily: "'DM Sans'", fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--gold)", marginBottom: "16px" }}>
          Selected Projects
        </p>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3.5rem)", color: "var(--ink)", lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: "64px" }}>
          Work we're<br /><em style={{ color: "var(--gold)" }}>proud to show.</em>
        </h2>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {projects.map((p, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "28px 0",
                borderBottom: "1px solid rgba(26,26,46,0.1)",
                cursor: "pointer",
                transition: "padding-left 0.3s ease",
                gap: "16px",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.paddingLeft = "16px";
                (e.currentTarget.querySelector(".work-dot") as HTMLElement).style.background = p.color;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.paddingLeft = "0";
                (e.currentTarget.querySelector(".work-dot") as HTMLElement).style.background = "transparent";
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                <div className="work-dot" style={{ width: "10px", height: "10px", borderRadius: "50%", border: `2px solid ${p.color}`, flexShrink: 0, transition: "background 0.3s" }} />
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.1rem, 2vw, 1.5rem)", color: "var(--ink)", fontWeight: 700 }}>
                  {p.title}
                </h3>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "48px" }}>
                <span style={{ fontFamily: "'DM Sans'", fontSize: "0.8rem", color: "var(--ink)", opacity: 0.45, letterSpacing: "0.05em" }}>
                  {p.category}
                </span>
                <span style={{ fontFamily: "'DM Sans'", fontSize: "0.75rem", color: "var(--gold)", letterSpacing: "0.15em" }}>
                  {p.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
