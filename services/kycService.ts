import api, { mockDelay } from './api';
import { USE_MOCK } from '@/utils/constants';
import type { VerifyPANRequest, VerifyPANResponse } from '@/types/kyc.types';

// EXTERNAL_DEPENDENCY: Real PAN verification requires Karza or HyperVerge API keys
// EXTERNAL_DEPENDENCY: Aadhaar OTP eSign requires Signzy account
// EXTERNAL_DEPENDENCY: Face liveness check requires HyperVerge SDK integration

export async function verifyPAN(request: VerifyPANRequest): Promise<VerifyPANResponse> {
  if (USE_MOCK) {
    // Simulate network delay for realistic UX
    return mockDelay<VerifyPANResponse>(
      {
        success: true,
        panDetails: {
          panNumber: request.panNumber,
          name: 'ARJUN KUMAR',
          dateOfBirth: '1992-05-15',
          category: 'Individual',
        },
        message: 'PAN verified successfully',
      },
      2000
    );
  }
  const response = await api.post<VerifyPANResponse>('/kyc/verify-pan', request);
  return response.data;
}

export async function submitKYCCompletion(userId: string): Promise<void> {
  if (USE_MOCK) {
    await mockDelay(null, 500);
    return;
  }
  await api.post('/kyc/complete', { userId });
}
