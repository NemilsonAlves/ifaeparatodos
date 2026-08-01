import { Reveal } from "@/components/ui/Reveal";
import type { TimelineEvent } from "@/lib/data/timeline";

export function Timeline({ events }: { events: TimelineEvent[] }) {
  return (
    <ol className="relative mx-auto max-w-3xl space-y-12 border-l border-gold/20 pl-8">
      {events.map((event, i) => (
        <Reveal key={`${event.year}-${i}`} delay={0.05}>
          <li className="relative">
            <span
              className="absolute -left-[41px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-gold bg-charcoal"
              aria-hidden
            />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">
              {event.year}
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-ivory">
              {event.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ivory/70">
              {event.description}
            </p>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}
