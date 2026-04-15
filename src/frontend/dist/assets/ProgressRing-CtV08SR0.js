import { j as jsxRuntimeExports } from "./index-4rrHaINq.js";
const COLOR_MAP = {
  primary: "oklch(var(--primary))",
  success: "oklch(var(--success))",
  warning: "oklch(var(--warning))",
  accent: "oklch(var(--accent))"
};
function ProgressRing({
  percentage,
  size = 80,
  strokeWidth = 7,
  className = "",
  showLabel = true,
  color = "primary"
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedPct = Math.min(100, Math.max(0, percentage));
  const offset = circumference - clampedPct / 100 * circumference;
  const stroke = COLOR_MAP[color];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: `relative inline-flex items-center justify-center ${className}`,
      style: { width: size, height: size },
      role: "progressbar",
      "aria-valuenow": clampedPct,
      "aria-valuemin": 0,
      "aria-valuemax": 100,
      "aria-label": `${clampedPct}% progress`,
      tabIndex: 0,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: size, height: size, className: "-rotate-90", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "circle",
            {
              cx: size / 2,
              cy: size / 2,
              r: radius,
              fill: "none",
              stroke: "oklch(var(--muted))",
              strokeWidth
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "circle",
            {
              cx: size / 2,
              cy: size / 2,
              r: radius,
              fill: "none",
              stroke,
              strokeWidth,
              strokeLinecap: "round",
              strokeDasharray: circumference,
              strokeDashoffset: offset,
              className: "ring-progress",
              style: {
                transition: "stroke-dashoffset 0.8s ease-out"
              }
            }
          )
        ] }),
        showLabel && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: "absolute inset-0 flex items-center justify-center font-display font-bold text-foreground",
            style: { fontSize: size * 0.2 },
            children: [
              clampedPct,
              "%"
            ]
          }
        )
      ]
    }
  );
}
export {
  ProgressRing as P
};
