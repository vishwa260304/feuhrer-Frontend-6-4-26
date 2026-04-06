import api, { mockDelay } from './api';
import { USE_MOCK, MOCK_USER, MOCK_OTP } from '@/utils/constants';
import type {
  SendOTPRequest,
  SendOTPResponse,
  VerifyOTPRequest,
  VerifyOTPResponse,
  RefreshTokenResponse,
} from '@/types/auth.types';

// EXTERNAL_DEPENDENCY: Real OTP sending requires MSG91 account + DLT registration

export async function sendOTP(request: SendOTPRequest): Promise<SendOTPResponse> {
  if (USE_MOCK) {
    return mockDelay<SendOTPResponse>({
      success: true,
      message: `OTP sent to +91 ${request.phone}`,
      expiresIn: 300,
    });
  }
  const response = await api.post<SendOTPResponse>('/users/send-otp', request);
  return response.data;
}

export async function verifyOTP(request: VerifyOTPRequest): Promise<VerifyOTPResponse> {
  if (USE_MOCK) {
    if (request.otp !== MOCK_OTP) {
      await mockDelay(null, 800);
      throw new Error('INVALID_OTP');
    }
    return mockDelay<VerifyOTPResponse>({
      success: true,
      accessToken: 'mock_access_token_' + Date.now(),
      refreshToken: 'mock_refresh_token_' + Date.now(),
      user: {
        ...MOCK_USER,
        phone: request.phone,
        role: 'customer',
      },
      kycComplete: false,
    });
  }
  const response = await api.post<VerifyOTPResponse>('/users/verify-otp', request);
  return response.data;
}

export async function refreshToken(token: string): Promise<RefreshTokenResponse> {
  if (USE_MOCK) {
    return mockDelay<RefreshTokenResponse>({
      accessToken: 'mock_access_token_refreshed_' + Date.now(),
      refreshToken: 'mock_refresh_token_refreshed_' + Date.now(),
    });
  }
  const response = await api.post<RefreshTokenResponse>('/users/refresh', {
    refreshToken: token,
  });
  return response.data;
}

export async function logout(): Promise<void> {
  if (USE_MOCK) {
    await mockDelay(null, 300);
    return;
  }
  await api.post('/users/logout');
}
