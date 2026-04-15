import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Brain,
  Map as MapIcon,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import { FitScoreBadge } from "../components/FitScoreBadge";
import { PageWrapper } from "../components/PageWrapper";
import { ProgressRing } from "../components/ProgressRing";

const FEATURE_HIGHLIGHTS = [
  {
    icon: Brain,
    title: "AI Career Assessment",
    description:
      "A 7-step quiz that maps your skills, interests, and goals to the perfect career paths.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Sparkles,
    title: "Personalized Matches",
    description:
      "Get ranked career recommendations with fit scores, salary ranges, and required skills.",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: MapIcon,
    title: "Learning Roadmaps",
    description:
      "Phase-by-phase learning plans with curated resources and progress tracking.",
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    icon: MessageSquare,
    title: "Interview Prep",
    description:
      "20 real-world questions across behavioral, technical, and situational categories.",
    color: "text-warning",
    bg: "bg-warning/10",
  },
];

const SAMPLE_CAREERS = [
  { title: "Software Engineer", score: 92, salary: "$95k–$165k" },
  { title: "AI/ML Engineer", score: 88, salary: "$110k–$185k" },
  { title: "Data Scientist", score: 85, salary: "$90k–$155k" },
];

export default function Landing() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-background border-b border-border">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_-20%,oklch(0.58_0.22_300/0.15),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_-10%_80%,oklch(0.68_0.2_200/0.12),transparent_60%)]" />
        <PageWrapper className="relative py-20 md:py-32 text-center flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-sm text-primary font-medium fade-in">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered Career Guidance
          </div>
          <h1 className="font-display font-bold text-4xl md:text-6xl text-foreground leading-tight max-w-3xl fade-in-up">
            AI-Powered Guidance to{" "}
            <span className="text-primary">Fast-Track</span> Your Dream Career.
          </h1>
          <p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            Unlock personalized career paths, skill roadmaps, and interview prep
            designed for modern professionals.
          </p>
          <div
            className="flex flex-col sm:flex-row items-center gap-3 fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <Button
              size="lg"
              asChild
              data-ocid="hero.get_started.primary_button"
            >
              <Link to="/assessment">
                Get Started for Free <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              data-ocid="hero.learn_more.secondary_button"
            >
              <Link to="/recommendations">See Sample Results</Link>
            </Button>
          </div>
        </PageWrapper>
      </section>

      {/* Career matches preview */}
      <section className="bg-muted/30 border-b border-border py-16">
        <PageWrapper>
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-2">
              Personalized Career Matches
            </h2>
            <p className="text-muted-foreground">
              Animated alignment for career-minded professionals.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {SAMPLE_CAREERS.map((career, i) => (
              <Card
                key={career.title}
                className="text-center shadow-card hover:shadow-hover transition-smooth"
                style={{ animationDelay: `${i * 0.1}s` }}
                data-ocid={`landing.career_preview.item.${i + 1}`}
              >
                <CardContent className="pt-6 pb-5 flex flex-col items-center gap-3">
                  <ProgressRing
                    percentage={career.score}
                    size={80}
                    color={
                      career.score >= 90
                        ? "primary"
                        : career.score >= 85
                          ? "accent"
                          : "success"
                    }
                  />
                  <div>
                    <p className="font-display font-semibold text-foreground text-sm">
                      {career.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {career.salary}
                    </p>
                  </div>
                  <FitScoreBadge score={career.score} size="sm" />
                </CardContent>
              </Card>
            ))}
          </div>
        </PageWrapper>
      </section>

      {/* Features */}
      <section className="bg-background py-16">
        <PageWrapper>
          <div className="text-center mb-10">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-2">
              Everything You Need to Succeed
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto">
              From assessment to offer — your AI career coach at every step.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FEATURE_HIGHLIGHTS.map((f, i) => (
              <Card
                key={f.title}
                className="shadow-card hover:shadow-hover transition-smooth group"
                style={{ animationDelay: `${i * 0.08}s` }}
                data-ocid={`landing.feature.item.${i + 1}`}
              >
                <CardContent className="pt-6 pb-5 flex gap-4">
                  <div
                    className={`w-10 h-10 rounded-xl ${f.bg} flex items-center justify-center flex-shrink-0`}
                  >
                    <f.icon className={`w-5 h-5 ${f.color}`} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-semibold text-foreground mb-1">
                      {f.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {f.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </PageWrapper>
      </section>

      {/* CTA */}
      <section className="bg-primary/5 border-t border-border py-16">
        <PageWrapper className="text-center flex flex-col items-center gap-5">
          <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground">
            Ready to discover your ideal career path?
          </h2>
          <p className="text-muted-foreground max-w-md">
            Take the 5-minute assessment and get AI-powered career matches
            tailored to you.
          </p>
          <Button
            size="lg"
            asChild
            data-ocid="cta.start_assessment.primary_button"
          >
            <Link to="/assessment">
              Start Free Assessment <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </PageWrapper>
      </section>
    </div>
  );
}
