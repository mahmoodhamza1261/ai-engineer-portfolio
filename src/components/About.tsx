import { profile, stats } from "@/data/content";
import SectionHeading from "@/components/SectionHeading";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading index="01" title="About Me" />

        <div className="mt-10 grid gap-12 lg:grid-cols-3">
          <p className="lg:col-span-2 text-base sm:text-lg text-muted leading-relaxed">
            {profile.summary}
          </p>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-border bg-surface p-5">
                <div className="text-2xl sm:text-3xl font-bold text-gradient font-mono">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
