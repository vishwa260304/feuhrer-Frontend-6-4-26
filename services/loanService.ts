import api, { mockDelay } from './api';
import { USE_MOCK } from '@/utils/constants';
import type { Loan, EMISchedule, LoanApplication, ApplyLoanResponse } from '@/types/loan.types';

// EXTERNAL_DEPENDENCY: Real payment gateway requires Razorpay live keys
// EXTERNAL_DEPENDENCY: CIBIL score requires Karza account
// EXTERNAL_DEPENDENCY: Gold Loan notify backend requires FCM + backend endpoint

const MOCK_ACTIVE_LOANS: Loan[] = [
  {
    id: 'loan_001',
    type: 'consumer_durable',
    amount: 50000,
    emi: 4582,
    tenure: 12,
    status: 'active',
    disbursedAt: '2023-04-15',
    nextDueDate: '2023-10-15',
    outstandingAmount: 27492,
    applicationStatus: 'repayment',
    bankAccount: 'HDFC ****4521',
  },
];

const MOCK_EMI_SCHEDULE: EMISchedule[] = [
  {
    id: 'emi_001',
    loanId: 'loan_001',
    dueDate: '2023-10-15',
    amount: 4582,
    principal: 3832,
    interest: 750,
    status: 'pending',
  },
  {
    id: 'emi_002',
    loanId: 'loan_001',
    dueDate: '2023-09-15',
    amount: 4582,
    principal: 3780,
    interest: 802,
    status: 'paid',
    paidAt: '2023-09-14',
  },
];

export async function getActiveLoans(): Promise<Loan[]> {
  if (USE_MOCK) return mockDelay(MOCK_ACTIVE_LOANS, 800);
  const response = await api.get<Loan[]>('/loans/active');
  return response.data;
}

export async function getLoanById(id: string): Promise<Loan> {
  if (USE_MOCK) {
    const loan = MOCK_ACTIVE_LOANS.find((l) => l.id === id);
    if (!loan) throw new Error('Loan not found');
    return mockDelay(loan, 500);
  }
  const response = await api.get<Loan>(`/loans/${id}`);
  return response.data;
}

export async function getEMISchedule(loanId: string): Promise<EMISchedule[]> {
  if (USE_MOCK) return mockDelay(MOCK_EMI_SCHEDULE.filter((e) => e.loanId === loanId), 600);
  const response = await api.get<EMISchedule[]>(`/loans/${loanId}/emi`);
  return response.data;
}

export async function applyLoan(application: LoanApplication): Promise<ApplyLoanResponse> {
  if (USE_MOCK) {
    return mockDelay<ApplyLoanResponse>({
      success: true,
      applicationId: 'app_' + Date.now(),
      message: 'Application submitted successfully! We will review it shortly.',
    }, 1500);
  }
  const response = await api.post<ApplyLoanResponse>('/loans/apply', application);
  return response.data;
}

export async function registerGoldLoanNotification(userId: string): Promise<void> {
  // EXTERNAL_DEPENDENCY: Requires FCM push notification setup + backend to notify when Gold Loan launches
  if (USE_MOCK) {
    await mockDelay(null, 500);
    return;
  }
  await api.post('/loans/gold/notify', { userId });
}
