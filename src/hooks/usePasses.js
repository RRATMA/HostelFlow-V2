
import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabaseClient';

export const usePasses = (userId, role) => {
  const [passes, setPasses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPasses = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('gate_passes')
        .select(`
          *,
          users (
            name, 
            email, 
            room_no, 
            parent_email, 
            parent_name
          )
        `)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPasses(data || []);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchPasses(); }, [fetchPasses]);

  const verifyPass = async (gpidInput) => {
    try {
      const { data, error } = await supabase
        .from('gate_passes')
        .select(`*, users (*)`)
        .eq('gpid', gpidInput.trim().toUpperCase())
        .single();
      if (error) throw error;
      return { success: true, data };
    } catch (err) {
      return { success: false, error: "Gatepass not found." };
    }
  };

  const updateStatus = async (passId, newStatus) => {
    try {
      const { error } = await supabase
        .from('gate_passes')
        .update({ status: newStatus })
        .eq('id', passId);
      if (error) throw error;
      await fetchPasses();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  return { passes, loading, updateStatus, verifyPass, refresh: fetchPasses };
};