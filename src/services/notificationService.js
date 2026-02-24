////////////44444444444444444////////////
import emailjs from '@emailjs/browser';

// EmailJS Configuration
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_lklhmps';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_kvt720o';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'n1VUJUSNKnim4ndVq';

// Initialize EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY);

// 1. Core Function to send email
export const sendParentNotification = async (data) => {
  try {
    const {
      parentName,
      parentEmail,
      studentName,
      action,
      timestamp,
      gpid,
      destination,
      returnTime,
    } = data;

    const templateParams = {
      parent_email: parentEmail,        // Match with {{parent_email}}
      name: "Amrit Hostel System",     // Match with {{name}}
      parent_name: parentName,          
      student_name: studentName,        
      action: action === 'exit' ? 'exited from' : 'entered into',
      timestamp: new Date(timestamp).toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
      gpid: gpid,
      destination: destination || 'N/A',
      return_time: returnTime ? new Date(returnTime).toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }) : 'N/A',
    };

    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams
    );

    console.log('✅ Email sent successfully:', response);
    return { success: true, data: response };
  } catch (error) {
    console.error('❌ EmailJS Error:', error);
    return { success: false, error: error.text || error.message || 'Email sending failed' };
  }
};

// 2. Helper function to prepare data
const prepareAndNotify = async (studentData, passData, action) => {
  try {
    // Handle array or object
    const student = Array.isArray(studentData) ? studentData[0] : studentData;
    const email = student?.parent_email;

    if (!email) {
      console.error('⚠️ Error: parent_email missing.', student);
      return { success: false, error: 'Student profile madhe parent email nahi!' };
    }

    return await sendParentNotification({
      parentName: student.parent_name || 'Parent',
      parentEmail: email,
      studentName: student.name || 'Student',
      action: action,
      timestamp: new Date(),
      gpid: passData.gpid,
      destination: passData.destination || 'N/A',
      returnTime: passData.return_date ? `${passData.return_date} ${passData.return_time}` : null,
    });
  } catch (error) {
    console.error(`Error in notifyParentOn${action}:`, error);
    return { success: false, error: error.message };
  }
};

// 3. NAMED EXPORTS (He mhatvache ahet Guard.jsx sathi)
export const notifyParentOnExit = (studentData, passData) => 
  prepareAndNotify(studentData, passData, 'exit');

export const notifyParentOnEntry = (studentData, passData) => 
  prepareAndNotify(studentData, passData, 'entry');