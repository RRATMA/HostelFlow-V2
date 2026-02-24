/**
 * Profile Settings Component
 * 
 * Allows students to add/update parent contact information
 */

import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';

const ProfileSettings = ({ userId, userProfile, onUpdate }) => {
  const [formData, setFormData] = useState({
    parent_name: '',
    parent_email: '',
    parent_phone: '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (userProfile) {
      setFormData({
        parent_name: userProfile.parent_name || '',
        parent_email: userProfile.parent_email || '',
        parent_phone: userProfile.parent_phone || '',
      });
    }
  }, [userProfile]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const { error } = await supabase
        .from('users')
        .update({
          parent_name: formData.parent_name,
          parent_email: formData.parent_email,
          parent_phone: formData.parent_phone,
        })
        .eq('id', userId);

      if (error) throw error;

      alert('✅ Parent details updated successfully!');
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('❌ Error updating parent details');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="card">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">
        👨‍👩‍👦 Parent/Guardian Contact Information
      </h3>
      <p className="text-sm text-gray-600 mb-6">
        Your parent will receive email notifications when you exit or enter the hostel gate.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Parent/Guardian Name
          </label>
          <input
            type="text"
            name="parent_name"
            value={formData.parent_name}
            onChange={handleChange}
            className="input-field"
            placeholder="Enter parent name"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Parent Email Address
          </label>
          <input
            type="email"
            name="parent_email"
            value={formData.parent_email}
            onChange={handleChange}
            className="input-field"
            placeholder="parent@example.com"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Parent Phone Number
          </label>
          <input
            type="tel"
            name="parent_phone"
            value={formData.parent_phone}
            onChange={handleChange}
            className="input-field"
            placeholder="+91 9876543210"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full btn-primary disabled:opacity-50"
        >
          {saving ? 'Saving...' : '💾 Save Parent Details'}
        </button>
      </form>
    </div>
  );
};

export default ProfileSettings;