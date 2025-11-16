
import React, { useState, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { Transaction, TransactionType } from '../types';
import { CoinIcon, ReferralIcon, ScratchIcon, SpinIcon, UpiIconSolid } from './icons';

type HistoryTab = 'earning' | 'withdrawal';

const TransactionItem: React.FC<{ transaction: Transaction }> = ({ transaction }) => {
    const isEarning = transaction.type === TransactionType.EARN;
    
    const getIcon = () => {
        if (transaction.title.includes('Scratch')) return <ScratchIcon className="w-6 h-6 text-blue-500" />;
        if (transaction.title.includes('Spin')) return <SpinIcon className="w-6 h-6 text-red-500" />;
        if (transaction.title.includes('Referral')) return <ReferralIcon className="w-6 h-6 text-green-500" />;
        if (transaction.title.includes('UPI')) return <UpiIconSolid className="w-6 h-6 text-indigo-500" />;
        return <CoinIcon className="w-6 h-6 text-yellow-500" />;
    };
    
    return (
        <div className="bg-white p-4 rounded-xl shadow-md border border-gray-200 flex items-center space-x-4">
            <div className="bg-gray-100 p-3 rounded-full">
                {getIcon()}
            </div>
            <div className="flex-grow">
                <p className="font-bold text-gray-800">{transaction.title}</p>
                <p className="text-xs text-gray-500">{transaction.date}</p>
                <p className="text-xs text-gray-500">{transaction.source}</p>
            </div>
            <div className={`text-lg font-extrabold ${isEarning ? 'text-green-600' : 'text-red-600'}`}>
                {isEarning ? '+' : '-'} {transaction.amount.toLocaleString()}
            </div>
        </div>
    );
};

const HistoryScreen: React.FC = () => {
    const [activeTab, setActiveTab] = useState<HistoryTab>('earning');
    const context = useContext(AppContext);

    if (!context) {
        return <div>Loading...</div>;
    }
    const { transactions } = context;
    
    const filteredTransactions = transactions.filter(t => 
        activeTab === 'earning' ? t.type === TransactionType.EARN : t.type === TransactionType.WITHDRAW
    );

    return (
        <div className="animate-fade-in">
            <header className="text-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Transaction History</h1>
            </header>

            <div className="flex bg-gray-200 p-1 rounded-full mb-6">
                <button
                    onClick={() => setActiveTab('earning')}
                    className={`w-1/2 py-2 text-center rounded-full font-semibold transition-all duration-300 ${activeTab === 'earning' ? 'bg-white text-green-600 shadow' : 'text-gray-600'}`}
                >
                    Earning History
                </button>
                <button
                    onClick={() => setActiveTab('withdrawal')}
                    className={`w-1/2 py-2 text-center rounded-full font-semibold transition-all duration-300 ${activeTab === 'withdrawal' ? 'bg-white text-red-600 shadow' : 'text-gray-600'}`}
                >
                    Withdrawal History
                </button>
            </div>
            
            <div className="space-y-3">
                {filteredTransactions.length > 0 ? (
                    filteredTransactions.map((tx, index) => <TransactionItem key={index} transaction={tx} />)
                ) : (
                    <div className="text-center py-10">
                        <p className="text-gray-500">No transactions yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default HistoryScreen;
