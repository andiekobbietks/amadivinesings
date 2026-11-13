import { cn } from "@/lib/utils";

/**
 * "Amadivine." — the bold full stop is the "period." mic-drop.
 * It sits tight after the final E, in the cream of "Ama".
 */
const Wordmark = ({ className }: { className?: string }) => (
  <span className={cn("display inline-flex items-baseline text-cream", className)} aria-label="Amadivine.">
    <span aria-hidden>Ama</span>
    <span aria-hidden className="text-sun">divine</span>
    <span aria-hidden className="period-dot" />
  </span>
);

export default Wordmark;
