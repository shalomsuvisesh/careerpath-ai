import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useNavigate } from "@tanstack/react-router";
import { AlertCircle, CheckCircle2, Sparkles } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

export default function Signup() {
  const navigate = useNavigate();
  const { signup, isAuthenticated } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    void navigate({ to: "/recommendations" });
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      const success = signup(email, name, password);
      if (success) {
        void navigate({ to: "/recommendations" });
      } else {
        setError("An account with that email already exists. Try logging in.");
      }
      setLoading(false);
    }, 700);
  };

  const passwordValid = password.length >= 6;

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gradient-to-br from-accent/5 via-background to-primary/5 p-4">
      <Card className="w-full max-w-md shadow-elevated">
        <CardHeader className="text-center pb-2">
          <div className="flex justify-center mb-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-card">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="font-display font-bold text-xl text-foreground">
            Create your account
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Start your AI-powered career journey today
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Johnson"
                required
                autoComplete="name"
                data-ocid="signup.name.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email address</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                autoComplete="email"
                data-ocid="signup.email.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min. 6 characters"
                required
                autoComplete="new-password"
                data-ocid="signup.password.input"
              />
              {password.length > 0 && (
                <p
                  className={`text-xs flex items-center gap-1 ${passwordValid ? "text-success" : "text-muted-foreground"}`}
                >
                  {passwordValid ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" /> Password looks
                      good
                    </>
                  ) : (
                    "At least 6 characters required"
                  )}
                </p>
              )}
            </div>
            {error && (
              <div
                className="flex items-center gap-2 text-sm text-destructive bg-destructive/10 rounded-lg p-3"
                data-ocid="signup.error_state"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}
            <Button
              type="submit"
              className="w-full"
              disabled={loading || !name || !email || !passwordValid}
              data-ocid="signup.submit_button"
            >
              {loading ? "Creating account…" : "Create free account"}
            </Button>
          </form>
          <p className="text-center text-sm text-muted-foreground mt-4">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary hover:underline"
              data-ocid="signup.login.link"
            >
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
