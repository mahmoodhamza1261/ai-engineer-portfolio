import { profile } from "@/data/content";

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-32">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="font-mono text-sm text-accent">07. What&apos;s Next?</p>
        <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight">
          Let&apos;s build something intelligent.
        </h2>
        <p className="mt-6 text-base sm:text-lg text-muted leading-relaxed">
          I&apos;m open to Senior AI Engineer roles and high-impact opportunities in LLMs, RAG
          systems, and applied AI. Reach out — I&apos;m happy to talk about your roadmap.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-accent px-8 py-3 text-sm font-semibold text-background hover:opacity-90 transition-opacity"
          >
            Say Hello
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-border px-8 py-3 text-sm font-semibold hover:border-accent hover:text-accent transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-border px-8 py-3 text-sm font-semibold hover:border-accent hover:text-accent transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
