import React from 'react';
import jsPDF from 'jspdf';
import { ChallengeData } from '@/app/types';

interface CertificateGeneratorProps {
  data: ChallengeData;
}

export const generateCertificate = (data: ChallengeData) => {
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  // Background
  pdf.setFillColor(248, 250, 252);
  pdf.rect(0, 0, pageWidth, pageHeight, 'F');

  // Decorative border
  pdf.setDrawColor(59, 130, 246);
  pdf.setLineWidth(2);
  pdf.rect(10, 10, pageWidth - 20, pageHeight - 20);

  // Inner border
  pdf.setDrawColor(147, 197, 253);
  pdf.setLineWidth(0.5);
  pdf.rect(15, 15, pageWidth - 30, pageHeight - 30);

  // Decorative corners
  pdf.setFillColor(59, 130, 246);
  const cornerSize = 8;
  // Top-left corner
  pdf.triangle(15, 15, 15 + cornerSize, 15, 15, 15 + cornerSize, 'F');
  // Top-right corner
  pdf.triangle(pageWidth - 15, 15, pageWidth - 15 - cornerSize, 15, pageWidth - 15, 15 + cornerSize, 'F');
  // Bottom-left corner
  pdf.triangle(15, pageHeight - 15, 15 + cornerSize, pageHeight - 15, 15, pageHeight - 15 - cornerSize, 'F');
  // Bottom-right corner
  pdf.triangle(pageWidth - 15, pageHeight - 15, pageWidth - 15 - cornerSize, pageHeight - 15, pageWidth - 15, pageHeight - 15 - cornerSize, 'F');

  // Title
  pdf.setFontSize(32);
  pdf.setTextColor(30, 41, 59);
  pdf.text('CERTIFICATE OF ACHIEVEMENT', pageWidth / 2, 40, { align: 'center' });

  // Subtitle
  pdf.setFontSize(14);
  pdf.setTextColor(71, 85, 105);
  pdf.text('Trading Challenge Completion', pageWidth / 2, 50, { align: 'center' });

  // Decorative line
  pdf.setDrawColor(59, 130, 246);
  pdf.setLineWidth(0.5);
  pdf.line(pageWidth / 2 - 40, 55, pageWidth / 2 + 40, 55);

  // Main content
  pdf.setFontSize(12);
  pdf.setTextColor(71, 85, 105);
  pdf.text('This is to certify that', pageWidth / 2, 70, { align: 'center' });

  // Name
  pdf.setFontSize(28);
  pdf.setTextColor(30, 41, 59);
  pdf.setFont(undefined, 'bold');
  pdf.text('Ibrahim Shelukindo', pageWidth / 2, 85, { align: 'center' });

  pdf.setFont(undefined, 'normal');
  pdf.setFontSize(12);
  pdf.setTextColor(71, 85, 105);
  pdf.text('has successfully completed the', pageWidth / 2, 95, { align: 'center' });

  // Challenge details box
  const boxY = 105;
  pdf.setFillColor(239, 246, 255);
  pdf.roundedRect(pageWidth / 2 - 70, boxY, 140, 50, 3, 3, 'F');
  pdf.setDrawColor(147, 197, 253);
  pdf.setLineWidth(0.5);
  pdf.roundedRect(pageWidth / 2 - 70, boxY, 140, 50, 3, 3, 'S');

  // Challenge info
  pdf.setFontSize(11);
  pdf.setTextColor(30, 41, 59);
  
  const infoStartY = boxY + 10;
  const lineHeight = 8;

  pdf.text(`Challenge Started: ${new Date(data.challengeStartDate).toLocaleDateString()}`, pageWidth / 2, infoStartY, { align: 'center' });
  
  if (data.phase1PassedDate) {
    pdf.text(`Phase 1 Passed: ${new Date(data.phase1PassedDate).toLocaleDateString()} (${data.phase1Target}% Target)`, pageWidth / 2, infoStartY + lineHeight, { align: 'center' });
  }
  
  if (data.phase2PassedDate) {
    pdf.text(`Phase 2 Passed: ${new Date(data.phase2PassedDate).toLocaleDateString()} (${data.phase2Target}% Target)`, pageWidth / 2, infoStartY + lineHeight * 2, { align: 'center' });
  }

  const totalProfit = data.currentBalance - data.initialCapital;
  const profitPercentage = (totalProfit / data.initialCapital) * 100;
  
  pdf.setFont(undefined, 'bold');
  pdf.setTextColor(22, 163, 74);
  pdf.text(`Final Balance: $${data.currentBalance.toLocaleString()} (+${profitPercentage.toFixed(2)}%)`, pageWidth / 2, infoStartY + lineHeight * 3.5, { align: 'center' });
  pdf.setFont(undefined, 'normal');

  // Achievement badges
  pdf.setFontSize(10);
  pdf.setTextColor(71, 85, 105);
  const badgeY = 165;
  
  // Phase 1 badge
  pdf.setFillColor(34, 197, 94);
  pdf.circle(pageWidth / 2 - 40, badgeY, 8, 'F');
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(8);
  pdf.text('✓', pageWidth / 2 - 40, badgeY + 2, { align: 'center' });
  pdf.setTextColor(71, 85, 105);
  pdf.setFontSize(9);
  pdf.text('Phase 1', pageWidth / 2 - 40, badgeY + 12, { align: 'center' });
  
  // Phase 2 badge
  pdf.setFillColor(34, 197, 94);
  pdf.circle(pageWidth / 2 + 40, badgeY, 8, 'F');
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(8);
  pdf.text('✓', pageWidth / 2 + 40, badgeY + 2, { align: 'center' });
  pdf.setTextColor(71, 85, 105);
  pdf.setFontSize(9);
  pdf.text('Phase 2', pageWidth / 2 + 40, badgeY + 12, { align: 'center' });

  // Date of certificate
  pdf.setFontSize(10);
  pdf.setTextColor(100, 116, 139);
  pdf.text(`Certificate issued on ${new Date().toLocaleDateString()}`, pageWidth / 2, pageHeight - 25, { align: 'center' });

  // Save the PDF
  const fileName = `Trading_Challenge_Certificate_${new Date().getTime()}.pdf`;
  pdf.save(fileName);
};

export const CertificateGenerator: React.FC<CertificateGeneratorProps> = ({ data }) => {
  return null; // This is a utility component, no UI needed
};
