import { services } from "@/content/site";
import { ArrowUpRight } from "lucide-react";

const tones = ["bg-plum text-cream", "bg-cream text-aubergine", "bg-sun text-aubergine", "bg-orchid text-ink"];

const ServiceGrid = () => (
  <div className="grid gap-4 md:grid-cols-2">
    {services.map((s, i) => (
      <a key={s.key} href={`/?service=${s.key}#book`} className={`group flex min-h-[260px] flex-col justify-between rounded-[var(--radius)] p-7 transition-transform hover:-translate-y-1 ${tones[i]}`}>
        <div className="flex items-start justify-between">
          <span className="label-mono opacity-75">{s.tag}</span>
          <ArrowUpRight className="transition-transform group-hover:rotate-45" />
        </div>
        <div>
          <h3 className="text-4xl md:text-5xl">{s.title}</h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed opacity-90">{s.body}</p>
        </div>
      </a>
    ))}
  </div>
);
export default ServiceGrid;
