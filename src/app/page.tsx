import Link from 'next/link';
import { getRecentContent, getContentByCategory } from '@/lib/content';
import { getLatestNews } from '@/lib/news';
import { getLatestBriefings, getLatestMonthlyBriefing, getTypeLabel } from '@/lib/briefings';
import CTASection from '@/components/CTASection';

function formatDate(date: string) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

const anchorFor = (category: string) => category.toLowerCase().replace(/\s+/g, '-');

const offerings = [
  {
    title: 'Benefits programs',
    desc: 'Group health, dental, vision, life, disability, and voluntary benefits, with the scale small employers rarely get on their own.',
    href: '/benefits-programs',
    cta: 'View programs',
  },
  {
    title: 'Benefits compliance',
    desc: 'Plain-language guidance on ACA reporting, ERISA, COBRA, HIPAA, mental health parity, and the employment laws around them.',
    href: '/resources#benefits',
    cta: 'Read the guides',
  },
  {
    title: 'Education and insights',
    desc: 'Monthly briefings, compliance alerts, trend reports, and the Employer Outlook to plan renewals and strategy.',
    href: '/briefings',
    cta: 'See briefings',
  },
  {
    title: 'Tools and HR support',
    desc: 'An AI-powered advisor, compliance checklists, policy reviews, and document tools for benefits and HR decisions.',
    href: '/tools',
    cta: 'Explore tools',
  },
];

const audiences = [
  {
    title: 'Employers',
    intro: 'Owners, HR, and finance leaders at organizations with 2-500 employees.',
    points: [
      'Offer benefits that compete with larger employers',
      'Stay ahead of ACA, ERISA, COBRA, and state rules',
      'Get answers without a full benefits department',
    ],
  },
  {
    title: 'Benefits professionals',
    intro: 'Benefits managers, brokers, and advisors who serve those employers.',
    points: [
      'Keep clients current with briefings and alerts',
      'Use plain-language guides and templates with clients',
      'Connect with peers working on the same problems',
    ],
  },
];

const tools = [
  { name: 'HR & Benefits Advisor', desc: 'Ask a benefits or HR question and get a clear answer.', href: '/tools/advisor' },
  { name: 'Compliance Checker', desc: 'A checklist built for your state, size, and industry.', href: '/tools/compliance-checker' },
  { name: 'Policy Reviewer', desc: 'Flag risks and gaps in a policy or plan document.', href: '/tools/policy-reviewer' },
  { name: 'Document Generator', desc: 'Draft employer notices, policies, and letters.', href: '/tools/document-generator' },
];

export default function HomePage() {
  const recent = getRecentContent(6);
  const byCategory = getContentByCategory();
  const latestNews = getLatestNews(4);
  const latestBriefing = getLatestMonthlyBriefing();
  const recentBriefings = getLatestBriefings(5).filter((b) => b.slug !== latestBriefing?.slug).slice(0, 3);

  const topicList = Object.entries(byCategory)
    .map(([category, items]) => ({ category, count: items.length }))
    .sort((a, b) => (a.category === 'Benefits' ? -1 : b.category === 'Benefits' ? 1 : b.count - a.count));

  return (
    <>
      {/* Hero */}
      <section className="border-b border-ink-100">
        <div className="container-wide pt-14 pb-12 md:pt-20 md:pb-16">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <p className="kicker mb-5">The employee benefits association</p>
              <h1 className="font-display text-4xl md:text-[3.25rem] font-bold text-ink-900 leading-[1.08] tracking-tight">
                Helping employers offer better employee benefits
              </h1>
              <p className="mt-6 text-lg text-ink-600 leading-relaxed max-w-xl">
                BenSync Association brings employers and benefits professionals the
                compliance guidance, education, tools, and group programs they need
                to build and manage employee benefits.
              </p>
              <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
                <Link href="/membership" className="btn-brand px-7">
                  Become a member
                </Link>
                <Link href="/benefits-programs" className="link-arrow">
                  Explore benefits programs
                </Link>
              </div>
            </div>

            {/* This month */}
            {latestBriefing && (
              <aside className="lg:col-span-5 border-t-4 border-brand-green bg-ink-50 p-7">
                <p className="text-xs font-semibold text-ink-500">
                  This month &middot; {getTypeLabel(latestBriefing.type)}
                </p>
                <Link href={`/briefings/${latestBriefing.slug}`} className="group block mt-3">
                  <h2 className="font-display text-xl font-bold text-ink-900 leading-snug group-hover:text-brand-green transition-colors">
                    {latestBriefing.title}
                  </h2>
                  <p className="mt-2 text-sm text-ink-600 leading-relaxed line-clamp-3">
                    {latestBriefing.description}
                  </p>
                </Link>
                {recentBriefings.length > 0 && (
                  <ul className="mt-6 divide-y divide-ink-200 border-t border-ink-200">
                    {recentBriefings.map((b) => (
                      <li key={b.slug}>
                        <Link href={`/briefings/${b.slug}`} className="group flex gap-4 py-3">
                          <span className="w-28 shrink-0 text-xs text-ink-500 pt-0.5">{getTypeLabel(b.type)}</span>
                          <span className="text-sm font-medium text-ink-800 leading-snug group-hover:text-brand-green transition-colors">
                            {b.title}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
                <Link href="/briefings" className="link-arrow mt-5 text-sm">
                  All briefings
                </Link>
              </aside>
            )}
          </div>
        </div>

        {/* Facts strip */}
        <div className="border-t border-ink-100">
          <dl className="container-wide grid grid-cols-2 md:grid-cols-4 text-sm">
            {[
              ['Founded', '2013, Burlington, Vermont'],
              ['Members in', 'All 50 states'],
              ['Organizations of', '2-500 employees'],
              ['Formerly', 'American Employers Alliance'],
            ].map(([term, value], i) => (
              <div
                key={term}
                className={`py-5 pr-4 ${i > 0 ? 'md:border-l md:border-ink-100 md:pl-6' : ''} ${i % 2 === 1 ? 'pl-4 border-l border-ink-100 md:pl-6' : ''}`}
              >
                <dt className="text-ink-500">{term}</dt>
                <dd className="font-semibold text-ink-900 mt-0.5">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* What we do */}
      <section className="section-padding">
        <div className="container-wide grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-ink-900 tracking-tight">
              What membership covers
            </h2>
            <p className="mt-4 text-ink-600 leading-relaxed">
              Benefits sit at the center of what we do. Everything else, from
              compliance to tools, exists to help members run those benefits well.
            </p>
            <Link href="/why-join" className="link-arrow mt-6 text-sm">
              Why members join
            </Link>
          </div>
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10">
            {offerings.map((item) => (
              <Link key={item.title} href={item.href} className="group block border-t border-ink-200 pt-5 pb-8">
                <h3 className="font-display text-lg font-bold text-ink-900 group-hover:text-brand-green transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-ink-600 leading-relaxed">{item.desc}</p>
                <span className="link-arrow mt-4 text-sm">{item.cta}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Who joins */}
      <section className="bg-ink-50 border-y border-ink-100 section-padding">
        <div className="container-wide">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-ink-900 tracking-tight max-w-2xl">
            Built for the people who run benefits
          </h2>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {audiences.map((a) => (
              <div key={a.title} className="bg-white border border-ink-200 p-7 md:p-8">
                <h3 className="font-display text-xl font-bold text-ink-900">{a.title}</h3>
                <p className="mt-2 text-sm text-ink-500">{a.intro}</p>
                <ul className="mt-6 space-y-3">
                  {a.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-ink-800">
                      <span aria-hidden className="mt-[0.6rem] h-px w-4 shrink-0 bg-brand-green" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
            <Link href="/membership" className="btn-primary">
              Become a member
            </Link>
            <Link href="/contact" className="link-arrow">
              Talk with our team
            </Link>
          </div>
        </div>
      </section>

      {/* Latest articles + topics */}
      <section className="section-padding">
        <div className="container-wide grid lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-8">
            <div className="flex items-baseline justify-between border-b-2 border-ink-900 pb-3 mb-8">
              <h2 className="font-display text-xl font-bold text-ink-900">Latest guidance</h2>
              <Link href="/resources" className="link-arrow text-sm">All articles</Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-x-10 gap-y-9">
              {recent.map((article) => (
                <Link key={article.slug} href={`/resources/${article.slug}`} className="group block">
                  <p className="text-xs font-semibold text-brand-green">{article.category}</p>
                  <h3 className="mt-1.5 font-display text-base font-bold text-ink-900 group-hover:text-brand-green transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-ink-600 mt-2 line-clamp-2 leading-relaxed">{article.description}</p>
                </Link>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="border-b-2 border-ink-900 pb-3 mb-2">
              <h2 className="font-display text-xl font-bold text-ink-900">Browse by topic</h2>
            </div>
            <ul className="divide-y divide-ink-100">
              {topicList.map((t) => (
                <li key={t.category}>
                  <Link
                    href={`/resources#${anchorFor(t.category)}`}
                    className="group flex items-center justify-between py-3 text-ink-800 hover:text-brand-green transition-colors"
                  >
                    <span className={t.category === 'Benefits' ? 'font-semibold' : ''}>{t.category}</span>
                    <span className="text-xs text-ink-400 tabular-nums">{t.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* News + member tools */}
      <section className="border-t border-ink-100 section-padding">
        <div className="container-wide grid lg:grid-cols-12 gap-12 lg:gap-16">
          {latestNews.length > 0 && (
            <div className="lg:col-span-5">
              <div className="flex items-baseline justify-between border-b-2 border-ink-900 pb-3">
                <h2 className="font-display text-xl font-bold text-ink-900">Employer news</h2>
                <Link href="/news" className="link-arrow text-sm">All news</Link>
              </div>
              <ul className="divide-y divide-ink-100">
                {latestNews.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/news/${item.slug}`} className="group block py-4">
                      <p className="text-xs text-ink-500">
                        {item.category}
                        {formatDate(item.date) && <> &middot; {formatDate(item.date)}</>}
                      </p>
                      <h3 className="mt-1 text-sm font-semibold text-ink-900 group-hover:text-brand-green transition-colors leading-snug">
                        {item.title}
                      </h3>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className={latestNews.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'}>
            <div className="flex items-baseline justify-between border-b-2 border-ink-900 pb-3">
              <h2 className="font-display text-xl font-bold text-ink-900">Member tools</h2>
              <Link href="/tools" className="link-arrow text-sm">Try a tool free</Link>
            </div>
            <ul className="grid sm:grid-cols-2 gap-x-10">
              {tools.map((tool) => (
                <li key={tool.name} className="border-b border-ink-100">
                  <Link href={tool.href} className="group block py-5">
                    <h3 className="text-sm font-semibold text-ink-900 group-hover:text-brand-green transition-colors">
                      {tool.name}
                    </h3>
                    <p className="text-sm text-ink-600 mt-1 leading-relaxed">{tool.desc}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-ink-500 leading-relaxed max-w-lg">
              Tools provide general guidance, not legal advice. Try them free;
              members get unlimited access.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
