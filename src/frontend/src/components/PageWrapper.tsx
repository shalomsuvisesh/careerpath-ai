interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
}

export function PageWrapper({
  children,
  className = "",
  narrow = false,
}: PageWrapperProps) {
  return (
    <div
      className={`${narrow ? "max-w-3xl" : "max-w-6xl"} mx-auto px-4 py-8 w-full fade-in-up ${className}`}
    >
      {children}
    </div>
  );
}
