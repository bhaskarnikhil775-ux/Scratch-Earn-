
// FIX: Import React to make its namespace available for type definitions.
import React, { createContext } from 'react';
import { Screen, Transaction } from '../types';

interface AppContextType {
  balance: number;
  setBalance: React.Dispatch<React.SetStateAction<number>>;
  scratchCount: number;
  setScratchCount: React.Dispatch<React.SetStateAction<number>>;
  spinCount: number;
  setSpinCount: React.Dispatch<React.SetStateAction<number>>;
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'date'>) => void;
  changeScreen: (screen: Screen) => void;
}

export const AppContext = createContext<AppContextType | null>(null);