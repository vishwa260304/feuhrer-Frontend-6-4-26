import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { SECURE_STORE_KEYS } from '@/utils/constants';
import type { LoanState, Loan, EMISchedule, ApplicationStatus } from '@/types/loan.types';

interface LoanActions {
  setActiveLoans: (loans: Loan[]) => void;
  setEMISchedule: (schedule: EMISchedule[]) => void;
  setApplicationStatus: (status: ApplicationStatus | null) => void;
  setGoldLoanNotifyMe: (value: boolean) => Promise<void>;
  loadGoldLoanNotifyMe: () => Promise<void>;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

type LoanStore = LoanState & LoanActions;

const initialState: LoanState = {
  activeLoans: [],
  emiSchedule: [],
  applicationStatus: null,
  goldLoanNotifyMe: false,
  isLoading: false,
  error: null,
};

export const useLoanStore = create<LoanStore>((set) => ({
  ...initialState,

  setActiveLoans: (loans) => set({ activeLoans: loans }),
  setEMISchedule: (schedule) => set({ emiSchedule: schedule }),
  setApplicationStatus: (status) => set({ applicationStatus: status }),

  // Persists gold loan notification preference to SecureStore
  setGoldLoanNotifyMe: async (value) => {
    await SecureStore.setItemAsync(SECURE_STORE_KEYS.GOLD_LOAN_NOTIFY, String(value));
    set({ goldLoanNotifyMe: value });
  },

  // Load persisted gold loan notify preference on app start
  loadGoldLoanNotifyMe: async () => {
    const stored = await SecureStore.getItemAsync(SECURE_STORE_KEYS.GOLD_LOAN_NOTIFY);
    set({ goldLoanNotifyMe: stored === 'true' });
  },

  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
  reset: () => set(initialState),
}));
