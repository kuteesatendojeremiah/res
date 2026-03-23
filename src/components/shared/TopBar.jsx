import React from "react";

export default function TopBar({ view, setView }) {
  return (
    <div
      style={{
        background: "#0a0a0a",
        borderBottom: "1px solid #222",
        padding: "7px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-ui)",
          fontSize: 10,
          letterSpacing: "0.2em",
          color: "#444",
          textTransform: "uppercase",
        }}
      >
        Saveur — Dev Mode
      </span>
      <div style={{ display: "flex", gap: 6 }}>
        {["customer", "kitchen"].map((v) => (
          <button
            key={v}
            className="btn-outline"
            onClick={() => setView(v)}
            style={{
              padding: "5px 14px",
              fontSize: 10,
              opacity: view === v ? 1 : 0.45,
              borderColor: view === v ? "var(--gold)" : "var(--border)",
            }}
          >
            {v === "customer" ? "Customer View" : "Kitchen View"}
          </button>
        ))}
      </div>
    </div>
  );
}
