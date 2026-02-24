// /**
//  * DownloadButton Component
//  * 
//  * Generates and downloads gate pass as PDF with QR code
//  * Only available for approved passes
//  */

// import React from 'react';
// import jsPDF from 'jspdf';
// import QRCode from 'qrcode';

// const DownloadButton = ({ pass, studentName }) => {
//   const generatePDF = async () => {
//     try {
//       // Create new PDF document
//       const doc = new jsPDF();

//       // Set font styles
//       doc.setFontSize(20);
//       doc.setFont('helvetica', 'bold');
      
//       // Title
//       doc.text('HOSTEL GATE PASS', 105, 20, { align: 'center' });
      
//       // Draw header line
//       doc.setLineWidth(0.5);
//       doc.line(20, 25, 190, 25);

//       // Pass details
//       doc.setFontSize(12);
//       doc.setFont('helvetica', 'normal');
      
//       let yPos = 40;
//       const lineHeight = 10;

//       // Gate Pass ID (highlighted)
//       doc.setFont('helvetica', 'bold');
//       doc.text(`Gate Pass ID: ${pass.gpid}`, 20, yPos);
//       yPos += lineHeight + 5;

//       // Student details
//       doc.setFont('helvetica', 'normal');
//       doc.text(`Student Name: ${studentName}`, 20, yPos);
//       yPos += lineHeight;
      
//       doc.text(`Destination: ${pass.destination}`, 20, yPos);
//       yPos += lineHeight;
      
//       doc.text(`Reason: ${pass.reason}`, 20, yPos);
//       yPos += lineHeight + 5;

//       // Out details
//       doc.setFont('helvetica', 'bold');
//       doc.text('OUT DETAILS:', 20, yPos);
//       doc.setFont('helvetica', 'normal');
//       yPos += lineHeight;
//       doc.text(`Date: ${new Date(pass.out_date).toLocaleDateString()}`, 30, yPos);
//       yPos += lineHeight;
//       doc.text(`Time: ${pass.out_time}`, 30, yPos);
//       yPos += lineHeight + 5;

//       // Return details
//       doc.setFont('helvetica', 'bold');
//       doc.text('RETURN DETAILS:', 20, yPos);
//       doc.setFont('helvetica', 'normal');
//       yPos += lineHeight;
//       doc.text(`Date: ${new Date(pass.return_date).toLocaleDateString()}`, 30, yPos);
//       yPos += lineHeight;
//       doc.text(`Time: ${pass.return_time}`, 30, yPos);
//       yPos += lineHeight + 10;

//       // Status
//       doc.setFont('helvetica', 'bold');
//       doc.setTextColor(0, 128, 0);
//       doc.text(`Status: ${pass.status.toUpperCase()}`, 20, yPos);
//       doc.setTextColor(0, 0, 0);
//       yPos += lineHeight + 5;

//       // Remarks if any
//       if (pass.remarks) {
//         doc.setFont('helvetica', 'italic');
//         doc.text(`Remarks: ${pass.remarks}`, 20, yPos);
//         yPos += lineHeight;
//       }

//       // Generate QR Code
//       const qrCodeDataUrl = await QRCode.toDataURL(pass.gpid, {
//         width: 150,
//         margin: 1,
//       });

//       // Add QR code to PDF
//       doc.addImage(qrCodeDataUrl, 'PNG', 130, 80, 50, 50);
      
//       // QR code label
//       doc.setFont('helvetica', 'normal');
//       doc.setFontSize(10);
//       doc.text('Scan to Verify', 155, 135, { align: 'center' });

//       // Footer
//       doc.setFontSize(9);
//       doc.setFont('helvetica', 'italic');
//       doc.text('This is a system-generated document.', 105, 270, { align: 'center' });
//       doc.text(`Generated on: ${new Date().toLocaleString()}`, 105, 275, { align: 'center' });

//       // Draw footer line
//       doc.line(20, 265, 190, 265);

//       // Save PDF
//       doc.save(`GatePass_${pass.gpid}.pdf`);
//     } catch (error) {
//       console.error('Error generating PDF:', error);
//       alert('Error generating PDF. Please try again.');
//     }
//   };

//   if (pass.status !== 'approved') {
//     return null;
//   }

//   return (
//     <button
//       onClick={generatePDF}
//       className="btn-success text-sm flex items-center gap-2"
//     >
//       <span>📥</span>
//       Download Pass
//     </button>
//   );
// };

// export default DownloadButton;


/**
 * DownloadButton Component
 * * Generates and downloads gate pass as PDF with QR code
 * Featuring Green "APPROVED" stamp and Detailed Approval Log
 */

// import React from 'react';
// import jsPDF from 'jspdf';
// import QRCode from 'qrcode';

// const DownloadButton = ({ pass, studentName, wardenName }) => {
//   const generatePDF = async () => {
//     try {
//       const doc = new jsPDF();

//       // 1. व्हॅलिडिटी कॅल्क्युलेशन (किती दिवस)
//       const outDate = new Date(pass.out_date);
//       const retDate = new Date(pass.return_date);
//       const diffTime = Math.abs(retDate - outDate);
//       const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

//       // 2. हेडर आणि स्टाईलिंग
//       doc.setFontSize(22);
//       doc.setFont('helvetica', 'bold');
//       doc.text('HOSTEL GATE PASS', 105, 20, { align: 'center' });
      
//       doc.setLineWidth(0.5);
//       doc.line(20, 25, 190, 25);

//       // 3. हिरव्या रंगाचा "APPROVED" स्टॅम्प (तिरपा)
//       doc.setTextColor(16, 185, 129); // Emerald Green
//       doc.setFontSize(30);
//       doc.text('APPROVED', 145, 45, { angle: 15 });
//       doc.setTextColor(0, 0, 0); // परत काळा रंग

//       // 4. माहिती मांडणी
//       doc.setFontSize(12);
//       doc.setFont('helvetica', 'bold');
//       doc.text(`Gate Pass ID: ${pass.gpid}`, 20, 35);
      
//       doc.setFont('helvetica', 'normal');
//       let yPos = 45;
//       doc.text(`Student Name: ${studentName}`, 20, yPos);
//       yPos += 10;
//       doc.text(`Destination: ${pass.destination}`, 20, yPos);
//       yPos += 10;
//       doc.text(`Reason: ${pass.reason}`, 20, yPos);

//       // 5. वेळापत्रक (Schedule)
//       yPos += 15;
//       doc.setFont('helvetica', 'bold');
//       doc.text('SCHEDULE:', 20, yPos);
//       doc.setFont('helvetica', 'normal');
//       yPos += 10;
//       doc.text(`OUT: ${new Date(pass.out_date).toLocaleDateString()} | ${pass.out_time}`, 30, yPos);
//       yPos += 10;
//       doc.text(`RETURN: ${new Date(pass.return_date).toLocaleDateString()} | ${pass.return_time}`, 30, yPos);

//       // 6. अ‍ॅप्रूव्हल डिटेल्स (नवीन विभाग)
//       yPos += 20;
//       doc.setDrawColor(200, 200, 200);
//       doc.line(20, yPos, 190, yPos);
      
//       yPos += 10;
//       doc.setFontSize(10);
//       doc.setFont('helvetica', 'bold');
//       doc.text('APPROVAL LOG:', 20, yPos);
      
//       doc.setFont('helvetica', 'normal');
//       yPos += 8;
//       doc.text(`Approved By: ${wardenName || 'Authorized Warden'}`, 20, yPos);
//       yPos += 6;
//       doc.text(`Action Date: ${new Date().toLocaleDateString()}`, 20, yPos);
//       yPos += 6;
//       doc.text(`Action Time: ${new Date().toLocaleTimeString()}`, 20, yPos);
      
//       // Validity हायलाईट
//       yPos += 12;
//       doc.setFont('helvetica', 'bold');
//       doc.setTextColor(59, 130, 246); // Blue
//       doc.text(`VALID FOR: ${diffDays} DAY(S)`, 20, yPos);
//       doc.setTextColor(0, 0, 0);

//       // 7. QR Code जनरेशन
//       const qrData = `GPID:${pass.gpid} | STD:${studentName} | STATUS:APPROVED`;
//       const qrCodeDataUrl = await QRCode.toDataURL(qrData);
//       doc.addImage(qrCodeDataUrl, 'PNG', 135, 75, 45, 45);
//       doc.setFontSize(9);
//       doc.text('Scan to Verify', 157, 125, { align: 'center' });

//       // 8. फुटर
//       doc.setFontSize(8);
//       doc.setFont('helvetica', 'italic');
//       doc.setTextColor(150);
//       doc.text('This is an official system-generated document. Valid only with student ID.', 105, 280, { align: 'center' });

//       // PDF सेव्ह करा
//       doc.save(`GatePass_${pass.gpid}.pdf`);
//     } catch (error) {
//       console.error('PDF Error:', error);
//       alert('PDF डाऊनलोड करताना अडचण आली.');
//     }
//   };

//   // अ‍ॅप्रूव्ड किंवा आऊट स्टेटस असेल तरच बटन दाखवा
//   if (pass.status !== 'approved' && pass.status !== 'out') {
//     return null;
//   }

//   return (
//     <button
//       onClick={generatePDF}
//       className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-[10px] font-black uppercase transition-all shadow-md"
//     >
//       <span>📥</span>
//       Download Pass
//     </button>
//   );
// };

// export default DownloadButton;



////NEWWWWWWWWWWWWWWW
import React from 'react';
import jsPDF from 'jspdf';
import QRCode from 'qrcode';
import { Download } from 'lucide-react';

const DownloadButton = ({ pass, studentName, wardenName }) => {
  const generatePDF = async () => {
    try {
      const doc = new jsPDF();

      // Database fields mapping
      const outDateVal = pass.out_date;
      const inDateVal = pass.in_date || pass.return_date; 
      const outTimeVal = pass.out_time;
      const inTimeVal = pass.in_time || pass.return_time;

      const outDate = new Date(outDateVal);
      const retDate = new Date(inDateVal);
      const diffTime = Math.abs(retDate - outDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

      // Header
      doc.setFontSize(22);
      doc.setFont('helvetica', 'bold');
      doc.text('HOSTEL GATE PASS', 105, 20, { align: 'center' });
      doc.line(20, 25, 190, 25);

      // Emerald APPROVED Stamp
      doc.setTextColor(16, 185, 129); 
      doc.setFontSize(30);
      doc.text('APPROVED', 145, 45, { angle: 15 });
      doc.setTextColor(0, 0, 0); 

      // Content
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text(`Gate Pass ID: ${pass.gpid || 'N/A'}`, 20, 35);
      
      doc.setFont('helvetica', 'normal');
      doc.text(`Student Name: ${studentName}`, 20, 45);
      doc.text(`Destination: ${pass.destination}`, 20, 55);
      doc.text(`Reason: ${pass.reason}`, 20, 65);

      doc.setFont('helvetica', 'bold');
      doc.text('SCHEDULE:', 20, 80);
      doc.setFont('helvetica', 'normal');
      doc.text(`OUT: ${new Date(outDateVal).toLocaleDateString()} | ${outTimeVal}`, 30, 90);
      doc.text(`RETURN: ${new Date(inDateVal).toLocaleDateString()} | ${inTimeVal}`, 30, 100);

      doc.line(20, 110, 190, 110);
      doc.setFontSize(10);
      doc.text(`Approved By: ${wardenName || 'Authorized Warden'}`, 20, 120);
      doc.text(`Valid For: ${diffDays} Day(s)`, 20, 128);

      // QR Code
      const qrData = `GPID:${pass.gpid} | Student:${studentName} | STATUS:APPROVED`;
      const qrCodeDataUrl = await QRCode.toDataURL(qrData);
      doc.addImage(qrCodeDataUrl, 'PNG', 135, 75, 45, 45);

      doc.save(`GatePass_${pass.gpid}.pdf`);
    } catch (error) {
      console.error('PDF Error:', error);
      alert('Error generating PDF. Please ensure all dates are filled.');
    }
  };

  return (
    <button 
      onClick={generatePDF}
      className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-[9px] font-black uppercase transition-all shadow-md active:scale-95"
    >
      <Download size={12} /> Download
    </button>
  );
};

export default DownloadButton;