import { INDUSTRIES } from '@/data/landing.config';
import Image from 'next/image';
import SectionHeader from './SectionHeader';

export default function Industries() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-muted/40 py-14 lg:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(hsl(var(--primary)/0.1)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"
      />
      <div className="container relative">
        <SectionHeader
          className=""
          eyebrow="Who it is for"
          title="Made for every kind of shop"
          lead="Item masters, tax rates and print formats come pre-set for the trade you pick during setup."
        />

        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {INDUSTRIES.slice(0, 5).map((industry) => (
            <li
              key={industry.label}
              className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="overflow-hidden">
                <Image
                  src={industry.image}
                  alt={industry.alt}
                  width={800}
                  height={600}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="flex items-center gap-2 px-3.5 py-3 text-sm font-medium text-foreground">
                <industry.icon className="h-4 w-4 shrink-0 text-secondary" />
                {industry.label}
              </p>
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
          {INDUSTRIES.slice(5).map((industry) => (
            <li
              key={industry.label}
              className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm"
            >
              <industry.icon className="h-4 w-4 shrink-0 text-secondary" />
              {industry.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
