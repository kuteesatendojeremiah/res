import React, { useState } from "react";
import { fmt } from "../../data/menu";

export default function SuccessScreen({ order, onOrderMore, onConfirmReceived }) {
  const [confirming, setConfirming] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  if (!order) return null;

  const prepTime = order.items ? Math.max(...order.items.map((i) => i.prep)) : 0;

  const handleConfirm = () => {
    setConfirmed(true);
    onConfirmReceived(order.id);
    // Brief delay then go back to entry / order more
    setTimeout(() => {
      onOrderMore();
    }, 2200);
  };

  return (
    <div
      className="slide-up"
      style={{
        minHeight: "calc(100vh - 41px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 40,
        textAlign: "center",
        background: "radial-gradient(ellipse at 50% 35%, #1c1c0e 0%, var(--bg-base) 68%)",
      }}
    >
      {confirmed ? (
        // Confirmed received state
        <div className="fade-in">
          <div style={{ fontSize: 64, marginBottom: 24 }}>🙏</div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 28, color: "var(--text-primary)", marginBottom: 10 }}>
            Thank You!
          </div>
          <div style={{ fontFamily: "var(--font-ui)", fontSize: 14, color: "var(--text-secondary)" }}>
            Enjoy your meal. Returning to menu...
          </div>
        </div>
      ) : (
        <>
          {/* Success icon */}
          <div style={{ fontSize: 64, marginBottom: 24 }}>✨</div>

          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 36,
              color: "var(--text-primary)",
              marginBottom: 8,
            }}
          >
            Order Placed!
          </div>
          <div
            style={{
              fontFamily: "var(--font-ui)",
              fontSize: 14,
              color: "var(--text-secondary)",
              marginBottom: 40,
            }}
          >
            Our kitchen has received your order
          </div>

          {/* Order details card */}
          <div
            className="card"
            style={{
              padding: 28,
              maxWidth: 360,
              width: "100%",
              marginBottom: 32,
              borderColor: "var(--gold-border)",
            }}
          >
            <Row label="Order Number" value={order.id} valueStyle={{ color: "var(--gold)" }} />
            <Row label="Table" value={`Table ${order.table}`} />
            <Row label="Payment" value={order.payment} />
            <Row label="Total" value={fmt(order.total)} />

            <hr className="divider" />

            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-ui)", fontSize: 11, color: "var(--text-muted)", marginBottom: 6, letterSpacing: "0.08em" }}>
                ESTIMATED READY IN
              </div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 32, color: "var(--gold)" }}>
                ~{prepTime} mins
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12, width: "100%", maxWidth: 360 }}>
            {/* PRIMARY: confirm received — this triggers kitchen deletion */}
            <button
              className="btn-gold"
              onClick={() => setConfirming(true)}
              style={{ padding: "16px", fontSize: 13, width: "100%" }}
            >
              ✓ I've Received My Order
            </button>

            <button
              className="btn-outline"
              onClick={onOrderMore}
              style={{ padding: "14px", width: "100%" }}
            >
              Order More Items
            </button>
          </div>

          {/* Confirm received modal/overlay */}
          {confirming && (
            <div
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0,0,0,0.75)",
                zIndex: 200,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 24,
              }}
              onClick={() => setConfirming(false)}
            >
              <div
                className="card fade-in"
                onClick={(e) => e.stopPropagation()}
                style={{
                  padding: 32,
                  maxWidth: 380,
                  width: "100%",
                  borderColor: "var(--gold-border)",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: 44, marginBottom: 20 }}>🍽️</div>
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 22,
                    color: "var(--text-primary)",
                    marginBottom: 10,
                  }}
                >
                  Confirm Receipt
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-ui)",
                    fontSize: 13,
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                    marginBottom: 28,
                  }}
                >
                  Please confirm that all items from order <strong style={{ color: "var(--gold)" }}>{order.id}</strong> have been delivered to your table.
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button
                    className="btn-ghost"
                    onClick={() => setConfirming(false)}
                    style={{ flex: 1, padding: "12px" }}
                  >
                    Not Yet
                  </button>
                  <button
                    className="btn-gold"
                    onClick={handleConfirm}
                    style={{ flex: 2, padding: "12px", fontSize: 12 }}
                  >
                    Yes, All Received ✓
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function Row({ label, value, valueStyle = {} }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
      <span style={{ fontFamily: "var(--font-ui)", fontSize: 12, color: "var(--text-muted)" }}>
        {label}
      </span>
      <span
        style={{
          fontFamily: "var(--font-ui)",
          fontWeight: 700,
          fontSize: 13,
          color: "var(--text-primary)",
          ...valueStyle,
        }}
      >
        {value}
      </span>
    </div>
  );
}
