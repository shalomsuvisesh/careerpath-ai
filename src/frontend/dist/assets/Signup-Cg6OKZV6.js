import { u as useNavigate, n as useAuth, r as reactExports, j as jsxRuntimeExports, S as Sparkles, B as Button, L as Link } from "./index-4rrHaINq.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-CaTHZkvP.js";
import { L as Label, I as Input } from "./label-DJxq3Lmt.js";
import { C as CircleCheck } from "./circle-check-B7X66zv1.js";
import { C as CircleAlert } from "./circle-alert-rT6VIVUD.js";
function Signup() {
  const navigate = useNavigate();
  const { signup, isAuthenticated } = useAuth();
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [error, setError] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  if (isAuthenticated) {
    void navigate({ to: "/recommendations" });
    return null;
  }
  const handleSubmit = (e) => {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[calc(100vh-64px)] flex items-center justify-center bg-gradient-to-br from-accent/5 via-background to-primary/5 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "w-full max-w-md shadow-elevated", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "text-center pb-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-5 h-5 text-primary-foreground" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display font-bold text-xl text-foreground", children: "Create your account" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Start your AI-powered career journey today" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "name", children: "Full name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "name",
              type: "text",
              value: name,
              onChange: (e) => setName(e.target.value),
              placeholder: "Alex Johnson",
              required: true,
              autoComplete: "name",
              "data-ocid": "signup.name.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "email", children: "Email address" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "email",
              type: "email",
              value: email,
              onChange: (e) => setEmail(e.target.value),
              placeholder: "you@example.com",
              required: true,
              autoComplete: "email",
              "data-ocid": "signup.email.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "password", children: "Password" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "password",
              type: "password",
              value: password,
              onChange: (e) => setPassword(e.target.value),
              placeholder: "Min. 6 characters",
              required: true,
              autoComplete: "new-password",
              "data-ocid": "signup.password.input"
            }
          ),
          password.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: `text-xs flex items-center gap-1 ${passwordValid ? "text-success" : "text-muted-foreground"}`,
              children: passwordValid ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" }),
                " Password looks good"
              ] }) : "At least 6 characters required"
            }
          )
        ] }),
        error && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-2 text-sm text-destructive bg-destructive/10 rounded-lg p-3",
            "data-ocid": "signup.error_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 flex-shrink-0" }),
              error
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            className: "w-full",
            disabled: loading || !name || !email || !passwordValid,
            "data-ocid": "signup.submit_button",
            children: loading ? "Creating account…" : "Create free account"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-sm text-muted-foreground mt-4", children: [
        "Already have an account?",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/login",
            className: "text-primary hover:underline",
            "data-ocid": "signup.login.link",
            children: "Sign in"
          }
        )
      ] })
    ] })
  ] }) });
}
export {
  Signup as default
};
