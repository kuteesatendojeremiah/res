import React, { useState } from "react";
import "./styles/global.css";
import TopBar from "./components/shared/TopBar";
import Notification from "./components/shared/Notification";
import CustomerView from "./components/customer/CustomerView";
import KitchenView from "./components/kitchen/KitchenView";
import { useOrderStore } from "./context/orderStore";

export default function App() {
  const [view, setView] = useState("customer");
  const { newOrderAlert } = useOrderStore();

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-base)" }}>
      <TopBar view={view} setView={setView} />

      <Notification
        message="🔔 New order received — check the kitchen!"
        visible={newOrderAlert && view === "customer"}
        type="gold"
      />

      {view === "customer" ? <CustomerView /> : <KitchenView />}
    </div>
  );
}
