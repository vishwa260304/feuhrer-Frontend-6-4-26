import { create } from 'zustand';
import type { KYCState, PANDetails, KYCStatus } from '@/types/kyc.types';

interface KYCActions {
  setPANNumber: (pan: string) => void;
  setPANStatus: (status: KYCStatus) => void;
  setPANDetails: (details: PANDetails) => void;
  setKYCCompleted: (value: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

type KYCStore = KYCState & KYCActions;

const initialState: KYCState = {
  panNumber: null,
  panStatus: 'idle',
  panDetails: null,
  aadhaarStatus: 'idle',
  kycCompleted: false,
  error: null,
};

export const useKYCStore = create<KYCStore>((set) => ({
  ...initialState,

  setPANNumber: (pan) => set({ panNumber: pan }),
  setPANStatus: (status) => set({ panStatus: status }),
  setPANDetails: (details) => set({ panDetails: details }),
  setKYCCompleted: (value) => set({ kycCompleted: value }),
  setError: (error) => set({ error }),
  reset: () => set(initialState),
}));
