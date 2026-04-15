import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Clock,
  TrendingUp,
} from "lucide-react";
import { FitScoreBadge } from "../components/FitScoreBadge";
import { PageWrapper } from "../components/PageWrapper";
import { ProgressRing } from "../components/ProgressRing";
import { CAREER_PATHS } from "../data/mockData";
import { useAppStore } from "../store/useAppStore";

export default function Recommendations() {
  const careerMatches = useAppStore((s) => s.careerMatches);
  const assessmentComplete = useAppStore((s) => s.assessmentComplete);
  const bookmarkedCareers = useAppStore((s) => s.bookmarkedCareers);
  const bookmarkCareer = useAppStore((s) => s.bookmarkCareer);
  const unbookmarkCareer = useAppStore((s) => s.unbookmarkCareer);
  const setSelectedCareer = useAppStore((s) => s.setSelectedCareer);

  const careers = assessmentComplete ? careerMatches : CAREER_PATHS;

  const fmt = (n: number) =>
    n >= 1000 ? `$${Math.round(n / 1000)}k` : `$${n}`;

  return (
    <div className="bg-background">
      <PageWrapper>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-1">
              Career Recommendations
            </h1>
            <p className="text-muted-foreground">
              {assessmentComplete
                ? "Personalized matches based on your assessment"
                : "Sample career paths — take the assessment for personalized results"}
            </p>
          </div>
          {!assessmentComplete && (
            <Button
              asChild
              variant="outline"
              data-ocid="recommendations.take_assessment.button"
            >
              <Link to="/assessment">
                Take Assessment <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          )}
        </div>

        {/* Top match highlight */}
        {careers.length > 0 && (
          <Card
            className="mb-6 border-primary/20 bg-primary/5 shadow-elevated"
            data-ocid="recommendations.top_match.card"
          >
            <CardContent className="pt-6 pb-5">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                <ProgressRing
                  percentage={careers[0].fitScore}
                  size={100}
                  color="primary"
                />
                <div className="flex-1 min-w-0 text-center sm:text-left">
                  <div className="flex items-center gap-2 justify-center sm:justify-start mb-1">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span className="text-xs text-primary font-semibold uppercase tracking-wide">
                      Best Match
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-xl text-foreground">
                    {careers[0].title}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1 mb-3">
                    {careers[0].description}
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                    <FitScoreBadge score={careers[0].fitScore} />
                    <Badge variant="outline" className="text-sm">
                      {fmt(careers[0].salaryMin)} – {fmt(careers[0].salaryMax)}
                    </Badge>
                    <Badge variant="outline" className="text-sm">
                      <Clock className="w-3 h-3 mr-1" />
                      {careers[0].learningTime}
                    </Badge>
                  </div>
                </div>
                <Button
                  asChild
                  data-ocid="recommendations.top_match.view_roadmap.button"
                >
                  <Link
                    to="/roadmap"
                    onClick={() => setSelectedCareer(careers[0])}
                  >
                    View Roadmap
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* All careers grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          data-ocid="recommendations.careers.list"
        >
          {careers.map((career, i) => {
            const isBookmarked = bookmarkedCareers.includes(career.id);
            return (
              <Card
                key={career.id}
                className="shadow-card hover:shadow-hover transition-smooth group"
                data-ocid={`recommendations.career.item.${i + 1}`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-4 min-w-0">
                      <ProgressRing
                        percentage={career.fitScore}
                        size={60}
                        color={
                          career.fitScore >= 80
                            ? "primary"
                            : career.fitScore >= 70
                              ? "accent"
                              : "success"
                        }
                      />
                      <div className="min-w-0">
                        <h3 className="font-display font-semibold text-foreground truncate">
                          {career.title}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {career.category}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        isBookmarked
                          ? unbookmarkCareer(career.id)
                          : bookmarkCareer(career.id)
                      }
                      className="p-1.5 rounded-md hover:bg-muted transition-colors flex-shrink-0"
                      aria-label={
                        isBookmarked ? "Remove bookmark" : "Bookmark career"
                      }
                      data-ocid={`recommendations.bookmark.${i + 1}`}
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="w-4 h-4 text-primary" />
                      ) : (
                        <Bookmark className="w-4 h-4 text-muted-foreground" />
                      )}
                    </button>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 space-y-3">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {career.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {career.skills.slice(0, 4).map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="text-xs"
                      >
                        {skill}
                      </Badge>
                    ))}
                    {career.skills.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{career.skills.length - 4}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground">
                        {fmt(career.salaryMin)} – {fmt(career.salaryMax)}/yr
                      </span>
                      <span className="text-xs text-muted-foreground">
                        <Clock className="w-3 h-3 inline mr-0.5" />
                        {career.learningTime}
                      </span>
                    </div>
                    <FitScoreBadge
                      score={career.fitScore}
                      size="sm"
                      showLabel={false}
                    />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </PageWrapper>
    </div>
  );
}
