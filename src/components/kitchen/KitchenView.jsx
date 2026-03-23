import React, { useState, useEffect } from "react";
import { useOrderStore } from "../../context/orderStore";
import KitchenOrderCard from "./KitchenOrderCard";

export default function KitchenView() {
  const { orders, newOrderAlert, setOrderStatus, removeOrder, dismissAlert } = useOrderStore();
  const [sort, setSort] = useState("newest");
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    if (newOrderAlert) {
      setFlash(true);
      const t = setTimeout(() => setFlash(false), 2000);
      return () => clearTimeout(t);
    }
  }, [newOrderAlert, orders.length]);

  const sorted = [...orders].sort((a, b) => {
    const ta = new Date(a.placedAt).getTime();
    const tb = new Date(b.placedAt).getTime();
    return sort === "newest" ? tb - ta : ta - tb;
  });

  const preparing = orders.filter((o) => o.status === "preparing").length;
  const served    = orders.filter((o) => o.status === "ready").length;

  return (
    <div style={{ minHeight: "calc(100vh - 41px)", background: "#161616" }}>
      {/* Kitchen header bar */}
      <div
        style={{
          background: flash ? "rgba(201,168,76,0.1)" : "var(--bg-bar)",
          borderBottom: "1px solid var(--border-light)",
          padding: "16px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 41,
          zIndex: 20,
          transition: "background 0.5s",
        }}
      >
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--text-primary)" }}>
            Kitchen Dashboard
          </div>
          <div style={{ fontFamily: "var(--font-ui)", fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>
            Saveur Restaurant &amp; Lounge
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* Live stats */}
          <div style={{ display: "flex", gap: 16 }}>
            <Stat label="Preparing" value={preparing} color="var(--gold)" />
            <Stat label="Served" value={served} color="var(--green)" />
            <Stat label="Total" value={orders.length} color="var(--text-secondary)" />
          </div>

          {/* Sort control */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            style={{ width: "auto", padding: "7px 12px", fontSize: 11, color: "var(--gold)" }}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      {/* Notification banner when new order arrives */}
      {newOrderAlert && (
        <div
          className="fade-in"
          style={{
            background: "rgba(201,168,76,0.12)",
            borderBottom: "1px solid var(--gold-border)",
            padding: "11px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span style={{ fontFamily: "var(--font-ui)", fontSize: 13, color: "var(--gold)", fontWeight: 700 }}>
            🔔 New order received!
          </span>
          <button
            onClick={dismissAlert}
            style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: 18 }}
          >
            ×
          </button>
        </div>
      )}

      {/* Empty state */}
      {orders.length === 0 ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "55vh",
            color: "var(--text-muted)",
            fontFamily: "var(--font-ui)",
            textAlign: "center",
            padding: 40,
          }}
        >
          <div style={{ fontSize: 52, marginBottom: 20 }}>🍽️</div>
          <div style={{ fontSize: 18, marginBottom: 8, color: "var(--text-secondary)" }}>
            No active orders
          </div>
          <div style={{ fontSize: 13 }}>
            Orders placed by customers will appear here in real time
          </div>
        </div>
      ) : (
        <div
          style={{
            padding: 24,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: 16,
            alignContent: "start",
          }}
        >
          {sorted.map((order) => (
            <KitchenOrderCard
              key={order.id}
              order={order}
              onSetStatus={setOrderStatus}
              onRemove={removeOrder}
            />
          ))}
        </div>
      )}

      {/* Archive note at the bottom */}
      {orders.length > 0 && (
        <div
          style={{
            padding: "12px 28px 24px",
            fontFamily: "var(--font-ui)",
            fontSize: 11,
            color: "var(--text-muted)",
            textAlign: "center",
          }}
        >
          Orders are automatically removed when a customer confirms receipt, or you can manually remove served orders above.
        </div>
      )}
    </div>
  );
}

function Stat({ label, value, color }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "var(--font-display)", fontSize: 22, color, fontWeight: 700 }}>
        {value}
      </div>
      <div style={{ fontFamily: "var(--font-ui)", fontSize: 10, color: "var(--text-muted)", letterSpacing: "0.08em" }}>
        {label.toUpperCase()}
      </div>
    </div>
  );
}
