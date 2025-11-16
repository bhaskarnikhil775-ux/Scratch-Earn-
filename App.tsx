
import React, { useState, useCallback, useMemo } from 'react';
import HomeScreen from './components/HomeScreen';
import ScratchCardScreen from './components/ScratchCardScreen';
import SpinWheelScreen from './components/SpinWheelScreen';
import WalletScreen from './components/WalletScreen';
import HistoryScreen from './components/HistoryScreen';
import BottomNav from './components/BottomNav';
import { Screen, Transaction, TransactionType } from './types';
import { AppContext } from './contexts/AppContext';

const App: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<Screen>(Screen.Home);
  const [balance, setBalance] = useState<number>(5379);
  const [scratchCount, setScratchCount] = useState<number>(8);
  const [spinCount, setSpinCount] = useState<number>(7);

  const [transactions, setTransactions] = useState<Transaction[]>([
    { type: TransactionType.EARN, title: 'Scratch Card', date: '17 Nov 2025, 2:30 PM', amount: 10, source: 'Game' },
    { type: TransactionType.EARN, title: 'Referral Bonus', date: '16 Nov 2025, 5:15 PM', amount: 200, source: 'from @user9876' },
    { type: TransactionType.WITHDRAW, title: 'UPI Transfer', date: '15 Nov 2025, 11:00 AM', amount: 1500, source: 'to your_upi@oksbi' },
    { type: TransactionType.EARN, title: 'Spin Wheel', date: '15 Nov 2025, 10:55 AM', amount: 10, source: 'Game' },
  ]);

  const addTransaction = useCallback((transaction: Omit<Transaction, 'date'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      date: new Date().toLocaleString('en-US', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true })
    };
    setTransactions(prev => [newTransaction, ...prev]);
    if (newTransaction.type === TransactionType.EARN) {
      setBalance(prev => prev + newTransaction.amount);
    } else {
      setBalance(prev => prev - newTransaction.amount);
    }
  }, []);

  const changeScreen = (screen: Screen) => {
    setActiveScreen(screen);
  };

  const appContextValue = useMemo(() => ({
    balance,
    setBalance,
    scratchCount,
    setScratchCount,
    spinCount,
    setSpinCount,
    transactions,
    addTransaction,
    changeScreen
  }), [balance, scratchCount, spinCount, transactions, addTransaction, changeScreen]);

  const renderScreen = () => {
    switch (activeScreen) {
      case Screen.Home:
        return <HomeScreen />;
      case Screen.Scratch:
        return <ScratchCardScreen />;
      case Screen.Spin:
        return <SpinWheelScreen />;
      case Screen.Wallet:
        return <WalletScreen />;
      case Screen.History:
        return <HistoryScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <AppContext.Provider value={appContextValue}>
      <div className="bg-gradient-to-br from-yellow-200 via-blue-200 to-green-200 min-h-screen">
        <div className="max-w-md mx-auto bg-gray-50 min-h-screen flex flex-col shadow-2xl">
          <main className="flex-grow p-4 pb-24">
            {renderScreen()}
          </main>
          <BottomNav activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
        </div>
      </div>
    </AppContext.Provider>
  );
};

export default App;
