import React from "react";
import { fmt } from "../../data/menu";
import QtyControl from "../shared/QtyControl";

export default function CartDrawer({ cartItems, cartTotal, maxPrepTime, onAdjust, onClose, onCheckout }) {
  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.65)",
          zIndex: 50,
          animation: "fadeIn 0.2s ease",
        }}
      />

      {/* Panel */}
      <div
        className="slide-right"
        style={{
          position: "fixed",
          top: 41,
          right: 0,
          bottom: 0,
          width: "min(440px, 94vw)",
          background: "#1e1e1e",
          borderLeft: "1px solid var(--border)",
          zIndex: 51,
          display: "flex",
          flexDirection: "column",
          overflowY: "auto",
        }}
      >
        {/* Drawer header */}
        <div
          style={{
            padding: "22px 24px 16px",
            borderBottom: "1px solid var(--border-light)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "sticky",
            top: 0,
            background: "#1e1e1e",
            zIndex: 2,
          }}
        >
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "var(--text-primary)" }}>
            Cart
          </h3>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              color: "var(--text-muted)",
              fontSize: 22,
              cursor: "pointer",
              lineHeight: 1,
              padding: "4px 8px",
            }}
          >
            ×
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, padding: "16px 24px", overflowY: "auto" }}>
          {cartItems.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "60px 0",
                color: "var(--text-muted)",
                fontFamily: "var(--font-ui)",
              }}
            >
              <div style={{ fontSize: 40, marginBottom: 16 }}>🛒</div>
              <div>No items yet</div>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="card"
                  style={{ padding: "13px 16px", display: "flex", alignItems: "center", gap: 12 }}
                >
                  <span style={{ fontSize: 22 }}>{item.emoji}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: 13, color: "var(--text-primary)" }}>
                      {item.name}
                    </div>
                    <div style={{ fontFamily: "var(--font-ui)", fontSize: 11, color: "var(--gold)" }}>
                      {fmt(item.price)}
                    </div>
                  </div>
                  <QtyControl
                    qty={item.qty}
                    onIncrease={() => onAdjust(item.id, 1)}
                    onDecrease={() => onAdjust(item.id, -1)}
                    size="sm"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div
            style={{
              padding: "20px 24px",
              borderTop: "1px solid var(--border)",
              background: "#1e1e1e",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontFamily: "var(--font-ui)", fontSize: 12, color: "var(--text-muted)" }}>
                Est. wait
              </span>
              <span style={{ fontFamily: "var(--font-ui)", fontSize: 12, color: "var(--gold)" }}>
                ~{maxPrepTime} mins
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
              <span style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "var(--text-primary)" }}>
                Total
              </span>
              <span style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "var(--gold)", fontWeight: 700 }}>
                {fmt(cartTotal)}
              </span>
            </div>
            <button
              className="btn-gold"
              onClick={onCheckout}
              style={{ width: "100%", padding: "14px", fontSize: 12 }}
            >
              Review Order →
            </button>
          </div>
        )}
      </div>
    </>
  );
}
