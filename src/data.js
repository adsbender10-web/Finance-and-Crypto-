// All the text/numbers for the website live here, so the components stay small.

export const coins = [
  { symbol: "BTC", name: "Bitcoin", price: 68420, change: 3.21, cap: "$1.34T", volume: "$28.11B", color: "#f7931a", letter: "₿" },
  { symbol: "ETH", name: "Ethereum", price: 3425.1, change: 4.18, cap: "$411.28B", volume: "$13.45B", color: "#627eea", letter: "Ξ" },
  { symbol: "SOL", name: "Solana", price: 172.26, change: 6.43, cap: "$78.58B", volume: "$4.21B", color: "#9945ff", letter: "S" },
  { symbol: "BNB", name: "BNB", price: 598.4, change: 1.12, cap: "$87.1B", volume: "$1.9B", color: "#f3ba2f", letter: "B" },
  { symbol: "XRP", name: "XRP", price: 0.5231, change: -0.84, cap: "$29.3B", volume: "$1.2B", color: "#3b4350", letter: "X" },
  { symbol: "ADA", name: "Cardano", price: 0.4412, change: -2.1, cap: "$15.6B", volume: "$520M", color: "#0d4fd6", letter: "A" },
  { symbol: "DOGE", name: "Dogecoin", price: 0.1523, change: 8.9, cap: "$22.0B", volume: "$2.6B", color: "#c2a633", letter: "Ð" },
];

export const allocation = [
  { name: "BTC", percent: 45.2, color: "#f5a524" },
  { name: "ETH", percent: 26.4, color: "#e5486c" },
  { name: "SOL", percent: 12.1, color: "#7b6cf6" },
  { name: "Others", percent: 16.3, color: "#5b6b7d" },
];

export const earnOptions = [
  { type: "Staking", icon: "⬡", text: "Earn rewards by holding supported assets" },
  { type: "Savings", icon: "⚙", text: "Flexible, low-risk returns" },
  { type: "DeFi", icon: "◈", text: "Higher yields with DeFi protocols" },
];

export const earnRows = [
  { name: "Ethereum", symbol: "ETH", apy: "4.25%", type: "Staking", color: "#627eea", letter: "Ξ" },
  { name: "Solana", symbol: "SOL", apy: "7.10%", type: "Staking", color: "#9945ff", letter: "S" },
  { name: "USDT", symbol: "USDT", apy: "8.00%", type: "Savings", color: "#26a17b", letter: "₮" },
];

export const learnItems = [
  { title: "What is Blockchain?", info: "Beginner • 5 min read" },
  { title: "How Crypto Trading Works", info: "Intermediate • 8 min read" },
  { title: "Risk Management in Trading", info: "Advanced • 6 min read" },
];

export const plans = [
  { name: "Free", text: "Get started with the basics.", monthly: 0, yearly: 0, button: "Get Started",
    features: ["Trade with limited features", "Basic portfolio tracking", "Access to learning resources"] },
  { name: "Pro", text: "Advanced tools for active traders.", monthly: 9, yearly: 7, button: "Start Pro", popular: true,
    features: ["Lower trading fees", "Advanced charting & indicators", "Priority support"] },
  { name: "Premium", text: "For serious investors and high-volume trades.", monthly: 29, yearly: 23, button: "Go Premium",
    features: ["Lowest fees", "Early access to new features", "Dedicated account support"] },
];

export const posts = [
  { category: "Market Update", title: "Bitcoin Hits New Monthly High: What's Next?", date: "Nov 27, 2026 • 5 min read", gradient: "linear-gradient(135deg,#ffb36b,#7a3a14 60%,#0c0a09)" },
  { category: "Analysis", title: "Top 5 Altcoins to Watch This Month", date: "Nov 25, 2026 • 6 min read", gradient: "linear-gradient(135deg,#1c2a1f,#0a0a0b)" },
  { category: "Guides", title: "A Beginner's Guide to Crypto Investing", date: "Nov 22, 2026 • 7 min read", gradient: "linear-gradient(135deg,#ff8a1f,#5a2400 60%,#0c0a09)" },
];

// Makes a fake price line so charts have something to draw.
export function makeSeries(seed, length = 30, trend = 1) {
  let value = 100;
  const list = [];
  for (let i = 0; i < length; i++) {
    seed = (seed * 9301 + 49297) % 233280; // simple repeatable "random"
    value += (seed / 233280 - 0.5) * 8 + trend;
    list.push(value);
  }
  return list;
}
