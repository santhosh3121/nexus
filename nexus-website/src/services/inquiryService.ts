import { COMPANY_INFO } from '../data/company';
import type { InquiryFormData, MaterialItem, PreparedInquiry } from '../types';
import { formatNumber } from '../utils/format';

export function buildMaterialSummaryText(selectedItems: MaterialItem[]): string {
  if (selectedItems.length === 0) {
    return '';
  }

  let totalTons = 0;
  let subtotal = 0;

  const lines = selectedItems.map((item) => {
    const lineTotal = item.rate * item.qty;
    totalTons += item.qty;
    subtotal += lineTotal;
    return `- ${item.name}: ${item.qty} tons @ ${formatNumber(item.rate)}/ton = ${formatNumber(lineTotal)}`;
  });

  return [
    ...lines,
    `Total Quantity: ${formatNumber(totalTons)} tons`,
    `Estimated Reference Subtotal: ${formatNumber(subtotal)} (excl. GST/transport)`,
  ].join('\n');
}

export function validateInquiryForm(data: InquiryFormData): string | null {
  if (
    !data.fullName.trim() ||
    !data.phone.trim() ||
    !data.email.trim() ||
    !data.location.trim()
  ) {
    return 'Please fill in your Full Name, Phone Number, Email Address, and Site / Delivery Location.';
  }
  return null;
}

export function prepareInquiryEmail(data: InquiryFormData): PreparedInquiry {
  const fullName = data.fullName.trim();
  const phone = data.phone.trim();
  const email = data.email.trim();
  const location = data.location.trim();
  const materialSummary = data.materialSummary.trim();
  const notes = data.notes.trim();

  const subject = `Nexus Inquiry | ${data.division} | ${fullName}`;
  const bodyLines = [
    'NEW WEBSITE INQUIRY — NEXUS DEVELOPERS & INFRA',
    '--------------------------------------------------',
    `Full Name: ${fullName}`,
    `Phone Number: ${phone}`,
    `Email Address: ${email}`,
    `Site / Delivery Location: ${location}`,
    `Division: ${data.division}`,
    '',
    'Selected Materials & Quantity:',
    materialSummary || 'None specified',
    '',
    'Project Details / Notes:',
    notes || 'None provided',
    '--------------------------------------------------',
    'Sent via Nexus Developers & Infra Website',
  ];

  const bodyText = bodyLines.join('\n');
  const formattedText = `To: ${COMPANY_INFO.email}\nSubject: ${subject}\n\n${bodyText}`;
  const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

  return {
    subject,
    formattedText,
    mailtoUrl,
  };
}
