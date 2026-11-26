import { SeoHead } from '../components/SeoHead';
import { PageBanner } from '../components/PageBanner';
import { COMPANY_INFO } from '../data/company';

export function PrivacyPolicyPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Privacy Policy', url: '/privacy-policy/' },
  ];

  return (
    <>
      <SeoHead
        title="Privacy Policy | Sunrise Enterprises Bengaluru"
        description="Privacy policy detailing how Sunrise Enterprises collects, uses, and protects enquiry and website usage information."
        canonicalPath="/privacy-policy/"
        breadcrumbs={breadcrumbs}
      />

      <PageBanner
        eyebrow="Legal & Data Handling Policy"
        title="Privacy Policy"
        description="How Sunrise Enterprises collects, uses, and safeguards business enquiry and website interaction information."
        breadcrumbs={breadcrumbs}
        backgroundImage="/assets/sunrise/50-scaled.webp"
        imageAlt="Precision tool room and metrology equipment backdrop"
        objectPosition="right center"
        variant="subtle"
        maxWidthClass="max-w-4xl"
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-[#4A5565] leading-relaxed">
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#231F20]">Information We Collect</h2>
            <p>
              In running and maintaining our website, Sunrise Enterprises may collect and process the following information:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>
                Information about your use of our site, including pages viewed and technical resources accessed.
              </li>
              <li>
                Information provided voluntarily by you when submitting a quotation request, product enquiry, or direct communication.
              </li>
              <li>
                Your name, mobile number, explicit contact consent, landing page URL, and enquiry chat transcript when you register to use the Sunrise Enterprises AI product assistant.
              </li>
              <li>
                Contact details you provide when communicating with our Bengaluru sales desk by phone, WhatsApp, email, or web form.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#231F20]">Use of Information</h2>
            <p>
              We use the information collected solely to respond to your business enquiries, prepare product quotations, and provide information relating to engineering tools, measuring instruments, and services you request from Sunrise Enterprises. Chat assistant leads and conversation transcripts are stored on our server solely so our Bengaluru sales desk can follow up on your tooling requirement. We do not sell your personal or company enquiry data to unrelated third parties.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#231F20]">Cookies &amp; Analytics</h2>
            <p>
              Cookies may be used to understand general site traffic and improve website usability without personally identifying visitors. You may configure your browser settings to decline cookies at any time.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-[#231F20]">Data Security &amp; Contact</h2>
            <p>
              We take reasonable measures to keep submitted enquiry records secure. For any questions regarding this policy or your submitted enquiry records, please contact Sunrise Enterprises at{' '}
              <a href={COMPANY_INFO.emails[0].href} className="text-[#0065B3] font-medium hover:underline">
                {COMPANY_INFO.emails[0].address}
              </a>{' '}
              or {COMPANY_INFO.addressPrimary.formatted}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
