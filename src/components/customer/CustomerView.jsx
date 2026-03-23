import React from "react";
import { useCartStore } from "../../context/cartStore";
import { useOrderStore } from "../../context/orderStore";
import EntryScreen from "./EntryScreen";
import MenuScreen from "./MenuScreen";
import CartScreen from "./CartScreen";
import PaymentScreen from "./PaymentScreen";
import SuccessScreen from "./SuccessScreen";
import CartDrawer from "./CartDrawer";

const TABLE_NUMBER = 3;

export default function CustomerView() {
  const {
    cart, screen, activeCategory, cartOpen, lastOrder,
    setScreen, setCategory, setCartOpen, adjustItem, clearCart, setLastOrder,
    getCartItems, getCartCount, getCartTotal, getMaxPrepTime,
  } = useCartStore();

  const { placeOrder, confirmReceived } = useOrderStore();

  const cartItems   = getCartItems();
  const cartCount   = getCartCount();
  const cartTotal   = getCartTotal();
  const maxPrepTime = getMaxPrepTime();

  const go = (s) => setScreen(s);

  const handlePlaceOrder = (methodId, methodLabel) => {
    const order = placeOrder({
      items: cartItems,
      total: cartTotal,
      payment: methodLabel,
      table: TABLE_NUMBER,
    });
    setLastOrder(order);
    clearCart();
    go("success");
  };

  const handleConfirmReceived = (orderId) => {
    confirmReceived(orderId);
  };

  const handleOrderMore = () => {
    go("menu");
  };

  return (
    <>
      {screen === "entry" && (
        <EntryScreen tableNumber={TABLE_NUMBER} onStart={() => go("menu")} />
      )}

      {screen === "menu" && (
        <MenuScreen
          activeCategory={activeCategory}
          setCategory={setCategory}
          cart={cart}
          onAdjust={adjustItem}
          cartCount={cartCount}
          cartTotal={cartTotal}
          onOpenCart={() => setCartOpen(true)}
          onViewOrder={() => go("cart")}
        />
      )}

      {screen === "cart" && (
        <CartScreen
          cartItems={cartItems}
          cartTotal={cartTotal}
          maxPrepTime={maxPrepTime}
          onAdjust={adjustItem}
          onBack={() => go("menu")}
          onCheckout={() => go("payment")}
        />
      )}

      {screen === "payment" && (
        <PaymentScreen
          cartTotal={cartTotal}
          onBack={() => go("cart")}
          onPlace={handlePlaceOrder}
        />
      )}

      {screen === "success" && (
        <SuccessScreen
          order={lastOrder}
          onOrderMore={handleOrderMore}
          onConfirmReceived={handleConfirmReceived}
        />
      )}

      {/* Cart slide-in drawer (from menu screen) */}
      {cartOpen && screen === "menu" && (
        <CartDrawer
          cartItems={cartItems}
          cartTotal={cartTotal}
          maxPrepTime={maxPrepTime}
          onAdjust={adjustItem}
          onClose={() => setCartOpen(false)}
          onCheckout={() => { setCartOpen(false); go("cart"); }}
        />
      )}
    </>
  );
}
