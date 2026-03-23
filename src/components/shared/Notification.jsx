import React, { useEffect, useState } from "react";

export default function Notification({ message, visible, type = "gold" }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (visible) {
      setShow(true);
    } else {
      const t = setTimeout(() => setShow(false), 300);
      return () => clearTimeout(t);
    }
  }, [visible]);

  if (!show) return null;

  const colors = {
    gold: { bg: "var(--gold)", text: "#1a1208" },
    green: { bg: "#4a9a4a", text: "#fff" },
    red: { bg: "#b84444", text: "#fff" },
  };
  const c = colors[type] || colors.gold;

  return (
    <div
      className="slide-right"
      style={{
        position: "fixed",
        top: 56,
        right: 20,
        background: c.bg,
        color: c.text,
        padding: "13px 22px",
        borderRadius: 6,
        fontFamily: "var(--font-ui)",
        fontWeight: 700,
        fontSize: 13,
        zIndex: 999,
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        maxWidth: 320,
        lineHeight: 1.4,
      }}
    >
      {message}
    </div>
  );
}
