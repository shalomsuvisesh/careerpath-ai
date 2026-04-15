import { c as createLucideIcon, n as useAuth, a as useAppStore, j as jsxRuntimeExports, A as Avatar, o as AvatarFallback, B as Button, L as Link, U as User } from "./index-4rrHaINq.js";
import { B as Badge } from "./badge-B4B9upUW.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-CaTHZkvP.js";
import { P as PageWrapper } from "./PageWrapper-CN428RPe.js";
import { P as ProgressRing } from "./ProgressRing-CtV08SR0.js";
import { B as Bookmark } from "./bookmark-B_hSSnMK.js";
import { M as MessageSquare } from "./message-square-DZMr7oXG.js";
import { B as BookOpen } from "./book-open-BBQG9eNt.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode);
function Account() {
  const { user } = useAuth();
  const assessmentComplete = useAppStore((s) => s.assessmentComplete);
  const careerMatches = useAppStore((s) => s.careerMatches);
  const bookmarkedCareers = useAppStore((s) => s.bookmarkedCareers);
  const interviewSessions = useAppStore((s) => s.interviewSessions);
  const learningPhases = useAppStore((s) => s.learningPhases);
  const resetProgress = useAppStore((s) => s.resetProgress);
  const completedModules = learningPhases.flatMap((p) => p.modules).filter((m) => m.completed).length;
  const totalModules = learningPhases.flatMap((p) => p.modules).length;
  const overallProgress = totalModules > 0 ? Math.round(completedModules / totalModules * 100) : 0;
  const initials = (user == null ? void 0 : user.name) ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) : "U";
  const formatDate = (iso) => new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PageWrapper, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl md:text-3xl text-foreground mb-8", children: "My Account" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: "shadow-card md:col-span-1",
          "data-ocid": "account.profile.card",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-6 flex flex-col items-center text-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "w-20 h-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary text-primary-foreground text-2xl font-display font-bold", children: initials }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-lg text-foreground", children: user == null ? void 0 : user.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-1.5 text-sm text-muted-foreground mt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate max-w-[180px]", children: user == null ? void 0 : user.email })
              ] }),
              (user == null ? void 0 : user.createdAt) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-1.5 text-xs text-muted-foreground mt-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Joined ",
                  formatDate(user.createdAt)
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                size: "sm",
                asChild: true,
                className: "w-full",
                "data-ocid": "account.settings.button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/settings", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 mr-2" }),
                  " Edit Profile"
                ] })
              }
            )
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:col-span-2 grid grid-cols-2 gap-4", children: [
        {
          label: "Assessment",
          value: assessmentComplete ? "Complete" : "Not taken",
          icon: User,
          color: assessmentComplete ? "text-success" : "text-muted-foreground",
          badge: assessmentComplete ? "success" : void 0,
          href: "/assessment"
        },
        {
          label: "Career Matches",
          value: careerMatches.length.toString(),
          icon: Bookmark,
          color: "text-primary",
          href: "/recommendations"
        },
        {
          label: "Bookmarked",
          value: bookmarkedCareers.length.toString(),
          icon: Bookmark,
          color: "text-accent",
          href: "/recommendations"
        },
        {
          label: "Interview Sessions",
          value: interviewSessions.length.toString(),
          icon: MessageSquare,
          color: "text-warning",
          href: "/interview"
        }
      ].map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: "shadow-card hover:shadow-hover transition-smooth cursor-pointer",
          "data-ocid": `account.stat.item.${i + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-5 pb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: stat.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: `font-display font-bold text-xl ${stat.color}`,
                    children: stat.value
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                stat.icon,
                {
                  className: `w-4 h-4 ${stat.color} opacity-70 mt-1`
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: stat.href,
                className: "text-xs text-primary hover:underline mt-2 inline-block",
                children: "View →"
              }
            )
          ] })
        },
        stat.label
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Card,
      {
        className: "mt-6 shadow-card",
        "data-ocid": "account.learning_progress.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "font-display text-base text-foreground flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 text-primary" }),
              " Learning Progress"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", children: [
              completedModules,
              "/",
              totalModules,
              " modules"
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0 flex items-center gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ProgressRing,
              {
                percentage: overallProgress,
                size: 80,
                color: "primary"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: learningPhases.map((phase) => {
              const done = phase.modules.filter((m) => m.completed).length;
              const pct = phase.modules.length > 0 ? Math.round(done / phase.modules.length * 100) : 0;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium", children: phase.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                    done,
                    "/",
                    phase.modules.length
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted rounded-full h-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "h-1.5 rounded-full bg-primary transition-all duration-500",
                    style: { width: `${pct}%` }
                  }
                ) })
              ] }, phase.id);
            }) }) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Card,
      {
        className: "mt-6 shadow-card border-destructive/20",
        "data-ocid": "account.danger.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-base text-destructive", children: "Reset Progress" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Clear all assessment answers, career matches, learning progress, and interview sessions. This cannot be undone." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "destructive",
                size: "sm",
                onClick: () => {
                  if (window.confirm(
                    "Are you sure? This will reset all your progress."
                  ))
                    resetProgress();
                },
                "data-ocid": "account.reset_progress.delete_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "w-4 h-4 mr-2" }),
                  " Reset All"
                ]
              }
            )
          ] })
        ]
      }
    )
  ] }) });
}
export {
  Account as default
};
