import Link from 'next/link';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
}

export default function PageHero({ title, subtitle, breadcrumb }: PageHeroProps) {
  return (
    <section className="bg-ink-50 border-b border-ink-100">
      <div className="container-wide pt-10 pb-12 md:pt-12 md:pb-16">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-500">
            <Link href="/" className="hover:text-ink-900 transition-colors">Home</Link>
            <span aria-hidden className="mx-2 text-ink-300">/</span>
            <span className="text-ink-700">{breadcrumb}</span>
          </nav>
        )}
        <h1 className="font-display text-3xl md:text-[2.75rem] font-bold text-ink-900 max-w-3xl leading-[1.1] tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-lg text-ink-600 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
        <div aria-hidden className="mt-8 h-1 w-12 bg-brand-green" />
      </div>
    </section>
  );
}
