
import React, { useState } from 'react';

const RequestForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    reason: '',
    out_date: '',
    out_time: '',
    return_date: '',
    return_time: '',
    destination: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.reason || !formData.out_date || !formData.out_time || 
        !formData.return_date || !formData.return_time || !formData.destination) {
      return;
    }
    onSubmit(formData);
    setFormData({ reason: '', out_date: '', out_time: '', return_date: '', return_time: '', destination: '' });
  };

  // Common Input Style
  const inputStyle = `
    w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl 
    text-sm font-semibold text-slate-700 placeholder:text-slate-400
    focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 
    transition-all duration-200 outline-none
  `;

  const labelStyle = "block text-[10px] font-black uppercase tracking-[0.15em] text-slate-400 mb-2 ml-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-700">
      
      {/* Destination & Reason Group */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="group">
          <label className={labelStyle}>Where are you heading?</label>
          <input
            type="text"
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            placeholder="e.g. Pune City"
            className={inputStyle}
            required
          />
        </div>
        <div>
          <label className={labelStyle}>Reason for Leave</label>
          <input
            type="text"
            name="reason"
            value={formData.reason}
            onChange={handleChange}
            placeholder="e.g. Medical Checkup"
            className={inputStyle}
            required
          />
        </div>
      </div>

      <hr className="border-slate-100" />

      {/* Out Timing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelStyle}>Departure Date</label>
          <input
            type="date"
            name="out_date"
            value={formData.out_date}
            onChange={handleChange}
            className={inputStyle}
            required
          />
        </div>
        <div>
          <label className={labelStyle}>Departure Time</label>
          <input
            type="time"
            name="out_time"
            value={formData.out_time}
            onChange={handleChange}
            className={inputStyle}
            required
          />
        </div>
      </div>

      {/* Return Timing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className={labelStyle}>Expected Return Date</label>
          <input
            type="date"
            name="return_date"
            value={formData.return_date}
            onChange={handleChange}
            className={inputStyle}
            required
          />
        </div>
        <div>
          <label className={labelStyle}>Return Time</label>
          <input
            type="time"
            name="return_time"
            value={formData.return_time}
            onChange={handleChange}
            className={inputStyle}
            required
          />
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-4">
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-sm uppercase tracking-widest shadow-xl shadow-slate-200 hover:bg-black hover:-translate-y-1 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:translate-y-0"
        >
          {loading ? (
            <div className="flex items-center justify-center gap-3">
              <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
              <span>Processing...</span>
            </div>
          ) : (
            "Submit Request"
          )}
        </button>
        <p className="text-center text-[10px] text-slate-400 mt-4 font-medium uppercase tracking-tighter">
          Your request will be sent to the warden for digital approval.
        </p>
      </div>
    </form>
  );
};

export default RequestForm;