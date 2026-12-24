import { MessageCircle, Mail, Phone } from 'lucide-react';
import {
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsAppUrl,
} from '../data/companyConfig';

interface ContactActionsProps {
  productName?: string;
  onNotify: (message: string) => void;
  className?: string;
  showIcons?: boolean;
}

export function ContactActions({
  productName,
  onNotify,
  className = '',
  showIcons = true,
}: ContactActionsProps) {
  const waMessage = productName
    ? `Hello, I would like to know more about ${productName}.`
    : 'Hello Narmada Exim, I would like to enquire about your ingredient portfolio.';
  const mailSubject = productName
    ? `Product Information – ${productName}`
    : 'Ingredient Enquiry – Narmada Exim';

  const waUrl = buildWhatsAppUrl(waMessage);
  const mailUrl = buildMailtoUrl(mailSubject);
  const telUrl = buildTelUrl();

  function handleActionClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string | null,
    channelName: string
  ) {
    if (!url) {
      e.preventDefault();
      onNotify(
        `Official ${channelName} will be active once configured in company settings.`
      );
    }
  }

  return (
    <div className={`flex flex-wrap gap-2.5 ${className}`}>
      <a
        href={waUrl || '#/contact'}
        target={waUrl ? '_blank' : undefined}
        rel={waUrl ? 'noopener noreferrer' : undefined}
        aria-disabled={!waUrl}
        title={waUrl ? undefined : 'Official WhatsApp number will be available once configured.'}
        onClick={(e) => handleActionClick(e, waUrl, 'WhatsApp number')}
        className={`inline-flex items-center justify-center gap-2 font-heading text-[14.5px] font-semibold min-h-[44px] px-5 rounded-[6px] text-white whitespace-nowrap shrink-0 transition-colors duration-150 ${
          waUrl
            ? 'bg-[#b3561f] hover:bg-[#994718]'
            : 'bg-[#b3561f]/80 hover:bg-[#994718] cursor-pointer'
        }`}
      >
        {showIcons && <MessageCircle className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />}
        <span>Chat on WhatsApp</span>
      </a>

      <a
        href={mailUrl || '#/contact'}
        aria-disabled={!mailUrl}
        title={mailUrl ? undefined : 'Official business email will be available once configured.'}
        onClick={(e) => handleActionClick(e, mailUrl, 'business email')}
        className={`inline-flex items-center justify-center gap-2 font-heading text-[14.5px] font-semibold min-h-[44px] px-5 rounded-[6px] bg-white text-[#0f3a42] border border-[#b9d1d5] whitespace-nowrap shrink-0 transition-colors duration-150 ${
          mailUrl
            ? 'hover:bg-[#f4fafa] hover:border-[#118a99]'
            : 'opacity-85 hover:bg-[#f4fafa] hover:border-[#118a99] cursor-pointer'
        }`}
      >
        {showIcons && <Mail className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />}
        <span>Send Email</span>
      </a>

      <a
        href={telUrl || '#/contact'}
        aria-disabled={!telUrl}
        title={telUrl ? undefined : 'Official business phone number will be available once configured.'}
        onClick={(e) => handleActionClick(e, telUrl, 'phone number')}
        className={`inline-flex items-center justify-center gap-2 font-heading text-[14.5px] font-semibold min-h-[44px] px-5 rounded-[6px] text-white whitespace-nowrap shrink-0 transition-colors duration-150 ${
          telUrl
            ? 'bg-[#118a99] hover:bg-[#0f3a42]'
            : 'bg-[#118a99]/80 hover:bg-[#0f3a42] cursor-pointer'
        }`}
      >
        {showIcons && <Phone className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />}
        <span>Call Us</span>
      </a>
    </div>
  );
}
