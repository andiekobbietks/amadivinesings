import { Section } from "@/components/Section";

const performances = [
  {
    id: "7646482757291576599",
    url: "https://www.tiktok.com/@worship.unplugged/video/7646482757291576599",
  },
  {
    id: "7511755606022196502",
    url: "https://www.tiktok.com/@worship.unplugged/video/7511755606022196502",
  },
  {
    id: "7549704789144112407",
    url: "https://www.tiktok.com/@worship.unplugged/video/7549704789144112407",
  },
] as const;

const TikTokPerformances = () => (
  <Section id="performances" label="Selected performances" title="Watch Amadivine perform">
    <p className="max-w-2xl text-lg text-muted-foreground">
      Three selected performances by Anna, posted by Worship Unplugged. Playback starts only when you press play.
    </p>

    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {performances.map((performance, index) => (
        <article
          key={performance.id}
          className="mx-auto w-full max-w-[325px] rounded-[var(--radius)] border border-border bg-card p-3"
        >
          <div
            className="overflow-hidden rounded-xl bg-black"
            style={{ aspectRatio: "9 / 16" }}
          >
            <iframe
              src={`https://www.tiktok.com/player/v1/${performance.id}?controls=1&description=1&music_info=1&autoplay=0`}
              title={`Anna performance ${index + 1} on TikTok, posted by Worship Unplugged`}
              className="h-full w-full border-0"
              allow="encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
          <a
            href={performance.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Watch this performance on TikTok
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </article>
      ))}
    </div>
  </Section>
);

export default TikTokPerformances;
