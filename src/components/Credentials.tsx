import { certifications, education, achievements } from "@/data/content";
import SectionHeading from "@/components/SectionHeading";

export default function Credentials() {
  return (
    <section id="credentials" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading index="06" title="Education & Certifications" />

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h3 className="text-sm font-mono text-accent">Education</h3>
            <p className="mt-4 font-semibold">{education.degree}</p>
            <p className="mt-1 text-sm text-muted">{education.school}</p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6 sm:col-span-1">
            <h3 className="text-sm font-mono text-accent">Certifications</h3>
            <ul className="mt-4 space-y-2">
              {certifications.map((cert) => (
                <li key={cert} className="flex gap-3 text-sm text-muted leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6 sm:col-span-1">
            <h3 className="text-sm font-mono text-accent">Achievements</h3>
            <ul className="mt-4 space-y-2">
              {achievements.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-muted leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
