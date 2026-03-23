import React, { useState } from "react";
import { PAYMENT_METHODS, fmt } from "../../data/menu";

export default function PaymentScreen({ cartTotal, onBack, onPlace }) {
  const [method, setMethod] = useState(null);
  const [fields, setFields] = useState({});

  const selected = PAYMENT_METHODS.find((p) => p.id === method);
  const canPlace =
    method &&
    (selected.fields.length === 0 ||
      selected.fields.every((f) => fields[f.key]?.trim()));

  const handlePlace = () => {
    if (canPlace) onPlace(method, selected.label, fields);
  };

  return (
    <div
      className="fade-in"
      style={{
        minHeight: "calc(100vh - 41px)",
        padding: "28px 28px 48px",
        maxWidth: 580,
        margin: "0 auto",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 36 }}>
        <button className="btn-outline" onClick={onBack} style={{ padding: "9px 16px" }}>
          ← Back
        </button>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 28, color: "var(--text-primary)" }}>
          Payment
        </h2>
      </div>

      <p style={{ fontFamily: "var(--font-ui)", fontSize: 12, color: "var(--text-muted)", marginBottom: 22, letterSpacing: "0.06em" }}>
        HOW WOULD YOU LIKE TO PAY?
      </p>

      {/* Payment options */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
        {PAYMENT_METHODS.map((pm) => {
          const active = method === pm.id;
          return (
            <button
              key={pm.id}
              onClick={() => { setMethod(pm.id); setFields({}); }}
              style={{
                background: active ? "rgba(201,168,76,0.07)" : "var(--bg-card)",
                border: `1px solid ${active ? "var(--gold)" : "var(--border)"}`,
                borderRadius: 8,
                padding: "16px 20px",
                cursor: "pointer",
                textAlign: "left",
                display: "flex",
                alignItems: "center",
                gap: 14,
                transition: "all 0.2s",
              }}
            >
              <span style={{ fontSize: 22 }}>{pm.icon}</span>
              <span
                style={{
                  fontFamily: "var(--font-ui)",
                  fontSize: 14,
                  color: active ? "var(--gold)" : "var(--text-primary)",
                  fontWeight: active ? 700 : 400,
                  transition: "color 0.2s",
                }}
              >
                {pm.label}
              </span>
              {active && (
                <span style={{ marginLeft: "auto", color: "var(--gold)", fontSize: 18 }}>✓</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Detail fields */}
      {selected && selected.fields.length > 0 && (
        <div className="card" style={{ padding: 22, marginBottom: 24 }}>
          <p style={{ fontFamily: "var(--font-ui)", fontSize: 11, color: "var(--text-muted)", marginBottom: 16, letterSpacing: "0.1em" }}>
            ENTER YOUR DETAILS
          </p>
          {selected.fields.map((f) => (
            <input
              key={f.key}
              placeholder={f.placeholder}
              value={fields[f.key] || ""}
              onChange={(e) => setFields((prev) => ({ ...prev, [f.key]: e.target.value }))}
              style={{ marginBottom: 10 }}
            />
          ))}
        </div>
      )}

      {/* Cash note */}
      {selected?.id === "cash" && (
        <div
          style={{
            background: "rgba(201,168,76,0.05)",
            border: "1px solid var(--gold-border)",
            borderRadius: 6,
            padding: 16,
            marginBottom: 24,
            fontFamily: "var(--font-ui)",
            fontSize: 13,
            color: "var(--text-secondary)",
            lineHeight: 1.6,
          }}
        >
          A member of our staff will come to your table to collect payment after your order is ready.
        </div>
      )}

      <hr className="divider" />

      {/* Total row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <span style={{ fontFamily: "var(--font-display)", color: "var(--text-secondary)", fontSize: 18 }}>
          Total Due
        </span>
        <span style={{ fontFamily: "var(--font-display)", fontSize: 26, color: "var(--gold)", fontWeight: 700 }}>
          {fmt(cartTotal)}
        </span>
      </div>

      <button
        className="btn-gold"
        disabled={!canPlace}
        onClick={handlePlace}
        style={{ width: "100%", padding: 18, fontSize: 13 }}
      >
        Place Order
      </button>
    </div>
  );
}
