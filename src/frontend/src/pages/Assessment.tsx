import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { PageWrapper } from "../components/PageWrapper";
import { useAppStore } from "../store/useAppStore";
import type { AssessmentAnswers } from "../types";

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
      "Product Strategy",
    ],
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
      "Statistics",
    ],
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
        desc: "Just getting started (< 1 year)",
      },
      {
        value: "intermediate",
        label: "Intermediate",
        desc: "Some experience (1–3 years)",
      },
      {
        value: "advanced",
        label: "Advanced",
        desc: "Deep expertise (3+ years)",
      },
    ],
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
        desc: "Split time between home & office",
      },
      { value: "onsite", label: "On-site", desc: "Prefer office environment" },
    ],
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
        desc: "Leadership / specialist range",
      },
    ],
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
        desc: "Videos, diagrams, infographics",
      },
      {
        value: "hands-on",
        label: "Hands-on",
        desc: "Projects, coding challenges",
      },
      { value: "reading", label: "Reading", desc: "Articles, books, docs" },
      {
        value: "collaborative",
        label: "Collaborative",
        desc: "Pair programming, mentorship",
      },
    ],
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
        desc: "Intensive — full-time commitment",
      },
      {
        value: "6months",
        label: "6 months",
        desc: "Balanced — part-time learning",
      },
      {
        value: "12months",
        label: "12 months",
        desc: "Steady — learning alongside work",
      },
      {
        value: "24months",
        label: "24 months",
        desc: "Gradual — low-pressure approach",
      },
    ],
  },
] as const;

type MultiAnswer = string[];
type SingleAnswer = string;

interface FormState {
  interests: MultiAnswer;
  skills: MultiAnswer;
  experienceLevel: SingleAnswer;
  workStyle: SingleAnswer;
  salaryExpectation: SingleAnswer;
  learningStyle: SingleAnswer;
  timeline: SingleAnswer;
}

export default function Assessment() {
  const navigate = useNavigate();
  const saveAssessment = useAppStore((s) => s.saveAssessment);
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>({
    interests: [],
    skills: [],
    experienceLevel: "",
    workStyle: "",
    salaryExpectation: "",
    learningStyle: "",
    timeline: "",
  });

  const currentStep = STEPS[step];
  const isMulti = currentStep.type === "multi";

  const toggleMulti = (value: string, field: "interests" | "skills") => {
    setForm((prev) => {
      const arr = prev[field];
      return {
        ...prev,
        [field]: arr.includes(value)
          ? arr.filter((v) => v !== value)
          : [...arr, value],
      };
    });
  };

  const setSingle = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const canProceed = () => {
    const id = currentStep.id;
    if (isMulti)
      return (form[id as "interests" | "skills"] as string[]).length > 0;
    return !!(form[id as keyof FormState] as string);
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep((s) => s + 1);
    } else {
      saveAssessment(form as unknown as AssessmentAnswers);
      if (isAuthenticated) {
        void navigate({ to: "/recommendations" });
      } else {
        void navigate({ to: "/signup" });
      }
    }
  };

  const multiOptions = isMulti
    ? (currentStep.options as unknown as string[])
    : [];
  const singleOptions = !isMulti
    ? (currentStep.options as unknown as {
        value: string;
        label: string;
        desc: string;
      }[])
    : [];

  const fieldId = currentStep.id;
  const multiSelected = isMulti
    ? (form[fieldId as "interests" | "skills"] as string[])
    : [];
  const singleSelected = !isMulti
    ? (form[fieldId as keyof FormState] as string)
    : "";

  return (
    <div className="bg-background min-h-[calc(100vh-64px)] flex items-start">
      <PageWrapper narrow>
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-1">
            Career Assessment
          </h1>
          <p className="text-muted-foreground text-sm">
            Step {step + 1} of {STEPS.length}
          </p>
          {/* Progress bar */}
          <div className="mt-4 bg-muted rounded-full h-2 w-full">
            <div
              className="h-2 rounded-full bg-primary transition-all duration-500"
              style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
            />
          </div>
          {/* Step pills */}
          <div className="flex justify-center gap-1.5 mt-3">
            {STEPS.map((stepItem) => (
              <div
                key={stepItem.id}
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  STEPS.indexOf(stepItem) < step
                    ? "bg-primary"
                    : STEPS.indexOf(stepItem) === step
                      ? "bg-primary opacity-100"
                      : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>

        <Card className="shadow-elevated" data-ocid="assessment.step.card">
          <CardHeader>
            <CardTitle className="font-display text-xl text-foreground">
              {currentStep.title}
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              {currentStep.subtitle}
            </p>
          </CardHeader>
          <CardContent className="space-y-3">
            {isMulti && (
              <div
                className="flex flex-wrap gap-2"
                data-ocid="assessment.multi_options.list"
              >
                {multiOptions.map((opt) => {
                  const selected = multiSelected.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        toggleMulti(opt, fieldId as "interests" | "skills")
                      }
                      className={`transition-smooth rounded-full px-3 py-1.5 text-sm font-medium border ${
                        selected
                          ? "bg-primary text-primary-foreground border-primary shadow-card"
                          : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                      }`}
                      data-ocid={`assessment.option.${opt.toLowerCase().replace(/\s+/g, "_")}`}
                    >
                      {selected && (
                        <CheckCircle2 className="w-3.5 h-3.5 inline mr-1" />
                      )}
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}
            {!isMulti && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {singleOptions.map((opt) => {
                  const selected = singleSelected === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setSingle(fieldId, opt.value)}
                      className={`text-left p-4 rounded-xl border transition-smooth ${
                        selected
                          ? "border-primary bg-primary/8 shadow-card"
                          : "border-border bg-card hover:border-primary/40"
                      }`}
                      data-ocid={`assessment.option.${opt.value}`}
                    >
                      <div className="flex items-start gap-2">
                        {selected && (
                          <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        )}
                        <div>
                          <p
                            className={`text-sm font-semibold ${selected ? "text-primary" : "text-foreground"}`}
                          >
                            {opt.label}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {opt.desc}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Nav buttons */}
            <div className="flex justify-between pt-4">
              <Button
                variant="outline"
                onClick={() => setStep((s) => s - 1)}
                disabled={step === 0}
                data-ocid="assessment.prev.button"
              >
                <ArrowLeft className="w-4 h-4 mr-1" /> Back
              </Button>
              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                data-ocid="assessment.next.button"
              >
                {step === STEPS.length - 1 ? "Get My Results" : "Next"}
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Step tracker */}
        <div className="mt-4 flex flex-wrap gap-2 justify-center">
          {STEPS.map((s, i) => (
            <Badge
              key={s.id}
              variant={
                i < step ? "default" : i === step ? "secondary" : "outline"
              }
              className={`text-xs ${i < step ? "bg-success text-success-foreground" : ""}`}
            >
              {s.title
                .split("?")[0]
                .replace("What are your ", "")
                .replace("What's your ", "")
                .replace("How do you ", "")}
            </Badge>
          ))}
        </div>
      </PageWrapper>
    </div>
  );
}
