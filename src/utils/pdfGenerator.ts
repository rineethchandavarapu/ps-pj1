import jsPDF from 'jspdf';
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

export function generateQuotePDF(data: QuoteData): void {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let yPos = 20;

  // Colors
  const navy = '#0a1628';
  const orange = '#f97316';
  const gray = '#4b5563';

  // Helper function to set color
  const setColor = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    doc.setTextColor(r, g, b);
  };

  const checkPageBreak = (neededHeight: number) => {
    if (yPos + neededHeight > pageHeight - 35) {
      doc.addPage();
      yPos = 20;
      return true;
    }
    return false;
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  setColor(navy);
  doc.text('PIXORIVA STUDIO', pageWidth / 2, yPos, { align: 'center' });
  
  yPos += 7;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  setColor(orange);
  doc.text('CAPTURE. FEEL. REMEMBER.', pageWidth / 2, yPos, { align: 'center' });

  // Divider
  yPos += 8;
  doc.setDrawColor(249, 115, 22);
  doc.setLineWidth(0.75);
  doc.line(margin, yPos, pageWidth - margin, yPos);

  // Quote Info Title
  yPos += 12;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  setColor(navy);
  doc.text('ESTIMATED QUOTATION', margin, yPos);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  setColor(gray);
  doc.text(`Date Generated: ${new Date().toLocaleDateString()}`, pageWidth - margin, yPos, { align: 'right' });

  // Customer & Event Info Two-Column Block
  yPos += 12;
  const col1X = margin;
  const col2X = pageWidth / 2 + 5;

  // Left Column - Customer Details
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  setColor(navy);
  doc.text('Customer Information', col1X, yPos);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  setColor(gray);
  let leftY = yPos + 6;
  doc.text(`Name: ${data.customerName}`, col1X, leftY); leftY += 5;
  doc.text(`Phone: ${data.phone}`, col1X, leftY); leftY += 5;
  doc.text(`Email: ${data.email}`, col1X, leftY); leftY += 5;
  if (data.whatsapp && data.whatsapp !== data.phone) {
    doc.text(`WhatsApp: ${data.whatsapp}`, col1X, leftY); leftY += 5;
  }

  // Right Column - Event Details
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  setColor(navy);
  doc.text('Event Information', col2X, yPos);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  setColor(gray);
  let rightY = yPos + 6;
  doc.text(`Type: ${data.eventType}`, col2X, rightY); rightY += 5;
  doc.text(`Date: ${data.eventDate}`, col2X, rightY); rightY += 5;
  doc.text(`Location: ${data.location}`, col2X, rightY); rightY += 5;
  if (data.guestCount) {
    doc.text(`Guests: ${data.guestCount}`, col2X, rightY); rightY += 5;
  }

  yPos = Math.max(leftY, rightY) + 10;

  // Services Table Header
  checkPageBreak(25);
  doc.setFillColor(243, 244, 246);
  doc.rect(margin, yPos, contentWidth, 8, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  setColor(navy);
  doc.text('Service Description', margin + 5, yPos + 5.5);
  doc.text('Price', pageWidth - margin - 5, yPos + 5.5, { align: 'right' });

  yPos += 12;

  // Services List with Page Break Support
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);

  data.selectedServices.forEach((service, index) => {
    checkPageBreak(12);

    if (index % 2 !== 0) {
      doc.setFillColor(249, 250, 251);
      doc.rect(margin, yPos - 4, contentWidth, 8, 'F');
    }

    setColor(gray);
    doc.text(service.name, margin + 5, yPos + 1);
    doc.text(formatCurrency(service.price), pageWidth - margin - 5, yPos + 1, { align: 'right' });
    yPos += 8;
  });

  // Total Section
  checkPageBreak(20);
  yPos += 4;
  doc.setDrawColor(229, 231, 235);
  doc.line(pageWidth - margin - 70, yPos, pageWidth - margin, yPos);

  yPos += 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  setColor(navy);
  doc.text('Total Estimate:', pageWidth - margin - 70, yPos);

  setColor(orange);
  doc.text(formatCurrency(data.totalAmount), pageWidth - margin - 5, yPos, { align: 'right' });

  // Additional Requirements
  if (data.additionalRequirements && data.additionalRequirements.trim() !== '') {
    yPos += 15;
    checkPageBreak(25);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    setColor(navy);
    doc.text('Additional Requirements:', margin, yPos);

    yPos += 6;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    setColor(gray);
    const splitNotes = doc.splitTextToSize(data.additionalRequirements, contentWidth);
    
    splitNotes.forEach((line: string) => {
      checkPageBreak(6);
      doc.text(line, margin, yPos);
      yPos += 5;
    });
  }

  // Add Page Numbers and Footer to all pages
  const pageCount = (doc as any).internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setDrawColor(229, 231, 235);
    doc.line(margin, pageHeight - 22, pageWidth - margin, pageHeight - 22);

    doc.setFontSize(8);
    setColor(gray);
    doc.text('PIXORIVA STUDIO — Ongole & Hyderabad | Contact: +91 7036230139 | Design: +91 9392737086', pageWidth / 2, pageHeight - 14, { align: 'center' });
    doc.text(`Page ${i} of ${pageCount}`, pageWidth - margin, pageHeight - 14, { align: 'right' });
  }

  // Save the PDF
  const filename = `PIXORIVA_Quote_${data.customerName.replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now()}.pdf`;
  doc.save(filename);
}
