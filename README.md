# Saveur — Restaurant Tablet Ordering System

A dual-interface restaurant management app built with React + Zustand.

---

## Project Structure

```
saveur-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── customer/
│   │   │   ├── CustomerView.jsx      # Orchestrator for all customer screens
│   │   │   ├── EntryScreen.jsx       # Welcome / tap to start
│   │   │   ├── MenuScreen.jsx        # Full menu with category tabs
│   │   │   ├── MenuCard.jsx          # Individual menu item card
│   │   │   ├── CartDrawer.jsx        # Slide-in cart panel from menu
│   │   │   ├── CartScreen.jsx        # Full cart / order summary page
│   │   │   ├── PaymentScreen.jsx     # Payment method selection
│   │   │   └── SuccessScreen.jsx     # Order placed + confirm receipt
│   │   ├── kitchen/
│   │   │   ├── KitchenView.jsx       # Kitchen dashboard
│   │   │   └── KitchenOrderCard.jsx  # Individual order card
│   │   └── shared/
│   │       ├── TopBar.jsx            # Dev view switcher
│   │       ├── Notification.jsx      # Toast notification
│   │       └── QtyControl.jsx        # Reusable +/- quantity control
│   ├── context/
│   │   ├── orderStore.js             # Zustand: shared order state (both views)
│   │   └── cartStore.js              # Zustand: customer cart + screen state
│   ├── data/
│   │   └── menu.js                   # Menu items, payment methods, helpers
│   ├── styles/
│   │   └── global.css                # Design system: tokens, buttons, animations
│   ├── App.jsx
│   └── index.js
├── package.json
└── README.md
```

---

## Getting Started

```bash
cd saveur-app
npm install
npm start
```

The app opens at **http://localhost:3000**

---

## How It Works

### Customer Flow
1. **Entry Screen** — Shows restaurant name and Table number. Tap to start.
2. **Menu Screen** — Browse by category (Starters, Mains, Drinks, Desserts). Add items to cart.
3. **Cart Drawer** — Slide-in panel accessible from the menu. Adjust quantities.
4. **Cart Screen** — Full order summary with estimated wait time and total.
5. **Payment Screen** — Choose Card, MTN MoMo, Airtel Money, or Cash.
6. **Success Screen** — Shows order number and estimated ready time.

### Order Deletion Flow (Key Feature)
Orders are removed from the kitchen dashboard in **two ways**:

**1. Customer confirms receipt (primary)**
- On the Success Screen, the customer taps **"I've Received My Order"**
- A confirmation dialog appears asking them to confirm all items arrived
- On confirmation → order is instantly removed from the kitchen dashboard
- The order is archived internally (not lost, just off the live dashboard)

**2. Kitchen manually removes (secondary)**
- Kitchen staff can mark an order as **"Served"**
- A **"Remove Order"** button then appears on the card
- Tapping it shows a confirmation dialog before deleting

### Kitchen Flow
- All incoming orders appear as cards in real time (shared Zustand store)
- Orders can be sorted **Newest First** or **Oldest First**
- A gold flash + alert banner fires whenever a new order comes in
- Live stats show: Preparing / Served / Total counts

---

## State Management

| Store | Purpose |
|-------|---------|
| `orderStore.js` | Shared between customer & kitchen. Holds `orders[]`, `archivedOrders[]`, alert state. |
| `cartStore.js` | Customer-only. Holds cart items, current screen, active category, drawer state. |

Both use **Zustand** — no Context Provider boilerplate needed.

---

## Design System

All design tokens live in `src/styles/global.css` as CSS variables:

- `--gold`, `--gold-dim`, `--gold-border` — primary accent colour
- `--bg-base`, `--bg-card`, `--bg-elevated`, `--bg-bar` — background layers
- `--font-display` — Playfair Display (headings)
- `--font-ui` — Lato (interface text)

---

## Payment Methods

| Method | Details |
|--------|---------|
| Credit / Debit Card | Card number, expiry, CVV |
| MTN Mobile Money | Registered MoMo phone number |
| Airtel Money | Registered Airtel phone number |
| Pay with Cash | Staff collects at table — no fields required |

---

## Extending the App

- **Real backend**: Replace Zustand with WebSocket events (e.g. Socket.io) so the customer tablet and kitchen screen can run on separate devices.
- **Multiple tables**: Pass `tableNumber` as a prop or URL param to `CustomerView`.
- **Printer support**: Add a print stylesheet triggered when kitchen marks an order as received.
- **Order history**: `archivedOrders[]` in `orderStore` is already populated — build a history screen that reads from it.
