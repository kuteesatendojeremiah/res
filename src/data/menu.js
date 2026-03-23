export const MENU = {
  Starters: [
    { id: 1, name: "Grilled Prawns", description: "Tiger prawns with garlic butter, lemon zest & fresh herbs", price: 28000, prep: 12, emoji: "🍤" },
    { id: 2, name: "Bruschetta Trio", description: "Tomato & basil, mushroom truffle, roasted pepper on artisan bread", price: 18000, prep: 8, emoji: "🥖" },
    { id: 3, name: "Soup du Jour", description: "Chef's daily creation with freshly baked bread roll", price: 15000, prep: 10, emoji: "🍲" },
    { id: 4, name: "Beef Carpaccio", description: "Thinly sliced beef with capers, parmesan & truffle oil", price: 32000, prep: 6, emoji: "🥩" },
  ],
  Mains: [
    { id: 5, name: "Grilled Nile Perch", description: "Fresh lake perch, herb butter, roasted vegetables & mashed potato", price: 45000, prep: 20, emoji: "🐟" },
    { id: 6, name: "Beef Tenderloin", description: "220g grass-fed tenderloin, red wine jus, truffle fries & greens", price: 75000, prep: 25, emoji: "🥩" },
    { id: 7, name: "Roasted Chicken", description: "Free-range half chicken, jerk spice, plantain & peri-peri sauce", price: 42000, prep: 22, emoji: "🍗" },
    { id: 8, name: "Pasta Primavera", description: "House-made tagliatelle, garden vegetables, light cream & parmesan", price: 35000, prep: 15, emoji: "🍝" },
    { id: 9, name: "Lamb Chops", description: "Three French-trimmed chops, rosemary jus, ratatouille & polenta", price: 68000, prep: 28, emoji: "🍖" },
  ],
  Drinks: [
    { id: 10, name: "Fresh Juice", description: "Seasonal tropical blend — passion fruit, mango & ginger", price: 12000, prep: 3, emoji: "🧃" },
    { id: 11, name: "Sparkling Water", description: "500ml chilled imported sparkling mineral water", price: 8000, prep: 1, emoji: "💧" },
    { id: 12, name: "House Red Wine", description: "Glass of Stellenbosch Cabernet Sauvignon, South Africa", price: 22000, prep: 2, emoji: "🍷" },
    { id: 13, name: "Craft Mocktail", description: "Hibiscus, citrus, ginger beer & fresh mint — non-alcoholic", price: 16000, prep: 5, emoji: "🍹" },
  ],
  Desserts: [
    { id: 14, name: "Chocolate Lava Cake", description: "Warm dark chocolate fondant, vanilla bean ice cream & berry coulis", price: 22000, prep: 12, emoji: "🍫" },
    { id: 15, name: "Crème Brûlée", description: "Classic French custard with caramelised sugar & fresh berries", price: 18000, prep: 8, emoji: "🍮" },
    { id: 16, name: "Mango Sorbet", description: "Three scoops of house-made Ugandan mango sorbet", price: 14000, prep: 4, emoji: "🍨" },
  ],
};

export const PAYMENT_METHODS = [
  {
    id: "card",
    label: "Credit / Debit Card",
    icon: "💳",
    fields: [
      { key: "number", placeholder: "Card number" },
      { key: "expiry", placeholder: "MM/YY" },
      { key: "cvv", placeholder: "CVV" },
    ],
  },
  {
    id: "mtn",
    label: "MTN Mobile Money",
    icon: "📱",
    fields: [{ key: "phone", placeholder: "MTN MoMo phone number" }],
  },
  {
    id: "airtel",
    label: "Airtel Money",
    icon: "📲",
    fields: [{ key: "phone", placeholder: "Airtel Money phone number" }],
  },
  {
    id: "cash",
    label: "Pay with Cash",
    icon: "💵",
    fields: [],
  },
];

export const ALL_ITEMS = Object.values(MENU).flat();

export const fmt = (n) => `UGX ${Number(n).toLocaleString()}`;
export const generateOrderNum = () => `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
