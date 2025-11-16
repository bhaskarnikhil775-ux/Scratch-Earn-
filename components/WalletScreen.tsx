import React, { useContext, useState } from 'react';
import { AppContext } from '../contexts/AppContext';
import { CoinIcon, GooglePlayIcon, LockIcon, UpiIcon } from './icons';
import AdModal from './AdModal';
import { TransactionType } from '../types';

interface WithdrawalOptionProps {
    amount: number;
    coins: number;
    userBalance: number;
    onWithdraw: () => void;
}

const WithdrawalOption: React.FC<WithdrawalOptionProps> = ({ amount, coins, userBalance, onWithdraw }) => {
    const canWithdraw = userBalance >= coins;
    const coinsNeeded = coins - userBalance;

    return (
        <div className={`bg-white p-4 rounded-xl shadow-lg border ${canWithdraw ? 'border-green-300' : 'border-gray-200'} flex justify-between items-center`}>
            <div>
                <h3 className="text-lg font-bold text-gray-800">₹{amount} Withdrawal (UPI)</h3>
                <p className="text-sm text-gray-500">{coins.toLocaleString()} coins required</p>
                {!canWithdraw && (
                    <p className="text-xs text-red-500 font-medium mt-1">🔒 Need {coinsNeeded.toLocaleString()} more</p>
                )}
            </div>
            <button
                onClick={onWithdraw}
                disabled={!canWithdraw}
                className={`font-bold py-2 px-4 rounded-full text-sm transition-colors ${canWithdraw ? 'bg-green-500 text-white hover:bg-green-600' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
            >
                {canWithdraw ? 'Withdraw' : <LockIcon className="w-5 h-5" />}
            </button>
        </div>
    );
};

const WalletScreen: React.FC = () => {
    const context = useContext(AppContext);
    const [showAd, setShowAd] = useState(false);
    const [selectedWithdrawal, setSelectedWithdrawal] = useState<{amount: number, coins: number} | null>(null);

    if (!context) {
        return <div>Loading...</div>;
    }
    const { balance, addTransaction } = context;

    const handleWithdrawRequest = (option: {amount: number, coins: number}) => {
        setSelectedWithdrawal(option);
        setShowAd(true);
    };

    const handleAdCloseAndWithdraw = () => {
        setShowAd(false);
        if (selectedWithdrawal) {
            addTransaction({
                type: TransactionType.WITHDRAW,
                title: `₹${selectedWithdrawal.amount} UPI Withdrawal`,
                amount: selectedWithdrawal.coins,
                source: 'Redeemed from Wallet'
            });
            alert(`Withdrawal request for ₹${selectedWithdrawal.amount} has been submitted!`);
            setSelectedWithdrawal(null);
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <header className="text-center">
                <h1 className="text-2xl font-bold text-gray-800">My Wallet</h1>
            </header>

            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 rounded-2xl shadow-2xl text-center">
                <p className="text-lg opacity-80">Total Balance</p>
                <div className="flex items-center justify-center space-x-3 my-2">
                    <CoinIcon className="w-10 h-10 text-yellow-300" />
                    <span className="text-5xl font-extrabold tracking-tighter">{balance.toLocaleString()}</span>
                </div>
                <p className="text-lg font-semibold opacity-90">≈ ₹{(balance / 100).toFixed(2)}</p>
            </div>
            
            <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-700">Withdrawal Options</h2>
                <WithdrawalOption 
                    amount={15} 
                    coins={1500} 
                    userBalance={balance} 
                    onWithdraw={() => handleWithdrawRequest({ amount: 15, coins: 1500 })} 
                />
                <WithdrawalOption 
                    amount={50} 
                    coins={4500} 
                    userBalance={balance} 
                    onWithdraw={() => handleWithdrawRequest({ amount: 50, coins: 4500 })} 
                />
                <WithdrawalOption 
                    amount={100} 
                    coins={9000} 
                    userBalance={balance} 
                    onWithdraw={() => handleWithdrawRequest({ amount: 100, coins: 9000 })} 
                />
            </div>

            <div className="space-y-4">
                <h2 className="text-lg font-semibold text-gray-700">Redeem Options</h2>
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-200 text-center flex flex-col items-center justify-center space-y-2 h-32">
                        <GooglePlayIcon className="w-10 h-10" />
                        <p className="font-semibold text-gray-700">Google Play Gift Card</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-200 text-center flex flex-col items-center justify-center space-y-2 h-32">
                        <UpiIcon className="w-10 h-10" />
                        <p className="font-semibold text-gray-700">UPI Transfer Direct</p>
                    </div>
                </div>
            </div>

            {showAd && (
                <AdModal 
                    onClose={handleAdCloseAndWithdraw} 
                    title="Confirming Withdrawal" 
                />
            )}
        </div>
    );
};

export default WalletScreen;
