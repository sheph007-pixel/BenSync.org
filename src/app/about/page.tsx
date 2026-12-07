import { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: 'About BenSync Association',
  description:
    'BenSync Association (formerly American Employers Alliance) is a national association for employers and benefits professionals, founded in 2013.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About BenSync Association"
        subtitle="A national association for employers and the professionals who build and manage employee benefits."
        breadcrumb="About"
      />

      <section className="section-padding">
        <div className="container-narrow">
          <div className="prose-content">
            <h2>Our Mission</h2>
            <p>
              BenSync Association helps employers offer better employee benefits
              and manage them with confidence. We give employers and benefits
              professionals the compliance guidance, education, tools, and group
              programs that are usually only available to much larger
              organizations. We serve organizations with approximately 2-500
              employees across all industries.
            </p>

            <h2>Who We Are</h2>
            <p>
              Founded in 2013, BenSync Association is a national association
              incorporated in the State of Vermont. Until recently we were known
              as American Employers Alliance. The organization, its members, and
              its mission are the same; the new name reflects what our members
              care about most: employee benefits.
            </p>
            <p>
              Our headquarters is located at 159 Bank Street, Fourth Floor,
              Burlington, VT 05401, with a member services office at 2828 Old
              280 Ct, Vestavia Hills, AL 35243. We are not an insurance company,
              a staffing agency, or a consulting firm. We are an association,
              built by employers, for employers.
            </p>

            <h2>Who Joins</h2>
            <p>
              Our members are employer groups and the people who run their
              benefits: owners, HR and benefits leaders, and the brokers and
              advisors who support them. Members range from small businesses to
              established organizations, typically with 2-500 employees. What
              they share is a need to offer competitive benefits, control costs,
              and stay compliant as the rules change.
            </p>

            <h2>What We Do</h2>
            <ul>
              <li>
                <strong>Benefits programs</strong> - Access to competitive group
                health coverage, supplemental benefits, and risk management
                programs through our partners and private programs.
              </li>
              <li>
                <strong>Benefits compliance</strong> - Timely updates,
                plain-language guides, and practical checklists on ACA reporting,
                ERISA, COBRA, HIPAA, mental health parity, and the federal and
                state employment laws that surround them.
              </li>
              <li>
                <strong>Education and insights</strong> - Monthly employer
                briefings, compliance alerts, trend reports, and the Employer
                Outlook to help members plan renewals and strategy.
              </li>
              <li>
                <strong>Employer tools</strong> - AI-powered advisors,
                calculators, audit templates, and planning worksheets for
                organizations without large benefits or HR departments.
              </li>
              <li>
                <strong>HR resources and cost savings</strong> - A resource
                library for everyday HR situations, plus group purchasing on
                insurance, technology, and professional services.
              </li>
            </ul>

            <h2>Our Approach</h2>
            <p>
              Benefits are at the center of what we do, but membership is not a
              sales channel. Members receive our compliance guidance, education,
              and tools whether or not they enroll in a program. Our group
              programs exist for members who want the buying power of a larger
              organization.
            </p>

            <h2>National Reach</h2>
            <p>
              BenSync Association serves employers in all 50 states. Benefits and
              employment rules vary significantly from state to state, so our
              resources address both federal requirements and the state-level
              differences that create the most confusion and risk.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
