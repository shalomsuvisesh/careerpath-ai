import { c as createLucideIcon, a as useAppStore, r as reactExports, j as jsxRuntimeExports, b as ChevronDown } from "./index-4rrHaINq.js";
import { B as Badge } from "./badge-B4B9upUW.js";
import { C as Card, a as CardContent, b as CardHeader, c as CardTitle } from "./card-CaTHZkvP.js";
import { P as PageWrapper } from "./PageWrapper-CN428RPe.js";
import { C as CircleCheck } from "./circle-check-B7X66zv1.js";
import { C as ChevronUp } from "./chevron-up-DwJygFms.js";
import { B as BookOpen } from "./book-open-BBQG9eNt.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]];
const Circle = createLucideIcon("circle", __iconNode);
const LEVEL_COLORS = {
  Beginner: "bg-success/15 text-success border-success/30",
  Intermediate: "bg-accent/15 text-accent border-accent/30",
  Advanced: "bg-primary/15 text-primary border-primary/30",
  Expert: "bg-warning/15 text-warning border-warning/30"
};
function Roadmap() {
  const learningPhases = useAppStore((s) => s.learningPhases);
  const updateModuleProgress = useAppStore((s) => s.updateModuleProgress);
  const selectedCareer = useAppStore((s) => s.selectedCareer);
  const [expandedPhase, setExpandedPhase] = reactExports.useState("phase-1");
  const totalModules = learningPhases.flatMap((p) => p.modules).length;
  const completedModules = learningPhases.flatMap((p) => p.modules).filter((m) => m.completed).length;
  const overallProgress = totalModules > 0 ? Math.round(completedModules / totalModules * 100) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PageWrapper, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-2xl md:text-3xl text-foreground mb-1", children: [
        "Learning Roadmap",
        selectedCareer && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary", children: [
          " — ",
          selectedCareer.title
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Phase-by-phase curriculum to reach your career goals" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "mb-8 shadow-card", "data-ocid": "roadmap.progress.card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-6 pb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-bold text-4xl text-primary", children: [
          overallProgress,
          "%"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Complete" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 w-full", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            completedModules,
            " of ",
            totalModules,
            " modules"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            learningPhases.length,
            " phases"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-muted rounded-full h-3 w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-3 rounded-full bg-primary transition-all duration-700",
            style: { width: `${overallProgress}%` }
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-4 mt-3", children: learningPhases.map((phase) => {
          const phaseComplete = phase.modules.filter(
            (m) => m.completed
          ).length;
          const phasePct = phase.modules.length > 0 ? Math.round(
            phaseComplete / phase.modules.length * 100
          ) : 0;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-foreground", children: [
              phasePct,
              "%"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: phase.title })
          ] }, phase.id);
        }) })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", "data-ocid": "roadmap.phases.list", children: learningPhases.map((phase, phaseIdx) => {
      const isExpanded = expandedPhase === phase.id;
      const phaseComplete = phase.modules.filter(
        (m) => m.completed
      ).length;
      const allDone = phaseComplete === phase.modules.length;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "relative",
          "data-ocid": `roadmap.phase.item.${phaseIdx + 1}`,
          children: [
            phaseIdx < learningPhases.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-5 top-[52px] w-0.5 h-[calc(100%+16px)] bg-border z-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Card,
              {
                className: `shadow-card relative z-10 ${allDone ? "border-success/30" : ""}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "w-full text-left",
                      onClick: () => setExpandedPhase(isExpanded ? "" : phase.id),
                      "data-ocid": `roadmap.phase.toggle.${phaseIdx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: `w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${allDone ? "bg-success/20" : "bg-primary/10"}`,
                            children: allDone ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-success" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-primary text-sm", children: phaseIdx + 1 })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-base text-foreground", children: phase.title }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Badge,
                              {
                                variant: "outline",
                                className: `text-xs border ${LEVEL_COLORS[phase.level]}`,
                                children: phase.level
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                            phaseComplete,
                            "/",
                            phase.modules.length,
                            " modules complete"
                          ] })
                        ] }),
                        isExpanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "w-4 h-4 text-muted-foreground flex-shrink-0" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground flex-shrink-0" })
                      ] }) })
                    }
                  ),
                  isExpanded && /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0 space-y-3 border-t border-border", children: phase.modules.map((mod, modIdx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `p-4 rounded-xl border transition-smooth ${mod.completed ? "bg-success/5 border-success/20" : "bg-card border-border"}`,
                      "data-ocid": `roadmap.module.item.${phaseIdx + 1}.${modIdx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => updateModuleProgress(
                              phase.id,
                              mod.id,
                              !mod.completed
                            ),
                            className: "mt-0.5 flex-shrink-0 hover:scale-110 transition-transform",
                            "aria-label": mod.completed ? "Mark incomplete" : "Mark complete",
                            "data-ocid": `roadmap.module.checkbox.${phaseIdx + 1}.${modIdx + 1}`,
                            children: mod.completed ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-success" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "w-5 h-5 text-muted-foreground" })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2 flex-wrap", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "h4",
                              {
                                className: `font-semibold text-sm ${mod.completed ? "text-success" : "text-foreground"} ${mod.completed ? "line-through opacity-75" : ""}`,
                                children: mod.title
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: mod.duration })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1 mt-2", children: mod.topics.map((topic) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Badge,
                            {
                              variant: "secondary",
                              className: "text-xs",
                              children: topic
                            },
                            topic
                          )) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 flex flex-wrap gap-1.5", children: mod.resources.map((res) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "span",
                            {
                              className: "inline-flex items-center gap-1 text-xs text-primary bg-primary/8 rounded px-2 py-0.5",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3 h-3" }),
                                " ",
                                res
                              ]
                            },
                            res
                          )) })
                        ] })
                      ] })
                    },
                    mod.id
                  )) })
                ]
              }
            )
          ]
        },
        phase.id
      );
    }) })
  ] }) });
}
export {
  Roadmap as default
};
