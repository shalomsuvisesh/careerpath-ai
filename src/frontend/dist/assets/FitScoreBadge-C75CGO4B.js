import { j as jsxRuntimeExports } from "./index-4rrHaINq.js";
import { B as Badge } from "./badge-B4B9upUW.js";
function FitScoreBadge({
  score,
  size = "md",
  showLabel = true
}) {
  const tier = score >= 80 ? {
    label: "Excellent",
    className: "bg-success/15 text-success border-success/30"
  } : score >= 60 ? {
    label: "Good",
    className: "bg-warning/15 text-warning border-warning/30"
  } : {
    label: "Fair",
    className: "bg-destructive/15 text-destructive border-destructive/30"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Badge,
    {
      variant: "outline",
      className: `${tier.className} font-semibold border ${size === "sm" ? "text-xs px-1.5 py-0" : "text-sm px-2 py-0.5"}`,
      children: [
        score,
        "%",
        showLabel ? ` · ${tier.label}` : ""
      ]
    }
  );
}
export {
  FitScoreBadge as F
};
