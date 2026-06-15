type LogoProps = {
  variant?: "navy" | "white";
  className?: string;
};

/** Tooth-with-smile-and-sparkle mark, per Dr. Nida Khan brand kit. */
export default function Logo({ variant = "navy", className }: LogoProps) {
  const outline = variant === "white" ? "#FFFFFF" : "var(--navy)";
  const smile = "var(--peach)";
  const sparkle = "var(--sand)";

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      width="36"
      height="36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Dr. Nida Khan logo"
    >
      <path
        d="M32 8c-6 0-9 3-12 3-4 0-8-2-8 6 0 10 3 18 6 26 1.5 4 3 6 5 6 2.5 0 3-5 4-11 .5-3 1.5-5 5-5s4.5 2 5 5c1 6 1.5 11 4 11 2 0 3.5-2 5-6 3-8 6-16 6-26 0-8-4-6-8-6-3 0-6-3-12-3Z"
        stroke={outline}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M23 28c2.5 3 5.5 4.5 9 4.5s6.5-1.5 9-4.5"
        stroke={smile}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M50 10l1.6 4 4 1.6-4 1.6L50 21l-1.6-3.8-4-1.6 4-1.6Z"
        fill={sparkle}
      />
    </svg>
  );
}
