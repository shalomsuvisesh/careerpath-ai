import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  Bookmark,
  Calendar,
  Mail,
  MessageSquare,
  RotateCcw,
  User,
} from "lucide-react";
import { PageWrapper } from "../components/PageWrapper";
import { ProgressRing } from "../components/ProgressRing";
import { useAuth } from "../hooks/useAuth";
import { useAppStore } from "../store/useAppStore";

export default function Account() {
  const { user } = useAuth();
  const assessmentComplete = useAppStore((s) => s.assessmentComplete);
  const careerMatches = useAppStore((s) => s.careerMatches);
  const bookmarkedCareers = useAppStore((s) => s.bookmarkedCareers);
  const interviewSessions = useAppStore((s) => s.interviewSessions);
  const learningPhases = useAppStore((s) => s.learningPhases);
  const resetProgress = useAppStore((s) => s.resetProgress);

  const completedModules = learningPhases
    .flatMap((p) => p.modules)
    .filter((m) => m.completed).length;
  const totalModules = learningPhases.flatMap((p) => p.modules).length;
  const overallProgress =
    totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

  return (
    <div className="bg-background">
      <PageWrapper>
        <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-8">
          My Account
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Profile card */}
          <Card
            className="shadow-card md:col-span-1"
            data-ocid="account.profile.card"
          >
            <CardContent className="pt-6 flex flex-col items-center text-center gap-4">
              <Avatar className="w-20 h-20">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-display font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-display font-semibold text-lg text-foreground">
                  {user?.name}
                </h2>
                <div className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground mt-1">
                  <Mail className="w-3.5 h-3.5" />
                  <span className="truncate max-w-[180px]">{user?.email}</span>
                </div>
                {user?.createdAt && (
                  <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground mt-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Joined {formatDate(user.createdAt)}</span>
                  </div>
                )}
              </div>
              <Button
                variant="outline"
                size="sm"
                asChild
                className="w-full"
                data-ocid="account.settings.button"
              >
                <Link to="/settings">
                  <User className="w-4 h-4 mr-2" /> Edit Profile
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Stats grid */}
          <div className="md:col-span-2 grid grid-cols-2 gap-4">
            {[
              {
                label: "Assessment",
                value: assessmentComplete ? "Complete" : "Not taken",
                icon: User,
                color: assessmentComplete
                  ? "text-success"
                  : "text-muted-foreground",
                badge: assessmentComplete ? "success" : undefined,
                href: "/assessment",
              },
              {
                label: "Career Matches",
                value: careerMatches.length.toString(),
                icon: Bookmark,
                color: "text-primary",
                href: "/recommendations",
              },
              {
                label: "Bookmarked",
                value: bookmarkedCareers.length.toString(),
                icon: Bookmark,
                color: "text-accent",
                href: "/recommendations",
              },
              {
                label: "Interview Sessions",
                value: interviewSessions.length.toString(),
                icon: MessageSquare,
                color: "text-warning",
                href: "/interview",
              },
            ].map((stat, i) => (
              <Card
                key={stat.label}
                className="shadow-card hover:shadow-hover transition-smooth cursor-pointer"
                data-ocid={`account.stat.item.${i + 1}`}
              >
                <CardContent className="pt-5 pb-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">
                        {stat.label}
                      </p>
                      <p
                        className={`font-display font-bold text-xl ${stat.color}`}
                      >
                        {stat.value}
                      </p>
                    </div>
                    <stat.icon
                      className={`w-4 h-4 ${stat.color} opacity-70 mt-1`}
                    />
                  </div>
                  <Link
                    to={stat.href}
                    className="text-xs text-primary hover:underline mt-2 inline-block"
                  >
                    View →
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Learning progress */}
        <Card
          className="mt-6 shadow-card"
          data-ocid="account.learning_progress.card"
        >
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="font-display text-base text-foreground flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-primary" /> Learning Progress
              </CardTitle>
              <Badge variant="secondary">
                {completedModules}/{totalModules} modules
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-0 flex items-center gap-6">
            <ProgressRing
              percentage={overallProgress}
              size={80}
              color="primary"
            />
            <div className="flex-1">
              <div className="space-y-2">
                {learningPhases.map((phase) => {
                  const done = phase.modules.filter((m) => m.completed).length;
                  const pct =
                    phase.modules.length > 0
                      ? Math.round((done / phase.modules.length) * 100)
                      : 0;
                  return (
                    <div key={phase.id}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-foreground font-medium">
                          {phase.title}
                        </span>
                        <span className="text-muted-foreground">
                          {done}/{phase.modules.length}
                        </span>
                      </div>
                      <div className="bg-muted rounded-full h-1.5">
                        <div
                          className="h-1.5 rounded-full bg-primary transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Danger zone */}
        <Card
          className="mt-6 shadow-card border-destructive/20"
          data-ocid="account.danger.card"
        >
          <CardHeader>
            <CardTitle className="font-display text-base text-destructive">
              Reset Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              Clear all assessment answers, career matches, learning progress,
              and interview sessions. This cannot be undone.
            </p>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => {
                if (
                  window.confirm(
                    "Are you sure? This will reset all your progress.",
                  )
                )
                  resetProgress();
              }}
              data-ocid="account.reset_progress.delete_button"
            >
              <RotateCcw className="w-4 h-4 mr-2" /> Reset All
            </Button>
          </CardContent>
        </Card>
      </PageWrapper>
    </div>
  );
}
