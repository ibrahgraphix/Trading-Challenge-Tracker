import { ChallengeData, WalletData } from '@/app/types';

const CHALLENGE_KEY = 'trading_challenge_data';
const WALLET_KEY = 'wallet_data';

export const saveChallengeData = (data: ChallengeData): void => {
  localStorage.setItem(CHALLENGE_KEY, JSON.stringify(data));
};

export const loadChallengeData = (): ChallengeData | null => {
  const data = localStorage.getItem(CHALLENGE_KEY);
  return data ? JSON.parse(data) : null;
};

export const saveWalletData = (data: WalletData): void => {
  localStorage.setItem(WALLET_KEY, JSON.stringify(data));
};

export const loadWalletData = (): WalletData | null => {
  const data = localStorage.getItem(WALLET_KEY);
  return data ? JSON.parse(data) : null;
};

export const resetAllData = (): void => {
  localStorage.removeItem(CHALLENGE_KEY);
  localStorage.removeItem(WALLET_KEY);
};
