import React from 'react';
import jsPDF from 'jspdf';
import QRCode from 'qrcode';
import { Download } from 'lucide-react';

const WardenDownloadButton = ({ pass, userName }) => {
  const generatePDF = async () => {
    try {
      const doc = new jsPDF();
      const now = new Date();
      const approvalDate = now.toLocaleDateString();
      const approvalTime = now.toLocaleTimeString();

      // --- HEADER DESIGN ---
      doc.setFontSize(22);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(30, 41, 59); // Dark Slate color
      doc.text('HOSTEL STAFF LEAVE PASS', 105, 20, { align: 'center' });
      
      doc.setDrawColor(0, 150, 0); // Green line
      doc.setLineWidth(1);
      doc.line(20, 25, 190, 25);

      // --- QR CODE GENERATION ---
      // QR madhe Warden cha data takla ahe verification sathi
      const qrData = `WARDEN_PASS:${pass.id}\nName:${userName}\nStatus:APPROVED`;
      const qrCodeDataUrl = await QRCode.toDataURL(qrData);
      doc.addImage(qrCodeDataUrl, 'PNG', 140, 35, 40, 40);

      // --- PASS DETAILS ---
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      doc.setFont('helvetica', 'bold');
      doc.text(`PASS ID: ${pass.gpid || pass.id.slice(0, 8).toUpperCase()}`, 20, 35);
      
      doc.setFont('helvetica', 'normal');
      doc.text(`Staff Name:`, 20, 45);
      doc.setFont('helvetica', 'bold');
      doc.text(`${userName.toUpperCase()}`, 50, 45); // Yithe Warden cha name yenar
      
      doc.setFont('helvetica', 'normal');
      doc.text(`Designation:`, 20, 53);
      doc.setFont('helvetica', 'bold');
      doc.text(`WARDEN`, 50, 53); // Fixed designation as Warden

      doc.setFont('helvetica', 'normal');
      doc.text(`Destination:`, 20, 61);
      doc.text(`${pass.destination}`, 50, 61);

      doc.setFont('helvetica', 'normal');
      doc.text(`Reason:`, 20, 69);
      doc.text(`${pass.reason}`, 50, 69);

      // --- SCHEDULE SECTION ---
      doc.setFont('helvetica', 'bold');
      doc.text('SCHEDULE DETAILS:', 20, 85);
      doc.setLineWidth(0.2);
      doc.line(20, 87, 80, 87);

      doc.setFont('helvetica', 'normal');
      doc.text(`OUT:`, 20, 95);
      doc.text(`${pass.out_date} | ${pass.out_time}`, 50, 95);
      
      doc.text(`RETURN:`, 20, 103);
      doc.text(`${pass.in_date || pass.return_date} | ${pass.in_time || pass.return_time}`, 50, 103);

      // --- APPROVAL STAMP (GREEN) ---
      doc.setDrawColor(0, 150, 0);
      doc.setLineWidth(0.8);
      doc.rect(130, 90, 60, 25); // Approval Box

      doc.setTextColor(0, 150, 0);
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('APPROVED', 160, 100, { align: 'center' });
      
      doc.setFontSize(8);
      doc.text(`BY ADMIN`, 160, 105, { align: 'center' });
      doc.text(`${approvalDate} ${approvalTime}`, 160, 110, { align: 'center' });

      // --- FOOTER ---
      doc.setFontSize(8);
      doc.setTextColor(100);
      doc.text('Valid for 1 Day | Electronically Generated Staff Pass', 105, 130, { align: 'center' });

      doc.save(`WardenPass_${pass.gpid || 'OFFICIAL'}.pdf`);
    } catch (error) {
      console.error(error);
      alert('Error generating PDF');
    }
  };

  // Fakt approved status asel trach button dakhavto
  if (pass.status !== 'approved') return null;

  return (
    <button 
      onClick={generatePDF} 
      className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase hover:bg-emerald-700 transition shadow-md active:scale-95"
    >
      <Download size={14} /> Download Pass
    </button>
  );
};

export default WardenDownloadButton;