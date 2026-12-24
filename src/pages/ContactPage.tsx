import { MessageCircle, Mail, Phone } from 'lucide-react';
import {
  COMPANY_CONFIG,
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsAppUrl,
  getDisplayValue,
} from '../data/companyConfig';
import { RiverDivider } from '../components/RiverDivider';

interface ContactPageProps {
  onNotify: (message: string) => void;
}

export function ContactPage({ onNotify }: ContactPageProps) {
  const waUrl = buildWhatsAppUrl(
    'Hello Narmada Exim, I would like to enquire about your ingredient portfolio.'
  );
  const mailUrl = buildMailtoUrl('Ingredient Enquiry – Narmada Exim');
  const telUrl = buildTelUrl();

  const detailItems = [
    { label: 'Company Name', value: COMPANY_CONFIG.companyName },
    { label: 'Business Email', value: getDisplayValue(COMPANY_CONFIG.email) },
    { label: 'Phone Number', value: getDisplayValue(COMPANY_CONFIG.phone) },
    { label: 'WhatsApp Number', value: getDisplayValue(COMPANY_CONFIG.whatsappNumber) },
  ];

  function handleChannelClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string | null,
    channelLabel: string
  ) {
    if (!url) {
      e.preventDefault();
      onNotify(
        `Official ${channelLabel} will be active once configured in src/data/companyConfig.ts.`
      );
    }
  }

  return (
    <>
      <section className="relative bg-[#0f3a42] text-white py-12 overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-5 pb-4">
          <p className="font-heading text-[13px] font-bold tracking-[0.04em] text-[#e27a3f] mb-2">
            Direct Communication
          </p>
          <h1 className="text-[clamp(1.75rem,3vw,2.375rem)] font-bold text-white mb-3">
            Contact Us
          </h1>
          <p className="text-[#e6f2f4] max-w-[680px] text-[17px] m-0">
            Connect directly with Narmada Exim through WhatsApp, email or phone to discuss ingredient requirements, product specifications and availability.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <RiverDivider fill="#f4fafa" variant="banner" />
        </div>
      </section>

      <section className="py-12 md:py-16 bg-[#f4fafa]">
        <div className="max-w-[1200px] mx-auto px-5 grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-6 items-start">
          {/* Company Details Card */}
          <div className="bg-white border border-[#d8e6e8] rounded-[14px] p-6 md:p-7">
            <p className="font-heading text-[13px] font-bold tracking-[0.04em] text-[#118a99] mb-2">
              Company Details
            </p>
            <h2 className="text-[clamp(1.5rem,2.4vw,2rem)] font-bold text-[#0f3a42] mb-2">
              {COMPANY_CONFIG.companyName}
            </h2>
            <p className="text-[15px] text-[#3d5a60] m-0">
              Official contact details are managed centrally and displayed below once configured.
            </p>

            <ul className="list-none m-0 mt-6 p-0 flex flex-col gap-4">
              {detailItems.map((item, idx) => (
                <li
                  key={item.label}
                  className={`${
                    idx < detailItems.length - 1
                      ? 'pb-3 border-b border-[#d8e6e8]'
                      : ''
                  }`}
                >
                  <span className="block font-heading text-[12px] font-bold tracking-[0.04em] text-[#118a99] mb-0.5">
                    {item.label}
                  </span>
                  <span className="text-[15.5px] font-medium text-[#0f3a42]">
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Channel Cards */}
          <div className="flex flex-col gap-4">
            <article className="bg-white border border-[#d8e6e8] rounded-[10px] p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-[10px] bg-[#fce8da] text-[#b3561f] flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-[17px] font-bold text-[#0f3a42] mb-0.5">WhatsApp</h3>
                  <p className="text-[14.5px] text-[#3d5a60] m-0">
                    Start a direct conversation using Narmada Exim&apos;s official WhatsApp business number.
                  </p>
                </div>
              </div>
              <a
                href={waUrl || '#/contact'}
                target={waUrl ? '_blank' : undefined}
                rel={waUrl ? 'noopener noreferrer' : undefined}
                aria-disabled={!waUrl}
                onClick={(e) => handleChannelClick(e, waUrl, 'WhatsApp number')}
                className="inline-flex items-center justify-center font-heading text-[14.5px] font-semibold min-h-[44px] px-5 rounded-[6px] bg-[#b3561f] hover:bg-[#994718] text-white whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Chat on WhatsApp
              </a>
            </article>

            <article className="bg-white border border-[#d8e6e8] rounded-[10px] p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-[10px] bg-[#fce8da] text-[#b3561f] flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-[17px] font-bold text-[#0f3a42] mb-0.5">Email</h3>
                  <p className="text-[14.5px] text-[#3d5a60] m-0">
                    Write to our official business email address:{' '}
                    <strong className="font-semibold text-[#0f3a42]">
                      {getDisplayValue(COMPANY_CONFIG.email)}
                    </strong>
                  </p>
                </div>
              </div>
              <a
                href={mailUrl || '#/contact'}
                aria-disabled={!mailUrl}
                onClick={(e) => handleChannelClick(e, mailUrl, 'business email')}
                className="inline-flex items-center justify-center font-heading text-[14.5px] font-semibold min-h-[44px] px-5 rounded-[6px] bg-white border border-[#b9d1d5] text-[#0f3a42] hover:bg-[#f4fafa] hover:border-[#118a99] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Send Email
              </a>
            </article>

            <article className="bg-white border border-[#d8e6e8] rounded-[10px] p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-[10px] bg-[#fce8da] text-[#b3561f] flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-[17px] font-bold text-[#0f3a42] mb-0.5">Phone</h3>
                  <p className="text-[14.5px] text-[#3d5a60] m-0">
                    Call our official business telephone line:{' '}
                    <strong className="font-semibold text-[#0f3a42]">
                      {getDisplayValue(COMPANY_CONFIG.phone)}
                    </strong>
                  </p>
                </div>
              </div>
              <a
                href={telUrl || '#/contact'}
                aria-disabled={!telUrl}
                onClick={(e) => handleChannelClick(e, telUrl, 'phone number')}
                className="inline-flex items-center justify-center font-heading text-[14.5px] font-semibold min-h-[44px] px-5 rounded-[6px] bg-[#118a99] hover:bg-[#0f3a42] text-white whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                Call Us
              </a>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
