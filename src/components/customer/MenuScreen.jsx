import React from "react";
import { MENU } from "../../data/menu";
import { fmt } from "../../data/menu";
import MenuCard from "./MenuCard";

const CATEGORIES = Object.keys(MENU);

export default function MenuScreen({
  activeCategory,
  setCategory,
  cart,
  onAdjust,
  cartCount,
  cartTotal,
  onOpenCart,
  onViewOrder,
}) {
  return (
    <div style={{ minHeight: "calc(100vh - 41px)", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div
        style={{
          background: "var(--bg-bar)",
          borderBottom: "1px solid var(--border-light)",
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 41,
          zIndex: 30,
        }}
      >
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--text-primary)" }}>
            Saveur
          </div>
          <div style={{ fontFamily: "var(--font-ui)", fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.12em" }}>
            TABLE 3
          </div>
        </div>

        {/* Cart button */}
        <button
          onClick={onOpenCart}
          style={{
            background: cartCount > 0 ? "var(--gold-dim)" : "rgba(255,255,255,0.04)",
            border: `1px solid ${cartCount > 0 ? "var(--gold-border)" : "var(--border)"}`,
            borderRadius: 6,
            padding: "10px 18px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
            color: cartCount > 0 ? "var(--gold)" : "var(--text-muted)",
            fontFamily: "var(--font-ui)",
            fontSize: 13,
            fontWeight: 700,
            transition: "all 0.2s",
          }}
        >
          <span style={{ fontSize: 16 }}>🛒</span>
          {cartCount > 0 && (
            <span
              style={{
                background: "var(--gold)",
                color: "#1a1208",
                borderRadius: "50%",
                width: 20,
                height: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                fontWeight: 900,
              }}
            >
              {cartCount}
            </span>
          )}
          <span>Cart</span>
        </button>
      </div>

      {/* Category tabs */}
      <div
        className="scroll-hide"
        style={{
          background: "#161616",
          borderBottom: "1px solid var(--border-light)",
          padding: "0 24px",
          display: "flex",
          gap: 0,
          overflowX: "auto",
          position: "sticky",
          top: 87,
          zIndex: 29,
        }}
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              padding: "14px 22px",
              background: "none",
              border: "none",
              borderBottom: `2px solid ${activeCategory === cat ? "var(--gold)" : "transparent"}`,
              color: activeCategory === cat ? "var(--gold)" : "var(--text-muted)",
              fontFamily: "var(--font-ui)",
              fontWeight: 700,
              fontSize: 11,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "all 0.2s",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu grid */}
      <div
        style={{
          flex: 1,
          padding: "24px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))",
          gap: 16,
          alignContent: "start",
        }}
      >
        {MENU[activeCategory].map((item) => (
          <MenuCard
            key={item.id}
            item={item}
            qty={cart[item.id] || 0}
            onAdjust={(delta) => onAdjust(item.id, delta)}
          />
        ))}
      </div>

      {/* Sticky bottom bar when cart has items */}
      {cartCount > 0 && (
        <div
          style={{
            position: "sticky",
            bottom: 0,
            background: "#111",
            borderTop: "1px solid var(--border-light)",
            padding: "14px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ fontFamily: "var(--font-ui)", fontSize: 13, color: "var(--text-secondary)" }}>
            {cartCount} item{cartCount !== 1 ? "s" : ""} ·{" "}
            <span style={{ color: "var(--gold)", fontWeight: 700 }}>{fmt(cartTotal)}</span>
          </div>
          <button className="btn-gold" onClick={onViewOrder} style={{ padding: "12px 28px" }}>
            View Order →
          </button>
        </div>
      )}
    </div>
  );
}
