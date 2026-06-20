import React from "react";

export default function LayoutSelection() {
  const layouts = [
    {
      name: "Layout A",
      score: 94,
      cost: "9.2/10",
      ventilation: "9.5/10",
      sunlight: "9.3/10",
      vastu: "9.4/10",
      desc: "Balanced family layout with excellent airflow."
    },
    {
      name: "Layout B",
      score: 91,
      cost: "9.5/10",
      ventilation: "8.8/10",
      sunlight: "9.0/10",
      vastu: "9.2/10",
      desc: "Budget optimized design with smart room placement."
    },
    {
      name: "Layout C",
      score: 89,
      cost: "8.9/10",
      ventilation: "9.6/10",
      sunlight: "9.5/10",
      vastu: "8.8/10",
      desc: "Luxury-focused plan with open spatial experience."
    }
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top, #1A1A22 0%, #0A0A0C 55%, #050506 100%)",
        color: "#fff",
        padding: "50px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "50px" }}>
        <div
          style={{
            color: "#D4AF37",
            letterSpacing: "4px",
            fontSize: "12px",
            marginBottom: "15px",
          }}
        >
          AI GENERATED RESULTS
        </div>

        <h1
          style={{
            fontSize: "56px",
            fontWeight: "300",
            letterSpacing: "6px",
          }}
        >
          Layout Selection
        </h1>

        <p
          style={{
            color: "#8A8A93",
            marginTop: "15px",
          }}
        >
          Choose your preferred architectural solution.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "25px",
          maxWidth: "1400px",
          margin: "auto",
        }}
      >
        {layouts.map((layout) => (
          <div
            key={layout.name}
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(212,175,55,0.15)",
              borderRadius: "24px",
              padding: "25px",
              backdropFilter: "blur(20px)",
            }}
          >
            <div
              style={{
                color: "#D4AF37",
                fontSize: "42px",
                fontWeight: "600",
              }}
            >
              {layout.score}
            </div>

            <div
              style={{
                color: "#8A8A93",
                marginBottom: "20px",
              }}
            >
              AI Score
            </div>

            <h2
              style={{
                marginBottom: "10px",
              }}
            >
              {layout.name}
            </h2>

            <p
              style={{
                color: "#8A8A93",
                marginBottom: "25px",
                lineHeight: "1.6",
              }}
            >
              {layout.desc}
            </p>

            <div style={{ marginBottom: "10px" }}>
              Cost Efficiency: {layout.cost}
            </div>

            <div style={{ marginBottom: "10px" }}>
              Ventilation: {layout.ventilation}
            </div>

            <div style={{ marginBottom: "10px" }}>
              Sunlight: {layout.sunlight}
            </div>

            <div style={{ marginBottom: "25px" }}>
              Vastu: {layout.vastu}
            </div>

            <button
              style={{
                width: "100%",
                background: "#D4AF37",
                color: "#000",
                border: "none",
                padding: "14px",
                borderRadius: "12px",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              View Design →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}