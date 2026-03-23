import React, { useState } from "react";
import { fmt } from "../../data/menu";

export default function KitchenOrderCard({ order, onSetStatus, onRemove }) {
  const [removing, setRemoving] = useState(false);
  const isServed = order.status === "ready";

  const timeStr = new Date(order.placedAt).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const handleRemove = () => setRemoving(true);
  const confirmRemove = () => onRemove(order.id);

  return (
    <>
      <div
        className={`card fade-in ${isServed ? "card-served" : "card-active"}`}
        style={{ padding: 22, display: "flex", flexDirection: "column", gap: 0, transition: "all 0.35s" }}
      >
        {/* Order header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "var(--text-primary)", marginBottom: 2 }}>
              Table {order.table}
            </div>
            <div style={{ fontFamily: "var(--font-ui)", fontSize: 11, color: "var(--text-muted)" }}>
              {timeStr} · {order.id}
            </div>
          </div>
          <span className={isServed ? "tag-green" : "tag-gold"}>
            {isServed ? "✓ Served" : "⏳ Preparing"}
          </span>
        </div>

        <hr className="divider" style={{ margin: "0 0 14px" }} />

        {/* Items list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
          {order.items.map((item) => (
            <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: "var(--font-ui)", fontSize: 13, color: "var(--text-secondary)" }}>
                {item.emoji} {item.name}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-ui)",
                  fontWeight: 700,
                  fontSize: 12,
                  color: "var(--text-primary)",
                  background: "var(--bg-elevated)",
                  borderRadius: 3,
                  padding: "2px 8px",
                }}
              >
                ×{item.qty}
              </span>
            </div>
          ))}
        </div>

        <hr className="divider" style={{ margin: "0 0 14px" }} />

        {/* Footer: payment + total */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ fontFamily: "var(--font-ui)", fontSize: 11, color: "var(--text-muted)" }}>
            Payment:{" "}
            <span style={{ color: "var(--text-secondary)" }}>{order.payment}</span>
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 16, color: "var(--gold)" }}>
            {fmt(order.total)}
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: "flex", gap: 8 }}>
          {!isServed ? (
            <button
              className="btn-gold"
              onClick={() => onSetStatus(order.id, "ready")}
              style={{ flex: 1, padding: "11px" }}
            >
              Mark as Served ✓
            </button>
          ) : (
            <>
              <button
                className="btn-ghost"
                onClick={() => onSetStatus(order.id, "preparing")}
                style={{ flex: 1, padding: "11px", fontSize: 11 }}
              >
                Reopen
              </button>
              <button
                className="btn-danger"
                onClick={handleRemove}
                style={{ flex: 1, padding: "11px" }}
              >
                Remove Order
              </button>
            </>
          )}
        </div>
      </div>

      {/* Confirm-remove dialog */}
      {removing && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.72)",
            zIndex: 200,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
          }}
          onClick={() => setRemoving(false)}
        >
          <div
            className="card fade-in"
            onClick={(e) => e.stopPropagation()}
            style={{ padding: 32, maxWidth: 360, width: "100%", textAlign: "center" }}
          >
            <div style={{ fontSize: 36, marginBottom: 16 }}>🗑️</div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "var(--text-primary)", marginBottom: 10 }}>
              Remove Order?
            </div>
            <div style={{ fontFamily: "var(--font-ui)", fontSize: 13, color: "var(--text-secondary)", marginBottom: 28, lineHeight: 1.6 }}>
              This will permanently remove order <strong style={{ color: "var(--gold)" }}>{order.id}</strong> from the kitchen dashboard.
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn-ghost" onClick={() => setRemoving(false)} style={{ flex: 1, padding: "12px" }}>
                Cancel
              </button>
              <button className="btn-danger" onClick={confirmRemove} style={{ flex: 1, padding: "12px", fontSize: 12 }}>
                Yes, Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
