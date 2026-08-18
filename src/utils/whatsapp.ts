import { siteConfig } from '../config/siteConfig';
import { formatCurrency } from './formatCurrency';

interface QuoteData {
  customerName: string;
  phone: string;
  whatsapp: string;
  email: string;
  eventType: string;
  eventDate: string;
  location: string;
  guestCount: string;
  selectedServices: Array<{ name: string; price: number }>;
  totalAmount: number;
  additionalRequirements: string;
}

export function generateWhatsAppMessage(data: QuoteData): string {
  const {
    customerName,
    phone,
    whatsapp,
    email,
    eventType,
    eventDate,
    location,
    guestCount,
    selectedServices,
    totalAmount,
    additionalRequirements,
  } = data;

  const servicesList = selectedServices
    .map((s, index) => `${index + 1}. ${s.name} - ${formatCurrency(s.price)}`)
    .join('\n');

  return `*PIXORIVA STUDIO - New Quote Request* 📷✨
CAPTURE. FEEL. REMEMBER.

*Customer Details:*
👤 Name: ${customerName}
📞 Phone: ${phone}
💬 WhatsApp: ${whatsapp}
📧 Email: ${email}

*Event Details:*
🎉 Event Type: ${eventType}
📅 Date: ${eventDate}
📍 Location: ${location}
👥 Guests: ${guestCount}

*Selected Services:*
${servicesList}

*💰 Total Estimate: ${formatCurrency(totalAmount)}*

*Additional Requirements:*
${additionalRequirements ? additionalRequirements : 'None provided'}

_This is an automated message generated from the PIXORIVA STUDIO website._`;
}

export function openWhatsApp(data: QuoteData, isDesign: boolean = false): void {
  const message = generateWhatsAppMessage(data);
  const phone = isDesign ? siteConfig.contact.designWhatsapp : siteConfig.contact.whatsapp;
  // Strip non-numeric characters for the wa.me URL
  const cleanPhone = phone.replace(/\D/g, '');
  const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}
