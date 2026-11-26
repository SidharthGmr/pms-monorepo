import { formatPrice } from '@/lib/format-price';
import { cn } from '@/lib/utils';
import { BellRing, Check, MessageCircle, Printer } from 'lucide-react';

// One small mock screen per feature tab, built from realistic shop data, so the panel shows
// the product itself instead of a stock photo. Amounts are fixed and chosen to add up.

function Frame({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-[0_20px_45px_-18px_rgb(15_23_42/0.25)]">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{title}</span>
        <span className="flex gap-1" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-muted-foreground/20" />
          <span className="h-2 w-2 rounded-full bg-muted-foreground/20" />
          <span className="h-2 w-2 rounded-full bg-muted-foreground/20" />
        </span>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

function BillingVisual() {
  const lines = [
    { name: 'Amul Butter 500g', qty: 2, amount: 590 },
    { name: 'Tata Salt 1kg', qty: 3, amount: 84 },
    { name: 'Maggi 12-pack', qty: 1, amount: 168 },
  ];
  return (
    <Frame title="New bill - counter 1">
      <div className="space-y-2 text-xs">
        {lines.map((line) => (
          <div key={line.name} className="flex items-center justify-between">
            <span className="font-medium text-foreground">
              {line.name} <span className="text-muted-foreground">x{line.qty}</span>
            </span>
            <span className="tabular-nums">{formatPrice(line.amount)}</span>
          </div>
        ))}
        <div className="flex items-center justify-between border-t border-dashed border-border pt-2 text-sm font-semibold">
          <span>Total with GST</span>
          <span className="tabular-nums">{formatPrice(993)}</span>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <span className="flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-[11px] font-semibold text-primary-foreground">
          <Printer className="h-3.5 w-3.5" />
          Print
        </span>
        <span className="flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-[11px] font-semibold text-foreground">
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp
        </span>
      </div>
    </Frame>
  );
}

function InventoryVisual() {
  const rows = [
    { name: 'Parle-G Gold 1kg', stock: 24, max: 60, low: false },
    { name: 'Fortune Oil 1L', stock: 5, max: 60, low: true },
    { name: 'Surf Excel 2kg', stock: 48, max: 60, low: false },
    { name: 'Colgate 200g', stock: 31, max: 60, low: false },
  ];
  return (
    <Frame title="Stock on hand">
      <div className="space-y-3">
        {rows.map((row) => (
          <div key={row.name} className="text-xs">
            <div className="flex items-center justify-between">
              <span className="font-medium text-foreground">{row.name}</span>
              <span className={cn('tabular-nums', row.low ? 'font-semibold text-warning' : 'text-muted-foreground')}>
                {row.stock} pcs{row.low ? ' - reorder' : ''}
              </span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
              <div className={cn('h-full rounded-full', row.low ? 'bg-warning' : 'bg-secondary')} style={{ width: `${(row.stock / row.max) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

function PaymentsVisual() {
  const parties = [
    { name: 'Gupta Traders', due: 12400, days: 14 },
    { name: 'Verma & Sons', due: 3250, days: 6 },
    { name: 'Nisha Kirana', due: 1800, days: 2 },
  ];
  return (
    <Frame title="Party dues">
      <div className="space-y-2.5 text-xs">
        {parties.map((party) => (
          <div key={party.name} className="flex items-center justify-between">
            <div>
              <p className="font-medium text-foreground">{party.name}</p>
              <p className="text-muted-foreground">{party.days} days overdue</p>
            </div>
            <span className="font-semibold tabular-nums">{formatPrice(party.due)}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-1.5 rounded-md bg-secondary/10 px-3 py-2 text-[11px] font-medium text-secondary">
        <BellRing className="h-3.5 w-3.5 shrink-0" />
        Reminder sent to Gupta Traders on WhatsApp
      </div>
    </Frame>
  );
}

function AccountingVisual() {
  const lines = [
    { account: 'Cash A/c', dr: 4586, cr: 0 },
    { account: 'Sales A/c', dr: 0, cr: 3984 },
    { account: 'Output CGST', dr: 0, cr: 301 },
    { account: 'Output SGST', dr: 0, cr: 301 },
  ];
  return (
    <Frame title="Journal - INV/25-26/0418">
      <table className="w-full text-xs">
        <thead>
          <tr className="text-left text-[10px] uppercase tracking-wider text-muted-foreground">
            <th className="pb-2 font-medium">Account</th>
            <th className="pb-2 text-right font-medium">Dr</th>
            <th className="pb-2 text-right font-medium">Cr</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {lines.map((line) => (
            <tr key={line.account}>
              <td className="py-1.5 font-medium text-foreground">{line.account}</td>
              <td className="py-1.5 text-right tabular-nums text-muted-foreground">{line.dr ? formatPrice(line.dr) : '-'}</td>
              <td className="py-1.5 text-right tabular-nums text-muted-foreground">{line.cr ? formatPrice(line.cr) : '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-success">
        <Check className="h-3.5 w-3.5" />
        Balanced - posted automatically with the bill
      </div>
    </Frame>
  );
}

function ReportsVisual() {
  const months = [
    { label: 'Jul', value: 52 },
    { label: 'Aug', value: 64 },
    { label: 'Sep', value: 58 },
    { label: 'Oct', value: 86 },
    { label: 'Nov', value: 74 },
  ];
  return (
    <Frame title="Sales - last 5 months">
      <div className="flex h-28 items-end gap-3">
        {months.map((month) => (
          <div key={month.label} className="flex flex-1 flex-col items-center gap-1.5">
            <div className="w-full rounded-t-sm bg-primary/80" style={{ height: `${month.value}%` }} />
            <span className="text-[10px] text-muted-foreground">{month.label}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 space-y-1 border-t border-border pt-3 text-xs">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Sales this month</span>
          <span className="font-semibold tabular-nums">{formatPrice(241300)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">GST payable after input credit</span>
          <span className="font-semibold tabular-nums">{formatPrice(18340)}</span>
        </div>
      </div>
    </Frame>
  );
}

function TeamVisual() {
  const staff = [
    { name: 'Rajesh (you)', role: 'Owner', access: 'Everything, all stores' },
    { name: 'Sunita', role: 'Manager', access: 'Reports, stock, purchases' },
    { name: 'Arun', role: 'Cashier', access: 'Billing only' },
  ];
  return (
    <Frame title="Staff access">
      <div className="space-y-2.5">
        {staff.map((person) => (
          <div key={person.name} className="flex items-center justify-between gap-3 text-xs">
            <div className="min-w-0">
              <p className="truncate font-medium text-foreground">{person.name}</p>
              <p className="truncate text-muted-foreground">{person.access}</p>
            </div>
            <span className="shrink-0 rounded-full border border-border bg-muted/60 px-2.5 py-0.5 text-[10px] font-semibold text-foreground">
              {person.role}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-4 border-t border-border pt-3 text-[11px] text-muted-foreground">Attendance and salary tracked in the same place.</p>
    </Frame>
  );
}

const VISUALS: Record<string, () => React.ReactNode> = {
  billing: BillingVisual,
  inventory: InventoryVisual,
  payments: PaymentsVisual,
  accounting: AccountingVisual,
  reports: ReportsVisual,
  team: TeamVisual,
};

export default function FeatureVisual({ featureKey }: { featureKey: string }) {
  const Visual = VISUALS[featureKey] ?? BillingVisual;
  return <Visual />;
}
