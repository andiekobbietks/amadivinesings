import { cn } from "@/lib/utils";

/**
 * "Amadivine." — the bold full stop is the "period." mic-drop.
 * It sits a deliberate breath after the final E and cycles through the
 * colours of AMA (cream) and DIVINE (sun), with an orchid flash between.
 */
const Wordmark = ({ className }: { className?: string }) => (
  <span className={cn("display inline-flex items-baseline text-cream", className)} aria-label="Amadivine.">
    <span aria-hidden>Ama</span>
    <span aria-hidden className="text-sun">divine</span>
    <span aria-hidden className="period-dot" />
  </span>
);

export default Wordmark;
