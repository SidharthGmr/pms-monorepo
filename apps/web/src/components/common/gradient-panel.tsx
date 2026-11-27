import { cn } from '@/lib/utils';

// Teal-to-navy accent wash with a soft glow in the top-right corner, used wherever a block
// should read as "the good half": the comparison card's Stocklivo side, the FAQ contact
// card. Shape, border, padding and spacing come from the caller via className.
export default function GradientPanel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('relative overflow-hidden bg-gradient-to-br from-secondary/15 via-card to-primary/10 rounded-xl p-6 lg:p-8', className)}>
      <div aria-hidden className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-secondary/15 blur-2xl" />
      <div className="relative">{children}</div>
    </div>
  );
}
