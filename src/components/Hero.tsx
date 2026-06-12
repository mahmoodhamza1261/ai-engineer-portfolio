import { profile } from "@/data/content";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-grid pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(94, 234, 212, 0.10), transparent 60%)",
        }}
      />
      <div className="relative mx-auto max-w-5xl px-6">
        <div className="animate-fade-up">
          <p className="font-mono text-sm text-accent mb-4">
            Hi, my name is
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight">
            {profile.name}
          </h1>
          <h2 className="mt-2 text-2xl sm:text-4xl font-semibold text-muted">
            {profile.seniorTitle}
          </h2>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-muted leading-relaxed">
            {profile.tagline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-background hover:opacity-90 transition-opacity"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-border px-6 py-3 text-sm font-semibold hover:border-accent hover:text-accent transition-colors"
            >
              Get in Touch
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted font-mono">
            <span className="inline-flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path
                  d="M12 22s8-4.5 8-11a8 8 0 1 0-16 0c0 6.5 8 11 8 11Z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="11" r="3" />
              </svg>
              {profile.location}
            </span>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 hover:text-accent transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {profile.email}
            </a>
            <span className="inline-flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {profile.phone}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
