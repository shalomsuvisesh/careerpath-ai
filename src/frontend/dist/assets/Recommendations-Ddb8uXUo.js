import { c as createLucideIcon, a as useAppStore, j as jsxRuntimeExports, B as Button, L as Link, C as CAREER_PATHS } from "./index-4rrHaINq.js";
import { B as Badge } from "./badge-B4B9upUW.js";
import { C as Card, a as CardContent, b as CardHeader } from "./card-CaTHZkvP.js";
import { F as FitScoreBadge } from "./FitScoreBadge-C75CGO4B.js";
import { P as PageWrapper } from "./PageWrapper-CN428RPe.js";
import { P as ProgressRing } from "./ProgressRing-CtV08SR0.js";
import { A as ArrowRight } from "./arrow-right-C83z5SUk.js";
import { B as BookmarkCheck } from "./bookmark-check-BHIv78T1.js";
import { B as Bookmark } from "./bookmark-B_hSSnMK.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode);
function Recommendations() {
  const careerMatches = useAppStore((s) => s.careerMatches);
  const assessmentComplete = useAppStore((s) => s.assessmentComplete);
  const bookmarkedCareers = useAppStore((s) => s.bookmarkedCareers);
  const bookmarkCareer = useAppStore((s) => s.bookmarkCareer);
  const unbookmarkCareer = useAppStore((s) => s.unbookmarkCareer);
  const setSelectedCareer = useAppStore((s) => s.setSelectedCareer);
  const careers = assessmentComplete ? careerMatches : CAREER_PATHS;
  const fmt = (n) => n >= 1e3 ? `$${Math.round(n / 1e3)}k` : `$${n}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PageWrapper, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl md:text-3xl text-foreground mb-1", children: "Career Recommendations" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: assessmentComplete ? "Personalized matches based on your assessment" : "Sample career paths — take the assessment for personalized results" })
      ] }),
      !assessmentComplete && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          asChild: true,
          variant: "outline",
          "data-ocid": "recommendations.take_assessment.button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/assessment", children: [
            "Take Assessment ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2" })
          ] })
        }
      )
    ] }),
    careers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        className: "mb-6 border-primary/20 bg-primary/5 shadow-elevated",
        "data-ocid": "recommendations.top_match.card",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-6 pb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ProgressRing,
            {
              percentage: careers[0].fitScore,
              size: 100,
              color: "primary"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0 text-center sm:text-left", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 justify-center sm:justify-start mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-primary font-semibold uppercase tracking-wide", children: "Best Match" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-xl text-foreground", children: careers[0].title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 mb-3", children: careers[0].description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 justify-center sm:justify-start", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FitScoreBadge, { score: careers[0].fitScore }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-sm", children: [
                fmt(careers[0].salaryMin),
                " – ",
                fmt(careers[0].salaryMax)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 mr-1" }),
                careers[0].learningTime
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              "data-ocid": "recommendations.top_match.view_roadmap.button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/roadmap",
                  onClick: () => setSelectedCareer(careers[0]),
                  children: "View Roadmap"
                }
              )
            }
          )
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 md:grid-cols-2 gap-4",
        "data-ocid": "recommendations.careers.list",
        children: careers.map((career, i) => {
          const isBookmarked = bookmarkedCareers.includes(career.id);
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Card,
            {
              className: "shadow-card hover:shadow-hover transition-smooth group",
              "data-ocid": `recommendations.career.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ProgressRing,
                      {
                        percentage: career.fitScore,
                        size: 60,
                        color: career.fitScore >= 80 ? "primary" : career.fitScore >= 70 ? "accent" : "success"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground truncate", children: career.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: career.category })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => isBookmarked ? unbookmarkCareer(career.id) : bookmarkCareer(career.id),
                      className: "p-1.5 rounded-md hover:bg-muted transition-colors flex-shrink-0",
                      "aria-label": isBookmarked ? "Remove bookmark" : "Bookmark career",
                      "data-ocid": `recommendations.bookmark.${i + 1}`,
                      children: isBookmarked ? /* @__PURE__ */ jsxRuntimeExports.jsx(BookmarkCheck, { className: "w-4 h-4 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Bookmark, { className: "w-4 h-4 text-muted-foreground" })
                    }
                  )
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0 space-y-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-2", children: career.description }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
                    career.skills.slice(0, 4).map((skill) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "secondary",
                        className: "text-xs",
                        children: skill
                      },
                      skill
                    )),
                    career.skills.length > 4 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs", children: [
                      "+",
                      career.skills.length - 4
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                        fmt(career.salaryMin),
                        " – ",
                        fmt(career.salaryMax),
                        "/yr"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 inline mr-0.5" }),
                        career.learningTime
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      FitScoreBadge,
                      {
                        score: career.fitScore,
                        size: "sm",
                        showLabel: false
                      }
                    )
                  ] })
                ] })
              ]
            },
            career.id
          );
        })
      }
    )
  ] }) });
}
export {
  Recommendations as default
};
