import React from "react";

export default function QtyControl({ qty, onIncrease, onDecrease, size = "md" }) {
  const s = size === "sm" ? 26 : 32;
  const fontSize = size === "sm" ? 16 : 18;

  const btnStyle = {
    width: s,
    height: s,
    borderRadius: "50%",
    background: "var(--gold-dim)",
    border: "1px solid var(--gold-border)",
    color: "var(--gold)",
    cursor: "pointer",
    fontSize,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    lineHeight: 1,
    transition: "all 0.15s",
    flexShrink: 0,
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <button style={btnStyle} onClick={onDecrease}>−</button>
      <span
        style={{
          fontFamily: "var(--font-ui)",
          fontWeight: 700,
          fontSize: size === "sm" ? 13 : 15,
          color: "var(--text-primary)",
          minWidth: 18,
          textAlign: "center",
        }}
      >
        {qty}
      </span>
      <button style={btnStyle} onClick={onIncrease}>+</button>
    </div>
  );
}
