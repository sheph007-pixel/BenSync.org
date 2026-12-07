import { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Frequently asked questions about BenSync Association membership, benefits programs, compliance resources, and tools.',
};

const faqs = [
  {
    category: 'About BenSync Association',
    items: [
      {
        q: 'What is the BenSync Association?',
        a: 'BenSync Association is a national association for employers and benefits professionals, founded in 2013 in Vermont. We help members offer competitive employee benefits, manage them with confidence, and stay compliant, with education, practical tools, and group programs. Our headquarters is at 159 Bank Street, Fourth Floor, Burlington, VT 05401, with a member services office in Vestavia Hills, Alabama.',
      },
      {
        q: 'Who is BenSync Association for?',
        a: 'BenSync Association serves employer groups with approximately 2-500 employees across all industries, and the professionals who run their benefits: owners, HR and benefits leaders, and the brokers and advisors who support them.',
      },
      {
        q: 'Is BenSync Association the same organization as American Employers Alliance?',
        a: 'Yes. American Employers Alliance is now BenSync Association. The organization, its members, and its 2013 founding are the same; the new name reflects our focus on employee benefits.',
      },
      {
        q: 'Is BenSync Association an insurance company?',
        a: 'No. BenSync Association is an association, not an insurance company or carrier. Employee benefits are our focus: we provide benefits compliance guidance, education, and tools, and members can access group benefits programs through our partners and private programs.',
      },
    ],
  },
  {
    category: 'Membership',
    items: [
      {
        q: 'What does BenSync Association membership include?',
        a: 'All members receive access to group benefits programs, benefits and employment compliance alerts, employer briefings, the Resource Center, HR templates and checklists, employer tools, and group purchasing programs.',
      },
      {
        q: 'How much does membership cost?',
        a: 'Contact us for current membership details. Most members find that the value of group programs and compliance resources more than covers the annual membership fee.',
      },
      {
        q: 'Is membership annual?',
        a: 'Yes. BenSync Association membership is on an annual basis. Contact us for current terms and conditions.',
      },
      {
        q: 'Do I need to buy insurance to be a member?',
        a: 'No. Membership never requires you to enroll in a benefits or insurance program. Members receive our compliance guidance, education, and tools whether or not they participate, and our group programs are there for members who want them.',
      },
    ],
  },
  {
    category: 'Resources & Tools',
    items: [
      {
        q: 'What kind of resources does BenSync Association provide?',
        a: 'Our Resource Center includes guides on employee benefits, benefits compliance, HR management, compliance checklists, hiring best practices, operational frameworks, policy templates, and more. We also publish regular insights and compliance updates. Resources are written specifically for employers - practical and actionable.',
      },
      {
        q: 'How often are resources updated?',
        a: 'Resources are reviewed and updated regularly, especially when employment laws change. We publish new resources and insights on an ongoing basis.',
      },
      {
        q: 'Can I use BenSync Association templates and tools in my business?',
        a: 'Yes. All resources in the member library are designed to be used directly in your business. Templates are customizable to your organization\'s needs. We always recommend having final documents reviewed by legal counsel for your specific state.',
      },
    ],
  },
  {
    category: 'Benefits & Programs',
    items: [
      {
        q: 'What benefits programs does BenSync Association offer?',
        a: 'BenSync Association members can access competitive employee benefits options through our network of partners and private programs. We also offer supplemental benefits such as dental, vision, life, and disability coverage, available to eligible members.',
      },
      {
        q: 'What cost-saving programs are available?',
        a: 'Members can access group purchasing programs for workers\' compensation, business insurance, payroll and HR technology, office supplies, professional services, and employee perks. These programs leverage our collective membership size to negotiate better rates.',
      },
      {
        q: 'Are benefits programs available in all states?',
        a: 'Program availability may vary by state due to regulatory differences. Contact us to discuss which programs are available in your state.',
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <>
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Common questions about BenSync Association, membership, resources, and programs."
        breadcrumb="FAQ"
      />

      <section className="section-padding">
        <div className="container-narrow">
          <div className="space-y-16">
            {faqs.map((section) => (
              <div key={section.category}>
                <h2 className="text-xl font-bold text-ink-900 mb-8 pb-3 border-b border-ink-100">
                  {section.category}
                </h2>
                <div className="space-y-8">
                  {section.items.map((faq) => (
                    <div key={faq.q}>
                      <h3 className="text-base font-semibold text-ink-900 mb-2">
                        {faq.q}
                      </h3>
                      <p className="text-ink-500 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-ink-50 rounded border border-ink-100 p-8 text-center">
            <h2 className="text-lg font-bold text-ink-900 mb-2">
              Still have questions?
            </h2>
            <p className="text-ink-500 mb-6">
              We&apos;re happy to help. Reach out and we&apos;ll respond within one business day.
            </p>
            <Link href="/contact" className="btn-primary">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
