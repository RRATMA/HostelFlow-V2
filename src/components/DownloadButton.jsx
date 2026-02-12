/**
 * DownloadButton Component
 * 
 * Generates and downloads gate pass as PDF with QR code
 * Only available for approved passes
 */

import React from 'react';
import jsPDF from 'jspdf';
import QRCode from 'qrcode';

const DownloadButton = ({ pass, studentName }) => {
  const generatePDF = async () => {
    try {
      // Create new PDF document
      const doc = new jsPDF();

      // Set font styles
      doc.setFontSize(20);
      doc.setFont('helvetica', 'bold');
      
      // Title
      doc.text('HOSTEL GATE PASS', 105, 20, { align: 'center' });
      
      // Draw header line
      doc.setLineWidth(0.5);
      doc.line(20, 25, 190, 25);

      // Pass details
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      
      let yPos = 40;
      const lineHeight = 10;

      // Gate Pass ID (highlighted)
      doc.setFont('helvetica', 'bold');
      doc.text(`Gate Pass ID: ${pass.gpid}`, 20, yPos);
      yPos += lineHeight + 5;

      // Student details
      doc.setFont('helvetica', 'normal');
      doc.text(`Student Name: ${studentName}`, 20, yPos);
      yPos += lineHeight;
      
      doc.text(`Destination: ${pass.destination}`, 20, yPos);
      yPos += lineHeight;
      
      doc.text(`Reason: ${pass.reason}`, 20, yPos);
      yPos += lineHeight + 5;

      // Out details
      doc.setFont('helvetica', 'bold');
      doc.text('OUT DETAILS:', 20, yPos);
      doc.setFont('helvetica', 'normal');
      yPos += lineHeight;
      doc.text(`Date: ${new Date(pass.out_date).toLocaleDateString()}`, 30, yPos);
      yPos += lineHeight;
      doc.text(`Time: ${pass.out_time}`, 30, yPos);
      yPos += lineHeight + 5;

      // Return details
      doc.setFont('helvetica', 'bold');
      doc.text('RETURN DETAILS:', 20, yPos);
      doc.setFont('helvetica', 'normal');
      yPos += lineHeight;
      doc.text(`Date: ${new Date(pass.return_date).toLocaleDateString()}`, 30, yPos);
      yPos += lineHeight;
      doc.text(`Time: ${pass.return_time}`, 30, yPos);
      yPos += lineHeight + 10;

      // Status
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 128, 0);
      doc.text(`Status: ${pass.status.toUpperCase()}`, 20, yPos);
      doc.setTextColor(0, 0, 0);
      yPos += lineHeight + 5;

      // Remarks if any
      if (pass.remarks) {
        doc.setFont('helvetica', 'italic');
        doc.text(`Remarks: ${pass.remarks}`, 20, yPos);
        yPos += lineHeight;
      }

      // Generate QR Code
      const qrCodeDataUrl = await QRCode.toDataURL(pass.gpid, {
        width: 150,
        margin: 1,
      });

      // Add QR code to PDF
      doc.addImage(qrCodeDataUrl, 'PNG', 130, 80, 50, 50);
      
      // QR code label
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.text('Scan to Verify', 155, 135, { align: 'center' });

      // Footer
      doc.setFontSize(9);
      doc.setFont('helvetica', 'italic');
      doc.text('This is a system-generated document.', 105, 270, { align: 'center' });
      doc.text(`Generated on: ${new Date().toLocaleString()}`, 105, 275, { align: 'center' });

      // Draw footer line
      doc.line(20, 265, 190, 265);

      // Save PDF
      doc.save(`GatePass_${pass.gpid}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  if (pass.status !== 'approved') {
    return null;
  }

  return (
    <button
      onClick={generatePDF}
      className="btn-success text-sm flex items-center gap-2"
    >
      <span>📥</span>
      Download Pass
    </button>
  );
};

export default DownloadButton;