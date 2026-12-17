import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// Has to match --duration-quick in styles.css.
const EXIT_MS = 150;

const Check = () => (
  <span aria-hidden="true" className="t-success-check">
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
    >
      <path d="M3 8.5 6.5 12 13 4.5" />
    </svg>
  </span>
);

/** The old label leaves upwards, then the new one comes in from below. */
const SubmitLabel = ({ label, done }: { label: string; done: boolean }) => {
  // `swapped` keeps the first label still when the page loads.
  const [shown, setShown] = useState({ label, done, swapped: false });
  const leaving = shown.label !== label;

  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => setShown({ label, done, swapped: true }), EXIT_MS);
    return () => clearTimeout(timer);
  }, [leaving, label, done]);

  return (
    <span
      key={shown.label}
      className={cn("t-text-swap", shown.swapped && "is-entering", leaving && "is-exit")}
    >
      {shown.done && <Check />}
      {shown.label}
    </span>
  );
};

export default SubmitLabel;
