import { ReactNode } from "react";

export const Section = ({ id, label, title, children, className = "" }: { id?: string; label?: string; title?: ReactNode; children: ReactNode; className?: string }) => (
  <section id={id} className={`border-t border-border px-5 py-20 md:py-28 ${className}`}>
    <div className="mx-auto max-w-6xl">
      {label && <p className="label-mono text-muted-foreground">({label})</p>}
      {title && <h2 className="mb-10 mt-2 text-5xl md:text-7xl">{title}</h2>}
      {children}
    </div>
  </section>
);
