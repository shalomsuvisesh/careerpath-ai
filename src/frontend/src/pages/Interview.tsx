import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Bookmark,
  BookmarkCheck,
  ChevronDown,
  ChevronUp,
  Filter,
  PlayCircle,
  Timer,
} from "lucide-react";
import { useState } from "react";
import { PageWrapper } from "../components/PageWrapper";
import {
  useAppStore,
  useInterviewQuestionsWithBookmarks,
} from "../store/useAppStore";
import type { InterviewQuestion } from "../types";

const CATEGORY_COLORS: Record<string, string> = {
  Behavioral: "bg-primary/15 text-primary border-primary/30",
  Technical: "bg-accent/15 text-accent border-accent/30",
  Situational: "bg-warning/15 text-warning border-warning/30",
};

function QuestionCard({ q, idx }: { q: InterviewQuestion; idx: number }) {
  const bookmarkQuestion = useAppStore((s) => s.bookmarkQuestion);
  const unbookmarkQuestion = useAppStore((s) => s.unbookmarkQuestion);
  const saveInterviewSession = useAppStore((s) => s.saveInterviewSession);
  const sessions = useAppStore((s) => s.interviewSessions);
  const [expanded, setExpanded] = useState(false);
  const [answer, setAnswer] = useState(
    sessions.find((s) => s.questionId === q.id)?.answer ?? "",
  );
  const [practicing, setPracticing] = useState(false);
  const [timer, setTimer] = useState(0);
  const [intervalId, setIntervalId] = useState<ReturnType<
    typeof setInterval
  > | null>(null);

  const startPractice = () => {
    setPracticing(true);
    setTimer(0);
    const id = setInterval(() => setTimer((t) => t + 1), 1000);
    setIntervalId(id);
  };

  const stopPractice = () => {
    if (intervalId) clearInterval(intervalId);
    saveInterviewSession({ questionId: q.id, answer, timeSpent: timer });
    setPracticing(false);
  };

  const formatTime = (s: number) =>
    `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  return (
    <Card
      className={`shadow-card transition-smooth ${expanded ? "shadow-elevated" : "hover:shadow-hover"}`}
      data-ocid={`interview.question.item.${idx + 1}`}
    >
      <button
        type="button"
        className="w-full text-left"
        onClick={() => setExpanded(!expanded)}
        data-ocid={`interview.question.toggle.${idx + 1}`}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1.5">
                <Badge
                  variant="outline"
                  className={`text-xs border ${CATEGORY_COLORS[q.category]}`}
                >
                  {q.category}
                </Badge>
                {sessions.find((s) => s.questionId === q.id) && (
                  <Badge variant="secondary" className="text-xs">
                    Practiced
                  </Badge>
                )}
              </div>
              <CardTitle className="font-body font-medium text-sm text-foreground leading-relaxed">
                {q.question}
              </CardTitle>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  q.bookmarked
                    ? unbookmarkQuestion(q.id)
                    : bookmarkQuestion(q.id);
                }}
                className="p-1.5 rounded-md hover:bg-muted transition-colors"
                aria-label={
                  q.bookmarked ? "Remove bookmark" : "Bookmark question"
                }
                data-ocid={`interview.bookmark.${idx + 1}`}
              >
                {q.bookmarked ? (
                  <BookmarkCheck className="w-4 h-4 text-primary" />
                ) : (
                  <Bookmark className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
              {expanded ? (
                <ChevronUp className="w-4 h-4 text-muted-foreground" />
              ) : (
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              )}
            </div>
          </div>
        </CardHeader>
      </button>

      {expanded && (
        <CardContent className="pt-0 border-t border-border space-y-4">
          <div className="p-3 rounded-lg bg-muted/50 border border-border">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
              Hint
            </p>
            <p className="text-sm text-foreground">{q.hint}</p>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor={`answer-${q.id}`}
                className="text-sm font-medium text-foreground"
              >
                Your Answer
              </label>
              {practicing && (
                <div className="flex items-center gap-2">
                  <Timer className="w-3.5 h-3.5 text-destructive pulse-subtle" />
                  <span className="text-sm font-mono text-destructive">
                    {formatTime(timer)}
                  </span>
                </div>
              )}
            </div>
            <Textarea
              id={`answer-${q.id}`}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your answer using the STAR method: Situation, Task, Action, Result..."
              className="min-h-[100px] text-sm resize-none"
              data-ocid={`interview.answer.textarea.${idx + 1}`}
            />
          </div>
          <div className="flex gap-2">
            {!practicing ? (
              <Button
                variant="outline"
                size="sm"
                onClick={startPractice}
                data-ocid={`interview.start_practice.button.${idx + 1}`}
              >
                <PlayCircle className="w-4 h-4 mr-1.5" /> Start Timer
              </Button>
            ) : (
              <Button
                size="sm"
                onClick={stopPractice}
                data-ocid={`interview.stop_practice.button.${idx + 1}`}
              >
                Save & Stop
              </Button>
            )}
            {!practicing && answer && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  saveInterviewSession({
                    questionId: q.id,
                    answer,
                    timeSpent: timer,
                  })
                }
                data-ocid={`interview.save_answer.button.${idx + 1}`}
              >
                Save Answer
              </Button>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  );
}

export default function Interview() {
  const questions = useInterviewQuestionsWithBookmarks();
  const sessions = useAppStore((s) => s.interviewSessions);
  const [activeTab, setActiveTab] = useState<
    "all" | "Behavioral" | "Technical" | "Situational" | "bookmarked"
  >("all");

  const filtered = questions.filter((q) => {
    if (activeTab === "all") return true;
    if (activeTab === "bookmarked") return q.bookmarked;
    return q.category === activeTab;
  });

  const stats = {
    total: questions.length,
    practiced: sessions.length,
    bookmarked: questions.filter((q) => q.bookmarked).length,
  };

  return (
    <div className="bg-background">
      <PageWrapper>
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-1">
            Interview Prep
          </h1>
          <p className="text-muted-foreground">
            Practice real-world questions across behavioral, technical, and
            situational scenarios.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            {
              label: "Questions",
              value: stats.total,
              color: "text-foreground",
            },
            {
              label: "Practiced",
              value: stats.practiced,
              color: "text-success",
            },
            {
              label: "Bookmarked",
              value: stats.bookmarked,
              color: "text-primary",
            },
          ].map((stat, i) => (
            <Card
              key={stat.label}
              className="shadow-card text-center"
              data-ocid={`interview.stat.item.${i + 1}`}
            >
              <CardContent className="pt-4 pb-4">
                <p className={`font-display font-bold text-2xl ${stat.color}`}>
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="mb-6 flex items-center gap-2 flex-wrap">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <Tabs
            value={activeTab}
            onValueChange={(v) => setActiveTab(v as typeof activeTab)}
          >
            <TabsList>
              <TabsTrigger value="all" data-ocid="interview.filter.all.tab">
                All ({questions.length})
              </TabsTrigger>
              <TabsTrigger
                value="Behavioral"
                data-ocid="interview.filter.behavioral.tab"
              >
                Behavioral
              </TabsTrigger>
              <TabsTrigger
                value="Technical"
                data-ocid="interview.filter.technical.tab"
              >
                Technical
              </TabsTrigger>
              <TabsTrigger
                value="Situational"
                data-ocid="interview.filter.situational.tab"
              >
                Situational
              </TabsTrigger>
              <TabsTrigger
                value="bookmarked"
                data-ocid="interview.filter.bookmarked.tab"
              >
                <Bookmark className="w-3.5 h-3.5 mr-1" /> Saved
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Questions */}
        {filtered.length === 0 ? (
          <div
            className="text-center py-16 text-muted-foreground"
            data-ocid="interview.questions.empty_state"
          >
            <Bookmark className="w-8 h-8 mx-auto mb-2 opacity-40" />
            <p className="font-medium">No questions here yet</p>
            <p className="text-sm mt-1">
              Bookmark questions to save them for quick review
            </p>
          </div>
        ) : (
          <div className="space-y-3" data-ocid="interview.questions.list">
            {filtered.map((q, i) => (
              <QuestionCard key={q.id} q={q} idx={i} />
            ))}
          </div>
        )}
      </PageWrapper>
    </div>
  );
}
