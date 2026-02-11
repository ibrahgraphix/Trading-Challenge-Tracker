export interface ChallengeData {
  initialCapital: number;
  currentBalance: number;
  phase1Target: number; // percentage
  phase2Target: number; // percentage
  phase1Passed: boolean;
  phase1PassedDate: string | null;
  phase2Passed: boolean;
  phase2PassedDate: string | null;
  challengeStartDate: string;
  balanceHistory: BalanceEntry[];
}

export interface BalanceEntry {
  id: string;
  date: string;
  balance: number;
  profitLoss: number;
}

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  method: 'deposit' | 'withdraw';
  description?: string;
}

export interface WalletData {
  transactions: Transaction[];
  balance: number;
}
