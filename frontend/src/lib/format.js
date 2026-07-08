// Indian currency & number formatters
export const inr = (n, opts = {}) => {
  const { compact = false, decimals = 0 } = opts;
  if (n === null || n === undefined || isNaN(n)) return "₹0";
  if (compact) {
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)}Cr`;
    if (n >= 100000) return `₹${(n / 100000).toFixed(2)}L`;
    if (n >= 1000) return `₹${(n / 1000).toFixed(1)}k`;
  }
  return "₹" + Number(n).toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
};

export const num = (n) => Number(n).toLocaleString("en-IN");

export const pct = (n, decimals = 1) =>
  `${n >= 0 ? "+" : ""}${Number(n).toFixed(decimals)}%`;

export const shortDate = (d) => {
  const dt = new Date(d);
  return dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
};

export const relTime = (d) => {
  const dt = new Date(d);
  const diff = (Date.now() - dt.getTime()) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
};
