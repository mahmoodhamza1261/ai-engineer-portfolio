export default function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="font-mono text-sm text-accent">{index}</span>
      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h2>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}
