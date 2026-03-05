import { categories } from "@/data/categories";

export const TOTAL_TOOLS = categories.reduce((s, c) => s + c.tools.length, 0);

const ACCESS_COLORS = {
  Free: { bg: "rgba(34,197,94,0.12)", text: "#4ade80", border: "rgba(34,197,94,0.25)" },
  Freemium: { bg: "rgba(251,191,36,0.12)", text: "#fbbf24", border: "rgba(251,191,36,0.25)" },
  Paid: { bg: "rgba(248,113,113,0.12)", text: "#f87171", border: "rgba(248,113,113,0.25)" },
};

export const getAccessStyle = (a: string) => {
  if (a.startsWith("Paid") || a.includes("Enterprise") || a.startsWith("Varies")) return ACCESS_COLORS.Paid;
  if (a === "Freemium") return ACCESS_COLORS.Freemium;
  if (a.includes("CLI")) return { bg: "rgba(34,211,238,0.12)", text: "#22d3ee", border: "rgba(34,211,238,0.25)" };
  return ACCESS_COLORS.Free;
};