export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (<div className="mb-4"><h2 className="text-2xl font-bold">{title}</h2>{subtitle && <p className="mt-1 text-sm text-navy/80">{subtitle}</p>}</div>);
}
