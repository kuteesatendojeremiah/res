import React from "react";
import { fmt } from "../../data/menu";
import QtyControl from "../shared/QtyControl";

export default function CartScreen({ cartItems, cartTotal, maxPrepTime, onAdjust, onBack, onCheckout }) {
  return (
    <div
      className="fade-in"
      style={{
        minHeight: "calc(100vh - 41px)",
        padding: "28px 28px 40px",
        maxWidth: 660,
        margin: "0 auto",
      }}
    >
      {/* Page header */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 32 }}>
        <button className="btn-outline" onClick={onBack} style={{ padding: "9px 16px" }}>
          ← Menu
        </button>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, color: "var(--text-primary)" }}>
          Your Order
        </h2>
      </div>

      {cartItems.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 0", color: "var(--text-muted)", fontFamily: "var(--font-ui)" }}>
          <div style={{ fontSize: 48, marginBottom: 20 }}>🍽️</div>
          <div style={{ fontSize: 16, marginBottom: 8 }}>Your cart is empty</div>
          <button className="btn-outline" onClick={onBack} style={{ padding: "10px 24px", marginTop: 16 }}>
            Browse Menu
          </button>
        </div>
      ) : (
        <>
          {/* Line items */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="card"
                style={{
                  padding: "16px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                <span style={{ fontSize: 26 }}>{item.emoji}</span>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 15, color: "var(--text-primary)", marginBottom: 3 }}>
                    {item.name}
                  </div>
                  <div style={{ fontFamily: "var(--font-ui)", fontSize: 12, color: "var(--gold)" }}>
                    {fmt(item.price)} each
                  </div>
                </div>

                <QtyControl
                  qty={item.qty}
                  onIncrease={() => onAdjust(item.id, 1)}
                  onDecrease={() => onAdjust(item.id, -1)}
                  size="sm"
                />

                <div
                  style={{
                    fontFamily: "var(--font-ui)",
                    fontWeight: 700,
                    fontSize: 14,
                    color: "var(--text-primary)",
                    minWidth: 90,
                    textAlign: "right",
                  }}
                >
                  {fmt(item.price * item.qty)}
                </div>
              </div>
            ))}
          </div>

          <hr className="divider" />

          {/* Summary */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 32 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "var(--font-ui)" }}>
              <span style={{ color: "var(--text-muted)", fontSize: 13 }}>Estimated wait time</span>
              <span style={{ color: "var(--gold)", fontSize: 13, fontWeight: 700 }}>~{maxPrepTime} minutes</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "var(--text-primary)" }}>
                Total
              </span>
              <span style={{ fontFamily: "var(--font-display)", fontSize: 26, color: "var(--gold)", fontWeight: 700 }}>
                {fmt(cartTotal)}
              </span>
            </div>
          </div>

          <button className="btn-gold" onClick={onCheckout} style={{ width: "100%", padding: 18, fontSize: 13 }}>
            Proceed to Payment →
          </button>
        </>
      )}
    </div>
  );
}
