import Link from 'next/link';

interface CTASectionProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function CTASection({
  title = 'Better benefits start with the right support',
  description = 'BenSync Association members get benefits compliance support, education, practical tools, and access to group benefits programs designed for organizations with 2-500 employees.',
  primaryLabel = 'Become a Member',
  primaryHref = '/membership',
  secondaryLabel = 'Learn More',
  secondaryHref = '/why-join',
}: CTASectionProps) {
  return (
    <section className="bg-ink-900">
      <div className="container-wide py-14 md:py-16 grid md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
            {title}
          </h2>
          <p className="mt-3 text-ink-300 max-w-xl leading-relaxed">
            {description}
          </p>
        </div>
        <div className="md:col-span-5 flex flex-col sm:flex-row md:justify-end gap-3">
          <Link
            href={primaryHref}
            className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-white bg-brand-green rounded-sm hover:bg-brand-green-dark transition-colors"
          >
            {primaryLabel}
          </Link>
          <Link
            href={secondaryHref}
            className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-white border border-ink-500 rounded-sm hover:border-white transition-colors"
          >
            {secondaryLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
