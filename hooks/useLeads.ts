"use client";

import { useState, useEffect, useCallback } from "react";
import type { Lead, LeadStatus } from "@/lib/types";
import { getLeads, saveLead, updateLead, deleteLead, seedDemoData } from "@/lib/storage";

export function useLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(() => {
    setLeads(getLeads());
    setLoading(false);
  }, []);

  useEffect(() => {
    seedDemoData();
    refresh();
  }, [refresh]);

  const addLead = useCallback((lead: Lead) => {
    saveLead(lead);
    refresh();
  }, [refresh]);

  const updateLeadData = useCallback((id: string, updates: Partial<Lead>) => {
    updateLead(id, updates);
    refresh();
  }, [refresh]);

  const removeLead = useCallback((id: string) => {
    deleteLead(id);
    refresh();
  }, [refresh]);

  const updateStatus = useCallback((id: string, status: LeadStatus) => {
    updateLead(id, { status });
    refresh();
  }, [refresh]);

  const updateNotes = useCallback((id: string, notes: string) => {
    updateLead(id, { notes });
    refresh();
  }, [refresh]);

  return {
    leads,
    loading,
    addLead,
    updateLeadData,
    removeLead,
    updateStatus,
    updateNotes,
    refresh,
  };
}
