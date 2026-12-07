import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'Why Join BenSync Association',
  description:
    'Why employers and benefits professionals join BenSync Association: group benefits programs, benefits compliance support, education, and practical tools.',
};

const reasons = [
  {
    title: 'Offer better benefits through group programs',
    description:
      'Smaller employers rarely get the plan options or pricing that larger organizations do. Through BenSync Association\'s partners and private programs, members can access competitive health coverage and supplemental benefits with the scale of a group. Enrolling is always your choice.',
    details: [
      'Competitive group health coverage options',
      'Dental, vision, life, and disability coverage',
      'Voluntary and supplemental benefits',
      'Benefits administration support',
    ],
  },
  {
    title: 'Stay compliant with benefits and employment law',
    description:
      'Benefits rules change constantly, and so do the employment laws around them. BenSync Association monitors federal and state developments and turns them into plain-language guidance you can act on.',
    details: [
      'Alerts on ACA, ERISA, COBRA, HIPAA, and parity rules',
      'Plain-language guides for complex compliance topics',
      'State-by-state comparisons for multi-state employers',
      'Checklists and audit tools for self-assessment',
    ],
  },
  {
    title: 'Plan with better information',
    description:
      'Good benefits decisions start with knowing what is changing. Members receive regular briefings and analysis prepared by the BenSync Association Editorial Team.',
    details: [
      'Monthly employer briefings',
      'Compliance alerts and trend reports',
      'Industry snapshots',
      'The Employer Outlook dashboard',
    ],
  },
  {
    title: 'Get tools built for your size',
    description:
      'Most benefits and HR resources are written for large enterprises. BenSync Association tools and templates are designed for organizations with 2-500 employees and the professionals who support them.',
    details: [
      'AI-powered advisor and compliance checker',
      'Policy reviewer and document generator',
      'Employee handbook templates and policy guides',
      'Calculators, checklists, and planning worksheets',
    ],
  },
  {
    title: 'Reduce costs beyond benefits',
    description:
      'Group buying power doesn\'t stop at benefits. Members also access group rates on business insurance, professional services, and technology.',
    details: [
      'Workers\' compensation and risk management programs',
      'Business insurance with group pricing',
      'Discounted professional services',
      'Payroll, HR technology, and office supply programs',
    ],
  },
  {
    title: 'Join a national benefits community',
    description:
      'BenSync Association connects employers with each other and with the benefits professionals who serve them, so members can compare notes and learn what is working.',
    details: [
      'Peer networking opportunities',
      'Shared knowledge and best practices',
      'Advocacy for employer-friendly benefits policy',
      'A voice in the national conversation on benefits',
    ],
  },
];

export default function WhyJoinPage() {
  return (
    <>
      <PageHero
        title="Why Join BenSync Association"
        subtitle="Why employers and benefits professionals across the country rely on BenSync Association."
        breadcrumb="Why Join"
      />

      <section className="section-padding">
        <div className="container-wide">
          <div className="space-y-16">
            {reasons.map((reason, i) => (
              <div
                key={reason.title}
                className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-start ${
                  i % 2 === 1 ? 'lg:direction-rtl' : ''
                }`}
              >
                <div>
                  <span className="inline-block text-xs font-semibold text-brand-green bg-ink-50 px-3 py-1 rounded mb-4">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h2 className="text-2xl font-bold text-ink-900 mb-3">
                    {reason.title}
                  </h2>
                  <p className="text-ink-500 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
                <div className="bg-ink-50 rounded p-6 border border-ink-100">
                  <h3 className="text-sm font-semibold text-ink-700 mb-4 uppercase tracking-wide">
                    Includes
                  </h3>
                  <ul className="space-y-3">
                    {reason.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3 text-sm">
                        <svg
                          className="w-4 h-4 text-brand-green mt-0.5 shrink-0"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="text-ink-700">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick summary */}
      <section className="bg-ink-50 section-padding">
        <div className="container-narrow text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-ink-900 mb-6">
            Membership pays for itself
          </h2>
          <p className="text-ink-500 leading-relaxed max-w-2xl mx-auto mb-8">
            Between group benefits programs, compliance guidance that helps you
            avoid costly penalties, and tools that save your team time, most
            members find that BenSync Association membership pays for itself
            many times over.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/membership" className="btn-primary">
              View Membership Options
            </Link>
            <Link href="/contact" className="btn-secondary">
              Talk to Us
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
