import { j as jsxRuntimeExports } from "./index-4rrHaINq.js";
function PageWrapper({
  children,
  className = "",
  narrow = false
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `${narrow ? "max-w-3xl" : "max-w-6xl"} mx-auto px-4 py-8 w-full fade-in-up ${className}`,
      children
    }
  );
}
export {
  PageWrapper as P
};
