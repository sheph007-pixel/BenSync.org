import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import MembershipForm from '@/components/MembershipForm';

export const metadata: Metadata = {
  title: 'Membership',
  description:
    'BenSync Association membership gives employers and benefits professionals access to group benefits programs, benefits compliance guidance, education, and employer tools.',
};

export default function MembershipPage() {
  return (
    <>
      <PageHero
        title="Membership"
        subtitle="Join a national network of employers and benefits professionals with access to the programs, guidance, and tools that make benefits easier to manage."
        breadcrumb="Membership"
      />

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Form */}
            <div>
              <h2 className="text-xl font-bold text-ink-900 mb-2">
                Become a member
              </h2>
              <p className="text-ink-500 mb-6">
                Complete the form below and we will be in touch to discuss how BenSync Association
                can support your organization.
              </p>
              <MembershipForm />
            </div>

            {/* Info sidebar */}
            <div>
              <h2 className="text-xl font-bold text-ink-900 mb-6">
                Why members join BenSync Association
              </h2>
              <div className="space-y-6">
                {[
                  {
                    title: 'Group benefits programs',
                    desc: 'Access to competitive health coverage, supplemental benefits, and preferred partner rates that are typically only available to larger organizations.',
                  },
                  {
                    title: 'Benefits compliance support',
                    desc: 'Plain-language guidance and alerts on ACA, ERISA, COBRA, HIPAA, and the federal, state, and local employment laws around them.',
                  },
                  {
                    title: 'Education and insights',
                    desc: 'Monthly briefings, compliance alerts, trend reports, and the Employer Outlook.',
                  },
                  {
                    title: 'Tools and HR resources',
                    desc: 'AI-powered tools, templates, checklists, and practical guides for benefits and HR decisions.',
                  },
                  {
                    title: 'A benefits community',
                    desc: 'Connect with employers and benefits professionals facing the same challenges. Share knowledge and learn from peers across the country.',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <svg className="w-5 h-5 text-brand-green mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <div>
                      <h3 className="font-semibold text-ink-900 text-sm">{item.title}</h3>
                      <p className="text-sm text-ink-500 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-ink-900 rounded p-6 text-white">
                <h3 className="font-semibold mb-2">Not sure if BenSync Association is right for you?</h3>
                <p className="text-sm text-ink-400 leading-relaxed mb-3">
                  We are happy to answer any questions about membership and how BenSync Association
                  supports employers of all sizes.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center text-sm font-semibold text-white hover:text-accent-300 transition-colors"
                >
                  Contact us &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What membership includes */}
      <section className="bg-ink-50 section-padding">
        <div className="container-wide">
          <SectionHeading
            title="What membership includes"
            centered
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Resource Center',
                desc: 'A growing library of guides, templates, checklists, and toolkits covering HR, compliance, hiring, operations, and more.',
              },
              {
                title: 'Compliance Alerts',
                desc: 'Timely notifications about employment law changes at the federal, state, and local level that affect your business.',
              },
              {
                title: 'Employer Tools',
                desc: 'Practical calculators, audit checklists, and planning worksheets for everyday employer tasks.',
              },
              {
                title: 'Programs and Savings',
                desc: 'Access to group purchasing programs for insurance, supplies, technology, and professional services.',
              },
              {
                title: 'Insights and Updates',
                desc: 'Regular articles and analysis on topics that matter to employers, written in plain language.',
              },
              {
                title: 'Peer Community',
                desc: 'Connect with other employers facing similar challenges, share knowledge, and learn from each other.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded border border-ink-100 p-6">
                <h3 className="font-semibold text-ink-900 mb-2">{item.title}</h3>
                <p className="text-sm text-ink-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
