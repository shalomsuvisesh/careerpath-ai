import { Badge } from "@/components/ui/badge";

interface FitScoreBadgeProps {
  score: number;
  size?: "sm" | "md";
  showLabel?: boolean;
}

export function FitScoreBadge({
  score,
  size = "md",
  showLabel = true,
}: FitScoreBadgeProps) {
  const tier =
    score >= 80
      ? {
          label: "Excellent",
          className: "bg-success/15 text-success border-success/30",
        }
      : score >= 60
        ? {
            label: "Good",
            className: "bg-warning/15 text-warning border-warning/30",
          }
        : {
            label: "Fair",
            className:
              "bg-destructive/15 text-destructive border-destructive/30",
          };

  return (
    <Badge
      variant="outline"
      className={`${tier.className} font-semibold border ${size === "sm" ? "text-xs px-1.5 py-0" : "text-sm px-2 py-0.5"}`}
    >
      {score}%{showLabel ? ` · ${tier.label}` : ""}
    </Badge>
  );
}
