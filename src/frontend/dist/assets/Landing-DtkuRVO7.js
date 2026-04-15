import { c as createLucideIcon, j as jsxRuntimeExports, S as Sparkles, B as Button, L as Link } from "./index-4rrHaINq.js";
import { C as Card, a as CardContent } from "./card-CaTHZkvP.js";
import { F as FitScoreBadge } from "./FitScoreBadge-C75CGO4B.js";
import { P as PageWrapper } from "./PageWrapper-CN428RPe.js";
import { P as ProgressRing } from "./ProgressRing-CtV08SR0.js";
import { A as ArrowRight } from "./arrow-right-C83z5SUk.js";
import { M as MessageSquare } from "./message-square-DZMr7oXG.js";
import "./badge-B4B9upUW.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
      key: "l5xja"
    }
  ],
  [
    "path",
    {
      d: "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",
      key: "ep3f8r"
    }
  ],
  ["path", { d: "M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4", key: "1p4c4q" }],
  ["path", { d: "M17.599 6.5a3 3 0 0 0 .399-1.375", key: "tmeiqw" }],
  ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5", key: "105sqy" }],
  ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396", key: "ql3yin" }],
  ["path", { d: "M19.938 10.5a4 4 0 0 1 .585.396", key: "1qfode" }],
  ["path", { d: "M6 18a4 4 0 0 1-1.967-.516", key: "2e4loj" }],
  ["path", { d: "M19.967 17.484A4 4 0 0 1 18 18", key: "159ez6" }]
];
const Brain = createLucideIcon("brain", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
      key: "169xi5"
    }
  ],
  ["path", { d: "M15 5.764v15", key: "1pn4in" }],
  ["path", { d: "M9 3.236v15", key: "1uimfh" }]
];
const Map = createLucideIcon("map", __iconNode);
const FEATURE_HIGHLIGHTS = [
  {
    icon: Brain,
    title: "AI Career Assessment",
    description: "A 7-step quiz that maps your skills, interests, and goals to the perfect career paths.",
    color: "text-primary",
    bg: "bg-primary/10"
  },
  {
    icon: Sparkles,
    title: "Personalized Matches",
    description: "Get ranked career recommendations with fit scores, salary ranges, and required skills.",
    color: "text-accent",
    bg: "bg-accent/10"
  },
  {
    icon: Map,
    title: "Learning Roadmaps",
    description: "Phase-by-phase learning plans with curated resources and progress tracking.",
    color: "text-success",
    bg: "bg-success/10"
  },
  {
    icon: MessageSquare,
    title: "Interview Prep",
    description: "20 real-world questions across behavioral, technical, and situational categories.",
    color: "text-warning",
    bg: "bg-warning/10"
  }
];
const SAMPLE_CAREERS = [
  { title: "Software Engineer", score: 92, salary: "$95k–$165k" },
  { title: "AI/ML Engineer", score: 88, salary: "$110k–$185k" },
  { title: "Data Scientist", score: 85, salary: "$90k–$155k" }
];
function Landing() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-background border-b border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_60%_-20%,oklch(0.58_0.22_300/0.15),transparent_70%)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_-10%_80%,oklch(0.68_0.2_200/0.12),transparent_60%)]" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(PageWrapper, { className: "relative py-20 md:py-32 text-center flex flex-col items-center gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-sm text-primary font-medium fade-in", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3.5 h-3.5" }),
          "AI-Powered Career Guidance"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-4xl md:text-6xl text-foreground leading-tight max-w-3xl fade-in-up", children: [
          "AI-Powered Guidance to",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Fast-Track" }),
          " Your Dream Career."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed fade-in-up",
            style: { animationDelay: "0.1s" },
            children: "Unlock personalized career paths, skill roadmaps, and interview prep designed for modern professionals."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col sm:flex-row items-center gap-3 fade-in-up",
            style: { animationDelay: "0.2s" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "lg",
                  asChild: true,
                  "data-ocid": "hero.get_started.primary_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/assessment", children: [
                    "Get Started for Free ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2" })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "lg",
                  variant: "outline",
                  asChild: true,
                  "data-ocid": "hero.learn_more.secondary_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/recommendations", children: "See Sample Results" })
                }
              )
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 border-b border-border py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PageWrapper, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl md:text-3xl text-foreground mb-2", children: "Personalized Career Matches" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Animated alignment for career-minded professionals." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto", children: SAMPLE_CAREERS.map((career, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: "text-center shadow-card hover:shadow-hover transition-smooth",
          style: { animationDelay: `${i * 0.1}s` },
          "data-ocid": `landing.career_preview.item.${i + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-6 pb-5 flex flex-col items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ProgressRing,
              {
                percentage: career.score,
                size: 80,
                color: career.score >= 90 ? "primary" : career.score >= 85 ? "accent" : "success"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-sm", children: career.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: career.salary })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FitScoreBadge, { score: career.score, size: "sm" })
          ] })
        },
        career.title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PageWrapper, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl md:text-3xl text-foreground mb-2", children: "Everything You Need to Succeed" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-lg mx-auto", children: "From assessment to offer — your AI career coach at every step." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: FEATURE_HIGHLIGHTS.map((f, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: "shadow-card hover:shadow-hover transition-smooth group",
          style: { animationDelay: `${i * 0.08}s` },
          "data-ocid": `landing.feature.item.${i + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-6 pb-5 flex gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-10 h-10 rounded-xl ${f.bg} flex items-center justify-center flex-shrink-0`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(f.icon, { className: `w-5 h-5 ${f.color}` })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1", children: f.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: f.description })
            ] })
          ] })
        },
        f.title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-primary/5 border-t border-border py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PageWrapper, { className: "text-center flex flex-col items-center gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl md:text-3xl text-foreground", children: "Ready to discover your ideal career path?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-md", children: "Take the 5-minute assessment and get AI-powered career matches tailored to you." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          size: "lg",
          asChild: true,
          "data-ocid": "cta.start_assessment.primary_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/assessment", children: [
            "Start Free Assessment ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-2" })
          ] })
        }
      )
    ] }) })
  ] });
}
export {
  Landing as default
};
