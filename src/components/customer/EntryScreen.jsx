import React from "react";

export default function EntryScreen({ tableNumber, onStart }) {
  return (
    <div
      className="fade-in"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "calc(100vh - 41px)",
        padding: 40,
        textAlign: "center",
        background: "radial-gradient(ellipse at 50% 40%, #24200f 0%, var(--bg-base) 68%)",
      }}
    >
      {/* Decorative top line */}
      <div
        style={{
          width: 1,
          height: 60,
          background: "linear-gradient(to bottom, transparent, var(--gold-border))",
          marginBottom: 32,
        }}
      />

      {/* Eyebrow */}
      <div
        style={{
          fontFamily: "var(--font-ui)",
          fontSize: 11,
          letterSpacing: "0.45em",
          color: "var(--gold)",
          textTransform: "uppercase",
          marginBottom: 20,
        }}
      >
        — Fine Dining —
      </div>

      {/* Logo */}
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 68,
          fontWeight: 700,
          color: "var(--text-primary)",
          lineHeight: 1,
          marginBottom: 6,
          letterSpacing: "-0.01em",
        }}
      >
        Saveur
      </div>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 16,
          fontStyle: "italic",
          color: "var(--text-secondary)",
          marginBottom: 40,
        }}
      >
        Restaurant &amp; Lounge
      </div>

      {/* Gold divider */}
      <div
        style={{
          width: 80,
          height: 1,
          background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
          marginBottom: 40,
        }}
      />

      {/* Table badge */}
      <div
        style={{
          background: "rgba(201,168,76,0.07)",
          border: "1px solid var(--gold-border)",
          borderRadius: 4,
          padding: "9px 28px",
          marginBottom: 52,
          display: "inline-block",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-ui)",
            fontSize: 12,
            color: "var(--gold)",
            letterSpacing: "0.2em",
            fontWeight: 700,
          }}
        >
          TABLE {tableNumber}
        </span>
      </div>

      {/* CTA */}
      <button
        className="btn-gold slide-up"
        onClick={onStart}
        style={{ padding: "20px 64px", fontSize: 14, borderRadius: 4, marginBottom: 20 }}
      >
        Tap to Start Ordering
      </button>

      <p
        style={{
          fontFamily: "var(--font-ui)",
          fontSize: 11,
          color: "var(--text-muted)",
          letterSpacing: "0.05em",
        }}
      >
        Touch the button above to browse our menu
      </p>

      {/* Decorative bottom line */}
      <div
        style={{
          width: 1,
          height: 60,
          background: "linear-gradient(to top, transparent, var(--gold-border))",
          marginTop: 40,
        }}
      />
    </div>
  );
}
