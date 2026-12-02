export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="border-b border-line pb-8">
      <h1 className="text-[22px] font-semibold leading-tight tracking-[-0.015em] text-ink">{title}</h1>
      {subtitle ? <p className="mt-2 text-[15px] text-muted">{subtitle}</p> : null}
    </header>
  );
}
