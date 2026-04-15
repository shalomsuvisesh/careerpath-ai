import { c as createLucideIcon, u as useNavigate, a as useAppStore, r as reactExports, j as jsxRuntimeExports, B as Button } from "./index-4rrHaINq.js";
import { B as Badge } from "./badge-B4B9upUW.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-CaTHZkvP.js";
import { P as PageWrapper } from "./PageWrapper-CN428RPe.js";
import { C as CircleCheck } from "./circle-check-B7X66zv1.js";
import { A as ArrowRight } from "./arrow-right-C83z5SUk.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode);
const STEPS = [
  {
    id: "interests",
    title: "What are your interests?",
    subtitle: "Select all that apply",
    type: "multi",
    options: [
      "Coding",
      "Data & Analytics",
      "Design",
      "Leadership",
      "Security",
      "AI & Research",
      "Cloud & Infrastructure",
      "Product Strategy"
    ]
  },
  {
    id: "skills",
    title: "What are your current skills?",
    subtitle: "Select your strongest areas",
    type: "multi",
    options: [
      "Programming",
      "SQL / Databases",
      "UI/UX Design",
      "Project Management",
      "DevOps",
      "Machine Learning",
      "Networking",
      "Statistics"
    ]
  },
  {
    id: "experienceLevel",
    title: "What's your experience level?",
    subtitle: "Be honest — we'll tailor your roadmap",
    type: "single",
    options: [
      {
        value: "beginner",
        label: "Beginner",
        desc: "Just getting started (< 1 year)"
      },
      {
        value: "intermediate",
        label: "Intermediate",
        desc: "Some experience (1–3 years)"
      },
      {
        value: "advanced",
        label: "Advanced",
        desc: "Deep expertise (3+ years)"
      }
    ]
  },
  {
    id: "workStyle",
    title: "What's your preferred work style?",
    subtitle: "This affects career recommendations",
    type: "single",
    options: [
      { value: "remote", label: "Remote", desc: "Work from anywhere" },
      {
        value: "hybrid",
        label: "Hybrid",
        desc: "Split time between home & office"
      },
      { value: "onsite", label: "On-site", desc: "Prefer office environment" }
    ]
  },
  {
    id: "salaryExpectation",
    title: "What's your salary goal?",
    subtitle: "Annual, before taxes",
    type: "single",
    options: [
      { value: "40k-60k", label: "$40k – $60k", desc: "Entry-level range" },
      { value: "60k-90k", label: "$60k – $90k", desc: "Mid-level range" },
      { value: "90k-120k", label: "$90k – $120k", desc: "Senior range" },
      {
        value: "120k+",
        label: "$120k+",
        desc: "Leadership / specialist range"
      }
    ]
  },
  {
    id: "learningStyle",
    title: "How do you learn best?",
    subtitle: "We'll recommend resources that match you",
    type: "single",
    options: [
      {
        value: "visual",
        label: "Visual",
        desc: "Videos, diagrams, infographics"
      },
      {
        value: "hands-on",
        label: "Hands-on",
        desc: "Projects, coding challenges"
      },
      { value: "reading", label: "Reading", desc: "Articles, books, docs" },
      {
        value: "collaborative",
        label: "Collaborative",
        desc: "Pair programming, mentorship"
      }
    ]
  },
  {
    id: "timeline",
    title: "What's your timeline for a career transition?",
    subtitle: "Set realistic expectations",
    type: "single",
    options: [
      {
        value: "3months",
        label: "3 months",
        desc: "Intensive — full-time commitment"
      },
      {
        value: "6months",
        label: "6 months",
        desc: "Balanced — part-time learning"
      },
      {
        value: "12months",
        label: "12 months",
        desc: "Steady — learning alongside work"
      },
      {
        value: "24months",
        label: "24 months",
        desc: "Gradual — low-pressure approach"
      }
    ]
  }
];
function Assessment() {
  const navigate = useNavigate();
  const saveAssessment = useAppStore((s) => s.saveAssessment);
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);
  const [step, setStep] = reactExports.useState(0);
  const [form, setForm] = reactExports.useState({
    interests: [],
    skills: [],
    experienceLevel: "",
    workStyle: "",
    salaryExpectation: "",
    learningStyle: "",
    timeline: ""
  });
  const currentStep = STEPS[step];
  const isMulti = currentStep.type === "multi";
  const toggleMulti = (value, field) => {
    setForm((prev) => {
      const arr = prev[field];
      return {
        ...prev,
        [field]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value]
      };
    });
  };
  const setSingle = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };
  const canProceed = () => {
    const id = currentStep.id;
    if (isMulti)
      return form[id].length > 0;
    return !!form[id];
  };
  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep((s) => s + 1);
    } else {
      saveAssessment(form);
      if (isAuthenticated) {
        void navigate({ to: "/recommendations" });
      } else {
        void navigate({ to: "/signup" });
      }
    }
  };
  const multiOptions = isMulti ? currentStep.options : [];
  const singleOptions = !isMulti ? currentStep.options : [];
  const fieldId = currentStep.id;
  const multiSelected = isMulti ? form[fieldId] : [];
  const singleSelected = !isMulti ? form[fieldId] : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background min-h-[calc(100vh-64px)] flex items-start", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PageWrapper, { narrow: true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl md:text-3xl text-foreground mb-1", children: "Career Assessment" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm", children: [
        "Step ",
        step + 1,
        " of ",
        STEPS.length
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 bg-muted rounded-full h-2 w-full", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-2 rounded-full bg-primary transition-all duration-500",
          style: { width: `${(step + 1) / STEPS.length * 100}%` }
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center gap-1.5 mt-3", children: STEPS.map((stepItem) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: `w-2 h-2 rounded-full transition-colors duration-300 ${STEPS.indexOf(stepItem) < step ? "bg-primary" : STEPS.indexOf(stepItem) === step ? "bg-primary opacity-100" : "bg-muted-foreground/30"}`
        },
        stepItem.id
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "shadow-elevated", "data-ocid": "assessment.step.card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-xl text-foreground", children: currentStep.title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: currentStep.subtitle })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-3", children: [
        isMulti && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex flex-wrap gap-2",
            "data-ocid": "assessment.multi_options.list",
            children: multiOptions.map((opt) => {
              const selected = multiSelected.includes(opt);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => toggleMulti(opt, fieldId),
                  className: `transition-smooth rounded-full px-3 py-1.5 text-sm font-medium border ${selected ? "bg-primary text-primary-foreground border-primary shadow-card" : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"}`,
                  "data-ocid": `assessment.option.${opt.toLowerCase().replace(/\s+/g, "_")}`,
                  children: [
                    selected && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5 inline mr-1" }),
                    opt
                  ]
                },
                opt
              );
            })
          }
        ),
        !isMulti && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: singleOptions.map((opt) => {
          const selected = singleSelected === opt.value;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setSingle(fieldId, opt.value),
              className: `text-left p-4 rounded-xl border transition-smooth ${selected ? "border-primary bg-primary/8 shadow-card" : "border-border bg-card hover:border-primary/40"}`,
              "data-ocid": `assessment.option.${opt.value}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2", children: [
                selected && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-primary mt-0.5 flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: `text-sm font-semibold ${selected ? "text-primary" : "text-foreground"}`,
                      children: opt.label
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: opt.desc })
                ] })
              ] })
            },
            opt.value
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between pt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              onClick: () => setStep((s) => s - 1),
              disabled: step === 0,
              "data-ocid": "assessment.prev.button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-1" }),
                " Back"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: handleNext,
              disabled: !canProceed(),
              "data-ocid": "assessment.next.button",
              children: [
                step === STEPS.length - 1 ? "Get My Results" : "Next",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 ml-1" })
              ]
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 flex flex-wrap gap-2 justify-center", children: STEPS.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Badge,
      {
        variant: i < step ? "default" : i === step ? "secondary" : "outline",
        className: `text-xs ${i < step ? "bg-success text-success-foreground" : ""}`,
        children: s.title.split("?")[0].replace("What are your ", "").replace("What's your ", "").replace("How do you ", "")
      },
      s.id
    )) })
  ] }) });
}
export {
  Assessment as default
};
