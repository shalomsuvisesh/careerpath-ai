import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
} from "lucide-react";
import { useState } from "react";
import { PageWrapper } from "../components/PageWrapper";
import { useAppStore } from "../store/useAppStore";

const LEVEL_COLORS: Record<string, string> = {
  Beginner: "bg-success/15 text-success border-success/30",
  Intermediate: "bg-accent/15 text-accent border-accent/30",
  Advanced: "bg-primary/15 text-primary border-primary/30",
  Expert: "bg-warning/15 text-warning border-warning/30",
};

export default function Roadmap() {
  const learningPhases = useAppStore((s) => s.learningPhases);
  const updateModuleProgress = useAppStore((s) => s.updateModuleProgress);
  const selectedCareer = useAppStore((s) => s.selectedCareer);
  const [expandedPhase, setExpandedPhase] = useState<string>("phase-1");

  const totalModules = learningPhases.flatMap((p) => p.modules).length;
  const completedModules = learningPhases
    .flatMap((p) => p.modules)
    .filter((m) => m.completed).length;
  const overallProgress =
    totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

  return (
    <div className="bg-background">
      <PageWrapper>
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-1">
            Learning Roadmap
            {selectedCareer && (
              <span className="text-primary"> — {selectedCareer.title}</span>
            )}
          </h1>
          <p className="text-muted-foreground">
            Phase-by-phase curriculum to reach your career goals
          </p>
        </div>

        {/* Progress overview */}
        <Card className="mb-8 shadow-card" data-ocid="roadmap.progress.card">
          <CardContent className="pt-6 pb-5">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="text-center">
                <p className="font-display font-bold text-4xl text-primary">
                  {overallProgress}%
                </p>
                <p className="text-sm text-muted-foreground">Complete</p>
              </div>
              <div className="flex-1 w-full">
                <div className="flex justify-between text-xs text-muted-foreground mb-2">
                  <span>
                    {completedModules} of {totalModules} modules
                  </span>
                  <span>{learningPhases.length} phases</span>
                </div>
                <div className="bg-muted rounded-full h-3 w-full">
                  <div
                    className="h-3 rounded-full bg-primary transition-all duration-700"
                    style={{ width: `${overallProgress}%` }}
                  />
                </div>
                <div className="flex gap-4 mt-3">
                  {learningPhases.map((phase) => {
                    const phaseComplete = phase.modules.filter(
                      (m) => m.completed,
                    ).length;
                    const phasePct =
                      phase.modules.length > 0
                        ? Math.round(
                            (phaseComplete / phase.modules.length) * 100,
                          )
                        : 0;
                    return (
                      <div key={phase.id} className="flex-1 text-center">
                        <p className="text-xs font-semibold text-foreground">
                          {phasePct}%
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {phase.title}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Timeline */}
        <div className="space-y-4" data-ocid="roadmap.phases.list">
          {learningPhases.map((phase, phaseIdx) => {
            const isExpanded = expandedPhase === phase.id;
            const phaseComplete = phase.modules.filter(
              (m) => m.completed,
            ).length;
            const allDone = phaseComplete === phase.modules.length;

            return (
              <div
                key={phase.id}
                className="relative"
                data-ocid={`roadmap.phase.item.${phaseIdx + 1}`}
              >
                {/* Connector line */}
                {phaseIdx < learningPhases.length - 1 && (
                  <div className="absolute left-5 top-[52px] w-0.5 h-[calc(100%+16px)] bg-border z-0" />
                )}

                <Card
                  className={`shadow-card relative z-10 ${allDone ? "border-success/30" : ""}`}
                >
                  <button
                    type="button"
                    className="w-full text-left"
                    onClick={() => setExpandedPhase(isExpanded ? "" : phase.id)}
                    data-ocid={`roadmap.phase.toggle.${phaseIdx + 1}`}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${allDone ? "bg-success/20" : "bg-primary/10"}`}
                        >
                          {allDone ? (
                            <CheckCircle2 className="w-5 h-5 text-success" />
                          ) : (
                            <span className="font-display font-bold text-primary text-sm">
                              {phaseIdx + 1}
                            </span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <CardTitle className="font-display text-base text-foreground">
                              {phase.title}
                            </CardTitle>
                            <Badge
                              variant="outline"
                              className={`text-xs border ${LEVEL_COLORS[phase.level]}`}
                            >
                              {phase.level}
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {phaseComplete}/{phase.modules.length} modules
                            complete
                          </p>
                        </div>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                        )}
                      </div>
                    </CardHeader>
                  </button>

                  {isExpanded && (
                    <CardContent className="pt-0 space-y-3 border-t border-border">
                      {phase.modules.map((mod, modIdx) => (
                        <div
                          key={mod.id}
                          className={`p-4 rounded-xl border transition-smooth ${mod.completed ? "bg-success/5 border-success/20" : "bg-card border-border"}`}
                          data-ocid={`roadmap.module.item.${phaseIdx + 1}.${modIdx + 1}`}
                        >
                          <div className="flex items-start gap-3">
                            <button
                              type="button"
                              onClick={() =>
                                updateModuleProgress(
                                  phase.id,
                                  mod.id,
                                  !mod.completed,
                                )
                              }
                              className="mt-0.5 flex-shrink-0 hover:scale-110 transition-transform"
                              aria-label={
                                mod.completed
                                  ? "Mark incomplete"
                                  : "Mark complete"
                              }
                              data-ocid={`roadmap.module.checkbox.${phaseIdx + 1}.${modIdx + 1}`}
                            >
                              {mod.completed ? (
                                <CheckCircle2 className="w-5 h-5 text-success" />
                              ) : (
                                <Circle className="w-5 h-5 text-muted-foreground" />
                              )}
                            </button>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2 flex-wrap">
                                <h4
                                  className={`font-semibold text-sm ${mod.completed ? "text-success" : "text-foreground"} ${mod.completed ? "line-through opacity-75" : ""}`}
                                >
                                  {mod.title}
                                </h4>
                                <span className="text-xs text-muted-foreground">
                                  {mod.duration}
                                </span>
                              </div>
                              <div className="flex flex-wrap gap-1 mt-2">
                                {mod.topics.map((topic) => (
                                  <Badge
                                    key={topic}
                                    variant="secondary"
                                    className="text-xs"
                                  >
                                    {topic}
                                  </Badge>
                                ))}
                              </div>
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {mod.resources.map((res) => (
                                  <span
                                    key={res}
                                    className="inline-flex items-center gap-1 text-xs text-primary bg-primary/8 rounded px-2 py-0.5"
                                  >
                                    <BookOpen className="w-3 h-3" /> {res}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  )}
                </Card>
              </div>
            );
          })}
        </div>
      </PageWrapper>
    </div>
  );
}
