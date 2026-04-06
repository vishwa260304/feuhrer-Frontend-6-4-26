// API Configuration
export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'https://api.fuehrer.in/v1';
export const API_TIMEOUT = 30000; // 30 seconds
export const API_RETRY_ATTEMPTS = 3;

// Mock flag — flip to false to use real API
export const USE_MOCK = false;

// SecureStore keys — never change these after deployment
export const SECURE_STORE_KEYS = {
  ACCESS_TOKEN: 'fuehrer_access_token',
  REFRESH_TOKEN: 'fuehrer_refresh_token',
  USER_ID: 'fuehrer_user_id',
  USER_NAME: 'fuehrer_user_name',
  USER_PHONE: 'fuehrer_user_phone',
  GOLD_LOAN_NOTIFY: 'fuehrer_gold_loan_notify',
  KYC_COMPLETE: 'fuehrer_kyc_complete',
  USER_ROLE: 'fuehrer_user_role',
} as const;

// OTP Configuration
export const OTP_LENGTH = 6;
export const OTP_RESEND_TIMER = 30; // seconds

// Loan constants
export const LOAN_TYPES = {
  CONSUMER_DURABLE: 'consumer_durable',
  AFFORDABLE_HOUSING: 'affordable_housing',
  BUSINESS_LOAN: 'business_loan',
  GOLD_LOAN: 'gold_loan',
} as const;

export const TENURE_OPTIONS = [3, 6, 9, 12, 18] as const;

// App info
export const APP_NAME = 'Fuehrer';
export const SUPPORT_EMAIL = 'support@fuehrer.in';
export const SUPPORT_PHONE = '1800-XXX-XXXX';

// Links
export const TERMS_URL = 'https://fuehrer.in/terms';
export const PRIVACY_URL = 'https://fuehrer.in/privacy';
export const PMAY_URL = 'https://pmaymis.gov.in';

// Mock user data
export const MOCK_USER = {
  id: 'usr_001',
  name: 'Arjun',
  phone: '+91 9800000012',
  email: 'arjun@example.com',
};

// Mock OTP for development
export const MOCK_OTP = '123456';
