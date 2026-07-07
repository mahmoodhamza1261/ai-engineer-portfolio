import { skills } from "@/data/content";
import SectionHeading from "@/components/SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading index="05" title="Skills & Tools" />

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.category} className="rounded-2xl border border-border bg-surface p-6">
              <h3 className="text-sm font-mono text-accent">{group.category}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-surface-hover px-3 py-1.5 text-xs text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
