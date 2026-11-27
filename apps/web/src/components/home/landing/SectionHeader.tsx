import { CardDescription, CardTitle } from '@/components/ui/card';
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
        <CardTitle className={cn('text-xl font-semibold tracking-tight text-foreground', eyebrow && 'mt-2')}>{title}</CardTitle>
        {lead && <CardDescription className="mt-2 text-sm text-muted-foreground">{lead}</CardDescription>}
      </div>
    );
  }

  return (
    <div className={cn(centered ? ' text-center' : '', className)}>
      {eyebrow && (
        <CardDescription className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-secondary/10 px-3.5 py-1.5 text-[13px] font-semibold text-secondary">
          {eyebrow}
        </CardDescription>
      )}
      <CardTitle className={cn('text-3xl font-bold tracking-tight text-foreground sm:text-5xl', eyebrow && 'mt-4')}>{title}</CardTitle>
      {lead && <CardDescription className={cn('mt-4 text-lg leading-relaxed text-muted-foreground', centered && '')}>{lead}</CardDescription>}
      {centered && <span aria-hidden className="mx-auto mt-6 block h-1 w-14 rounded-full bg-secondary/60" />}
    </div>
  );
}
