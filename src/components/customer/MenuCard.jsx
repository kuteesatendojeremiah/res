import React, { useState } from "react";
import { fmt } from "../../data/menu";
import QtyControl from "../shared/QtyControl";

export default function MenuCard({ item, qty, onAdjust }) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAdjust(1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 600);
  };

  return (
    <div
      className={`card fade-in ${qty > 0 ? "card-active" : ""}`}
      style={{
        padding: 20,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        transition: "border-color 0.25s",
      }}
    >
      {/* Top row: emoji + prep time */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{ fontSize: 34 }}>{item.emoji}</span>
        <span
          style={{
            fontFamily: "var(--font-ui)",
            fontSize: 11,
            color: "var(--text-muted)",
            letterSpacing: "0.04em",
            paddingTop: 4,
          }}
        >
          ~{item.prep} mins
        </span>
      </div>

      {/* Name + description */}
      <div>
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 16,
            color: "var(--text-primary)",
            marginBottom: 6,
          }}
        >
          {item.name}
        </div>
        <div
          style={{
            fontFamily: "var(--font-ui)",
            fontSize: 12,
            color: "var(--text-secondary)",
            lineHeight: 1.55,
          }}
        >
          {item.description}
        </div>
      </div>

      {/* Price + control */}
      <div
        style={{
          marginTop: "auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-ui)",
            fontWeight: 700,
            fontSize: 15,
            color: "var(--gold)",
          }}
        >
          {fmt(item.price)}
        </div>

        {qty === 0 ? (
          <button
            className={`btn-gold ${justAdded ? "pulse-once" : ""}`}
            onClick={handleAdd}
            style={{ padding: "8px 18px" }}
          >
            + Add
          </button>
        ) : (
          <QtyControl
            qty={qty}
            onIncrease={() => onAdjust(1)}
            onDecrease={() => onAdjust(-1)}
          />
        )}
      </div>
    </div>
  );
}
