import React, { useState } from "react";
import LayoutSelection from "./LayoutSelection";

export default function DesignBrief() {
  const [showLayouts, setShowLayouts] = useState(false);

  const [plotWidth, setPlotWidth] = useState("");
  const [plotLength, setPlotLength] = useState("");
  const [budget, setBudget] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [bathrooms, setBathrooms] = useState("");
  const [vastu, setVastu] = useState("");

  const [error, setError] = useState("");

  if (showLayouts) {
    return <LayoutSelection />;
  }

  const handleGenerate = () => {
    if (
      !plotWidth ||
      !plotLength ||
      !budget ||
      !bedrooms ||
      !bathrooms ||
      !vastu
    ) {
      setError("Please complete all required fields.");
      return;
    }

    setError("");
    setShowLayouts(true);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top, #1A1A22 0%, #0A0A0C 55%, #050506 100%)",
        color: "#F4F4F6",
        padding: "50px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          textAlign: "center",
          marginBottom: "50px",
        }}
      >
        <div
          style={{
            color: "#D4AF37",
            letterSpacing: "4px",
            fontSize: "12px",
            marginBottom: "15px",
          }}
        >
          AI-POWERED ARCHITECTURAL INTELLIGENCE
        </div>

        <h1
          style={{
            fontSize: "56px",
            fontWeight: "300",
            letterSpacing: "6px",
          }}
        >
          Design Brief
        </h1>

        <p
          style={{
            color: "#8A8A93",
            marginTop: "15px",
            fontSize: "18px",
          }}
        >
          Create your intelligent architecture.
        </p>
      </div>

      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(20px)",
          borderRadius: "24px",
          padding: "40px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "40px",
          }}
        >
          <div>
            <h2
              style={{
                color: "#D4AF37",
                marginBottom: "25px",
                fontWeight: "400",
              }}
            >
              Plot Details
            </h2>

            <input
              placeholder="Plot Width (ft)"
              value={plotWidth}
              onChange={(e) => setPlotWidth(e.target.value)}
              style={inputStyle}
            />

            <input
              placeholder="Plot Length (ft)"
              value={plotLength}
              onChange={(e) => setPlotLength(e.target.value)}
              style={inputStyle}
            />

            <select style={inputStyle}>
              <option>North Facing</option>
              <option>South Facing</option>
              <option>East Facing</option>
              <option>West Facing</option>
            </select>

            <select
              value={vastu}
              onChange={(e) => setVastu(e.target.value)}
              style={inputStyle}
            >
              <option value="">Select Vastu Preference</option>
              <option value="Yes">Vastu Compliant</option>
              <option value="No">No Vastu Requirement</option>
            </select>
          </div>

          <div>
            <h2
              style={{
                color: "#D4AF37",
                marginBottom: "25px",
                fontWeight: "400",
              }}
            >
              Project Preferences
            </h2>

            <input
              placeholder="Budget (₹)"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              style={inputStyle}
            />

            <input
              placeholder="Bedrooms"
              value={bedrooms}
              onChange={(e) => setBedrooms(e.target.value)}
              style={inputStyle}
            />

            <input
              placeholder="Bathrooms"
              value={bathrooms}
              onChange={(e) => setBathrooms(e.target.value)}
              style={inputStyle}
            />
          </div>
        </div>

        <div style={{ marginTop: "50px" }}>
          <h2
            style={{
              color: "#D4AF37",
              marginBottom: "25px",
              fontWeight: "400",
            }}
          >
            Architectural Style
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "20px",
            }}
          >
            <StyleCard
              title="Modern Villa"
              desc="Luxury geometric forms with premium glass facades."
            />

            <StyleCard
              title="Minimalist Pavilion"
              desc="Clean lines and elegant spatial simplicity."
            />

            <StyleCard
              title="Heritage Contemporary"
              desc="Traditional aesthetics blended with modern luxury."
            />
          </div>
        </div>

        {error && (
          <p
            style={{
              color: "#ff6b6b",
              textAlign: "center",
              marginTop: "30px",
            }}
          >
            {error}
          </p>
        )}

        <div
          style={{
            textAlign: "center",
            marginTop: "60px",
          }}
        >
          <button
            onClick={handleGenerate}
            style={{
              background: "#D4AF37",
              color: "#000",
              border: "none",
              padding: "18px 40px",
              borderRadius: "999px",
              fontWeight: "600",
              letterSpacing: "2px",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            Generate Intelligent Design →
          </button>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  background: "#111114",
  color: "#fff",
  border: "1px solid #222228",
  padding: "16px",
  borderRadius: "14px",
  marginBottom: "15px",
  fontSize: "15px",
};

function StyleCard({ title, desc }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(212,175,55,0.15)",
        borderRadius: "18px",
        padding: "25px",
      }}
    >
      <h3
        style={{
          color: "#fff",
          marginBottom: "10px",
        }}
      >
        {title}
      </h3>

      <p
        style={{
          color: "#8A8A93",
          fontSize: "14px",
          lineHeight: "1.6",
        }}
      >
        {desc}
      </p>
    </div>
  );
}