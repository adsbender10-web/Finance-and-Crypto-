// All the text/numbers for the website live here, so the components stay small.
import { series } from "./lib";

// p = price, c = 24h change %, m = market cap, v = volume, w = on watchlist, dk = dark letter
export const initialCoins = [
  { s: "BTC", n: "Bitcoin", p: 68420.0, c: 3.21, m: 1.34e12, v: 28.11e9, col: "#f7931a", l: "₿", w: 1 },
  { s: "ETH", n: "Ethereum", p: 3425.1, c: 4.18, m: 411.28e9, v: 13.45e9, col: "#627eea", l: "Ξ", w: 1 },
  { s: "SOL", n: "Solana", p: 172.26, c: 6.43, m: 78.58e9, v: 4.21e9, col: "linear-gradient(135deg,#9945ff,#14f195)", l: "S" },
  { s: "BNB", n: "BNB", p: 598.4, c: 1.12, m: 87.1e9, v: 1.9e9, col: "#f3ba2f", l: "B", dk: 1 },
  { s: "XRP", n: "XRP", p: 0.5231, c: -0.84, m: 29.3e9, v: 1.2e9, col: "#23292f", l: "X" },
  { s: "ADA", n: "Cardano", p: 0.4412, c: -2.1, m: 15.6e9, v: 0.52e9, col: "#0d4fd6", l: "A" },
  { s: "DOGE", n: "Dogecoin", p: 0.1523, c: 8.9, m: 22.0e9, v: 2.6e9, col: "#c2a633", l: "Ð", dk: 1 },
].map((c, i) => ({ ...c, b: c.p, sp: series(30 + i * 5, 26, 5, c.c > 0 ? 0.55 : -0.45) }));

export const allocation = [
  ["BTC", 45.2, "#f5a524"],
  ["ETH", 26.4, "#e5486c"],
  ["SOL", 12.1, "#7b6cf6"],
  ["Others", 16.3, "#5b6b7d"],
];

export const earnOptions = [
  { k: "Staking", icon: "hex", title: "Staking", text: "Earn rewards by holding supported assets" },
  { k: "Savings", icon: "gear", title: "Savings", text: "Flexible, low-risk returns" },
  { k: "DeFi", icon: "cube", title: "DeFi Earn", text: "Higher yields with DeFi protocols" },
];

export const earnRows = [
  { k: "Staking", n: "Ethereum", s: "ETH", apy: "4.25%", col: "#627eea", l: "Ξ" },
  { k: "Staking", n: "Solana", s: "SOL", apy: "7.10%", col: "linear-gradient(135deg,#9945ff,#14f195)", l: "S" },
  { k: "Savings", n: "USDT", s: "USDT", apy: "8.00%", col: "#26a17b", l: "₮" },
];

export const lessons = [
  { icon: "learn1", title: "What is Blockchain?", level: "Beginner", mins: 5 },
  { icon: "learn2", title: "How Crypto Trading Works", level: "Intermediate", mins: 8 },
  { icon: "learn3", title: "Risk Management in Trading", level: "Advanced", mins: 6 },
];

export const plans = [
  { name: "Free", desc: "Get started with the basics.", m: 0, y: 0, cls: "free", btn: "Get Started", btnCls: "btn-line",
    features: ["Trade with limited features", "Basic portfolio tracking", "Access to learning resources"] },
  { name: "Pro", desc: "Advanced tools for active traders.", m: 9, y: 7, cls: "pop", btn: "Start Pro", btnCls: "btn-or", popular: true,
    features: ["Lower trading fees", "Advanced charting & indicators", "Priority support"] },
  { name: "Premium", desc: "For serious investors and high-volume trades.", m: 29, y: 23, cls: "", btn: "Go Premium", btnCls: "btn-line",
    features: ["Lowest fees", "Early access to new features", "Dedicated account support"] },
];

export const postTabs = [
  ["all", "All"],
  ["Market Update", "Market Updates"],
  ["Analysis", "Analysis"],
  ["Guides", "Guides"],
  ["Company", "Company"],
];
