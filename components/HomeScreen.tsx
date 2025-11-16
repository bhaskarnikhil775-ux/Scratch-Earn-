import React, { useContext, useState } from 'react';
import { AppContext } from '../contexts/AppContext';
import { Screen } from '../types';
import { CoinIcon, CopyIcon, ScratchIcon, ShareIcon, SpinIcon, CheckIcon } from './icons';

const HomeScreen: React.FC = () => {
    const context = useContext(AppContext);
    const [isCopied, setIsCopied] = useState(false);

    if (!context) {
        return <div>Loading...</div>;
    }

    const { balance, scratchCount, spinCount, changeScreen } = context;
    const coinsEarnedToday = 200;
    const dailyGoal = 300;
    const progressPercentage = (coinsEarnedToday / dailyGoal) * 100;
    const referralCode = "SE-USER12345";
    const referralLink = `${window.location.origin}${window.location.pathname}?ref=${referralCode}`;

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Join Master Earning App!',
                    text: `I'm earning rewards on Master Earning App. Join me using my code: ${referralCode}`,
                    url: referralLink,
                });
            } catch (error) {
                console.error('Error sharing:', error);
            }
        } else {
            alert('Web Share API is not supported in your browser. You can copy the link instead.');
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(referralLink).then(() => {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000); // Reset after 2 seconds
        }).catch(err => {
            console.error('Failed to copy: ', err);
            alert('Failed to copy the link.');
        });
    };


    return (
        <div className="space-y-6 animate-fade-in">
            <header className="text-center">
                <h1 className="text-2xl font-bold text-gray-800">Master Earning App</h1>
                <p className="text-sm text-gray-500">India's Most Transparent Earning App</p>
            </header>
            
            <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-200 text-center">
                <p className="text-sm text-gray-500">Current Balance</p>
                <div className="flex items-center justify-center space-x-2 my-2">
                    <CoinIcon className="w-8 h-8 text-yellow-500" />
                    <span className="text-4xl font-extrabold text-gray-800">{balance.toLocaleString()}</span>
                </div>
                <p className="text-md text-green-600 font-semibold">₹{(balance / 100).toFixed(2)} equivalent</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div 
                    onClick={() => changeScreen(Screen.Scratch)}
                    className="bg-white p-4 rounded-xl shadow-lg border border-gray-200 text-center cursor-pointer transform hover:scale-105 transition-transform duration-200"
                >
                    <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                        <ScratchIcon className="w-8 h-8 text-blue-500" />
                    </div>
                    <h2 className="text-lg font-bold text-gray-800">SCRATCH</h2>
                    <p className="text-sm font-medium text-blue-600 bg-blue-100 px-2 py-1 rounded-full inline-block mt-1">{scratchCount}/10 left</p>
                </div>
                <div 
                    onClick={() => changeScreen(Screen.Spin)}
                    className="bg-white p-4 rounded-xl shadow-lg border border-gray-200 text-center cursor-pointer transform hover:scale-105 transition-transform duration-200"
                >
                     <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                        <SpinIcon className="w-8 h-8 text-red-500" />
                    </div>
                    <h2 className="text-lg font-bold text-gray-800">SPIN</h2>
                    <p className="text-sm font-medium text-red-600 bg-red-100 px-2 py-1 rounded-full inline-block mt-1">{spinCount}/10 left</p>
                </div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-lg border border-gray-200">
                <h3 className="font-bold text-gray-700">Daily Progress</h3>
                <p className="text-sm text-gray-500 mb-2">{coinsEarnedToday}/{dailyGoal} coins earned today</p>
                <div className="w-full bg-gray-200 rounded-full h-4">
                    <div 
                        className="bg-green-500 h-4 rounded-full transition-all duration-500" 
                        style={{ width: `${progressPercentage}%` }}
                    ></div>
                </div>
                <p className="text-right text-sm font-semibold text-green-600 mt-1">{Math.round(progressPercentage)}%</p>
            </div>

            <div className="bg-yellow-100 border-2 border-dashed border-yellow-400 p-4 rounded-xl shadow-lg text-center">
                 <h3 className="text-xl font-extrabold text-yellow-800">🎁 REFER & EARN 200 COINS</h3>
                 <p className="text-sm text-yellow-700 mt-2">Share the app and earn coins for every friend who joins!</p>
                 <div className="flex justify-center gap-4 mt-4">
                     <button
                        onClick={handleShare}
                        className="flex items-center gap-2 bg-yellow-500 text-white font-bold py-2 px-4 rounded-full shadow-md hover:bg-yellow-600 transition-colors">
                        <ShareIcon className="w-5 h-5" />
                        Share
                     </button>
                      <button
                        onClick={handleCopy}
                        className={`flex items-center gap-2 font-bold py-2 px-4 rounded-full shadow-md transition-colors ${isCopied ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                        >
                        {isCopied ? <CheckIcon className="w-5 h-5" /> : <CopyIcon className="w-5 h-5" />}
                        {isCopied ? 'Copied!' : 'Copy Link'}
                     </button>
                 </div>
                 <p className="text-xs text-gray-600 mt-4">Total Referrals: 12 (Active: 9)</p>
            </div>
        </div>
    );
};

export default HomeScreen;