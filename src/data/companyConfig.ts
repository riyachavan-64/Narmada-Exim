export interface CompanyConfig {
  companyName: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  websiteUrl: string;
}

/**
 * Centralized Company Configuration for Narmada Exim.
 * Update official company contact details below once available.
 * Empty values render "[To be provided]" without generating broken links.
 */
export const COMPANY_CONFIG: CompanyConfig = {
  companyName: 'Narmada Exim',
  email: 'sales@narmadaexim.com',
  phone: '+91 91300 97387',
  whatsappNumber: '+91 91300 97387',
  websiteUrl: 'https://narmadaexim.com',
};

export function hasConfigValue(val: string): boolean {
  return val.trim().length > 0;
}

export function getDisplayValue(val: string): string {
  return hasConfigValue(val) ? val.trim() : '[To be provided]';
}

export function buildWhatsAppUrl(message?: string): string | null {
  if (!hasConfigValue(COMPANY_CONFIG.whatsappNumber)) return null;
  const digits = COMPANY_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  if (!digits) return null;
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function buildMailtoUrl(subject?: string): string | null {
  if (!hasConfigValue(COMPANY_CONFIG.email)) return null;
  const base = `mailto:${COMPANY_CONFIG.email.trim()}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}

export function buildTelUrl(): string | null {
  if (!hasConfigValue(COMPANY_CONFIG.phone)) return null;
  const cleaned = COMPANY_CONFIG.phone.replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : null;
}
