'use client';

// On-this-page index for the legal shell. Scrolls with script instead of a hash jump so the
// address bar stays clean; smooth unless the visitor prefers reduced motion.
export default function LegalToc({ items }: { items: ReadonlyArray<{ id: string; heading: string }> }) {
  const scrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <nav aria-label="On this page" className="sticky top-24 rounded-xl border border-border bg-card p-5 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">On this page</p>
      <ol className="mt-3 space-y-2">
        {items.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(event) => {
                event.preventDefault();
                scrollTo(item.id);
              }}
              className="flex gap-2 text-[13px] font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <span className="tabular-nums text-secondary">{String(index + 1).padStart(2, '0')}</span>
              {item.heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
