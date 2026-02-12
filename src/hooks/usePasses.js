/**
 * Custom Hook: usePasses
 * 
 * Manages gate pass operations including:
 * - Fetching passes (all, by student, pending)
 * - Creating new pass requests
 * - Updating pass status (approve/reject)
 * - Real-time subscriptions to pass updates
 */

import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabaseClient';
import { generateGPID } from '../utils/formatters';

export const usePasses = (userId, role) => {
  const [passes, setPasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  });

  useEffect(() => {
    if (userId && role) {
      fetchPasses();
      
      // Subscribe to real-time changes
      const subscription = supabase
        .channel('gate_passes_changes')
        .on('postgres_changes', 
          { event: '*', schema: 'public', table: 'gate_passes' }, 
          () => {
            fetchPasses();
          }
        )
        .subscribe();

      return () => {
        subscription.unsubscribe();
      };
    }
  }, [userId, role]);

  /**
   * Fetch gate passes based on user role
   */
  const fetchPasses = async () => {
    try {
      setLoading(true);
      let query = supabase
        .from('gate_passes')
        .select(`
          *,
          users (
            name,
            email
          )
        `)
        .order('created_at', { ascending: false });

      // Filter based on role
      if (role === 'student') {
        query = query.eq('student_id', userId);
      } else if (role === 'warden') {
        // Wardens see all passes
      } else if (role === 'guard') {
        // Guards see all passes for verification
      } else if (role === 'admin') {
        // Admins see everything
      }

      const { data, error } = await query;

      if (error) throw error;

      setPasses(data || []);
      calculateStats(data || []);
    } catch (error) {
      console.error('Error fetching passes:', error.message);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Calculate statistics from passes data
   * @param {Array} passesData - Array of gate passes
   */
  const calculateStats = (passesData) => {
    const stats = {
      total: passesData.length,
      pending: passesData.filter(p => p.status === 'pending').length,
      approved: passesData.filter(p => p.status === 'approved').length,
      rejected: passesData.filter(p => p.status === 'rejected').length,
    };
    setStats(stats);
  };

  /**
   * Create a new gate pass request
   * @param {Object} passData - Pass details (reason, date, time, destination)
   * @returns {Object} Result with success status and error if any
   */
  const createPass = async (passData) => {
    try {
      const gpid = generateGPID();
      
      const { data, error } = await supabase
        .from('gate_passes')
        .insert([
          {
            student_id: userId,
            reason: passData.reason,
            out_date: passData.out_date,
            out_time: passData.out_time,
            return_date: passData.return_date,
            return_time: passData.return_time,
            destination: passData.destination,
            status: 'pending',
            gpid: gpid,
          },
        ])
        .select()
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  /**
   * Update pass status (approve/reject)
   * @param {string} passId - Gate pass ID
   * @param {string} status - New status (approved/rejected)
   * @param {string} remarks - Optional remarks
   * @returns {Object} Result with success status and error if any
   */
  const updatePassStatus = async (passId, status, remarks = '') => {
    try {
      const { data, error } = await supabase
        .from('gate_passes')
        .update({ 
          status,
          remarks,
          updated_at: new Date().toISOString(),
        })
        .eq('id', passId)
        .select()
        .single();

      if (error) throw error;

      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  /**
   * Verify gate pass using GPID
   * @param {string} gpid - Gate Pass ID
   * @returns {Object} Pass data or null if not found
   */
  const verifyPass = async (gpid) => {
    try {
      const { data, error } = await supabase
        .from('gate_passes')
        .select(`
          *,
          users (
            name,
            email
          )
        `)
        .eq('gpid', gpid)
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  return {
    passes,
    loading,
    stats,
    createPass,
    updatePassStatus,
    verifyPass,
    refreshPasses: fetchPasses,
  };
};