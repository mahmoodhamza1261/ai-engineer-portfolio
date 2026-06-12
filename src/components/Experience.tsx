import { experience } from "@/data/content";
import SectionHeading from "@/components/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading index="02" title="Experience" />

        <div className="mt-12 space-y-12">
          {experience.map((job) => (
            <div key={job.company} className="grid gap-6 sm:grid-cols-4">
              <div className="sm:col-span-1">
                <h3 className="text-lg font-semibold">{job.company}</h3>
                <p className="mt-1 text-sm text-accent">{job.role}</p>
                <p className="mt-2 text-xs font-mono text-muted">{job.period}</p>
                <p className="text-xs font-mono text-muted">{job.location}</p>
              </div>
              <ul className="sm:col-span-3 space-y-3">
                {job.highlights.map((h, i) => (
                  <li key={i} className="flex gap-3 text-sm sm:text-base text-muted leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
