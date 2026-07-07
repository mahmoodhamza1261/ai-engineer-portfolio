import { publications } from "@/data/content";
import SectionHeading from "@/components/SectionHeading";

export default function Publications() {
  return (
    <section id="publications" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading index="04" title="Publications & Research" />

        <div className="mt-12 space-y-6">
          {publications.map((pub) => (
            <div
              key={pub.doi}
              className="rounded-2xl border border-border bg-surface p-6 sm:p-8 transition-all hover:border-accent/50"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-mono text-accent">
                  {pub.type}
                </span>
                <span className="text-xs font-mono text-muted">
                  {pub.venue} · {pub.date}
                </span>
              </div>

              <h3 className="mt-4 text-lg sm:text-xl font-semibold leading-snug">
                {pub.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                {pub.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {pub.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-3 py-1 text-xs font-mono text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-5">
                <a
                  href={pub.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:opacity-80 transition-opacity"
                >
                  Read the paper
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    <path d="M7 17 17 7M7 7h10v10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <span className="font-mono text-xs text-muted">DOI: {pub.doi}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
