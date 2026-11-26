import { cn } from '@/lib/utils';

// Shared header for every landing section except the hero. `center` is the full treatment
// (pill eyebrow, title, lead, teal rule); `left` drops the rule for split-column sections;
// `sm` is the compact variant for narrow side headers like the shop-types band.
type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: 'center' | 'left';
  size?: 'lg' | 'sm';
  className?: string;
};

export default function SectionHeader({ eyebrow, title, lead, align = 'center', size = 'lg', className }: SectionHeaderProps) {
  const centered = align === 'center';

  if (size === 'sm') {
    return (
      <div className={cn(centered && 'text-center', className)}>
        {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">{eyebrow}</p>}
        <h2 className={cn('text-xl font-semibold tracking-tight text-foreground', eyebrow && 'mt-2')}>{title}</h2>
        {lead && <p className="mt-2 text-sm text-muted-foreground">{lead}</p>}
      </div>
    );
  }

  return (
    <div className={cn(centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl', className)}>
      {eyebrow && (
        <p className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-3.5 py-1.5 text-[13px] font-semibold text-secondary">
          {eyebrow}
        </p>
      )}
      <h2 className={cn('text-3xl font-bold tracking-tight text-foreground sm:text-4xl', eyebrow && 'mt-4')}>{title}</h2>
      {lead && <p className={cn('mt-4 text-base leading-relaxed text-muted-foreground', centered && 'mx-auto max-w-xl')}>{lead}</p>}
      {centered && <span aria-hidden className="mx-auto mt-6 block h-1 w-14 rounded-full bg-secondary/60" />}
    </div>
  );
}
