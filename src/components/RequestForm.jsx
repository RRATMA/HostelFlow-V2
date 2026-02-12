/**
 * RequestForm Component
 * 
 * Form for students to request a new gate pass
 * Includes validation and submission handling
 */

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
    
    // Basic validation
    if (!formData.reason || !formData.out_date || !formData.out_time || 
        !formData.return_date || !formData.return_time || !formData.destination) {
      alert('Please fill in all fields');
      return;
    }

    onSubmit(formData);
    
    // Reset form after submission
    setFormData({
      reason: '',
      out_date: '',
      out_time: '',
      return_date: '',
      return_time: '',
      destination: '',
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Reason */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Reason for Leave
        </label>
        <textarea
          name="reason"
          value={formData.reason}
          onChange={handleChange}
          className="input-field"
          rows="3"
          placeholder="Enter reason for requesting gate pass"
          required
        />
      </div>

      {/* Destination */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Destination
        </label>
        <input
          type="text"
          name="destination"
          value={formData.destination}
          onChange={handleChange}
          className="input-field"
          placeholder="Enter destination address"
          required
        />
      </div>

      {/* Out Date and Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Out Date
          </label>
          <input
            type="date"
            name="out_date"
            value={formData.out_date}
            onChange={handleChange}
            className="input-field"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Out Time
          </label>
          <input
            type="time"
            name="out_time"
            value={formData.out_time}
            onChange={handleChange}
            className="input-field"
            required
          />
        </div>
      </div>

      {/* Return Date and Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Return Date
          </label>
          <input
            type="date"
            name="return_date"
            value={formData.return_date}
            onChange={handleChange}
            className="input-field"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Return Time
          </label>
          <input
            type="time"
            name="return_time"
            value={formData.return_time}
            onChange={handleChange}
            className="input-field"
            required
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Submitting...' : 'Submit Request'}
      </button>
    </form>
  );
};

export default RequestForm;