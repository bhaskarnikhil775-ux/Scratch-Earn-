import React, { useState, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { Screen, TransactionType } from '../types';
import { ArrowLeftIcon, CoinIcon } from './icons';
import AdModal from './AdModal';

const SpinWheelScreen: React.FC = () => {
    const [spinning, setSpinning] = useState(false);
    const [rotation, setRotation] = useState(0);
    const [showResult, setShowResult] = useState(false);
    const [prize] = useState(10);
    const context = useContext(AppContext);
    const [showAd, setShowAd] = useState(false);
    
    if (!context) return null;
    const { spinCount, changeScreen, addTransaction, setSpinCount } = context;

    const segments = 8;
    const segmentAngle = 360 / segments;

    const handleSpin = () => {
        if (spinning || spinCount <= 0) return;
        
        setSpinning(true);
        const randomSpins = Math.floor(Math.random() * 5) + 5; // 5 to 9 full spins
        const randomSegment = Math.floor(Math.random() * segments);
        const finalAngle = (randomSpins * 360) + (randomSegment * segmentAngle);
        
        setRotation(rotation + finalAngle);

        setTimeout(() => {
            setSpinning(false);
            setShowResult(true);
            addTransaction({
                type: TransactionType.EARN,
                title: 'Spin Wheel',
                amount: prize,
                source: 'Game'
            });
            setSpinCount(prev => prev - 1);
        }, 4000); // Corresponds to animation duration
    };

    const closeResultModalAndShowAd = () => {
        setShowResult(false);
        setShowAd(true);
    };

    const handleAdClose = () => {
        setShowAd(false);
    };

    return (
        <div className="flex flex-col h-full items-center animate-fade-in">
             <header className="w-full flex items-center mb-6">
                <button onClick={() => changeScreen(Screen.Home)} className="p-2 rounded-full hover:bg-gray-200">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800 text-center flex-grow">Spin Wheel</h1>
                <div className="w-8"></div>
            </header>

            <p className="text-md text-gray-600 mb-4">
                You have <span className="font-bold text-red-600">{spinCount}</span> spins remaining today.
            </p>

            <div className="relative w-80 h-80 md:w-96 md:h-96 my-8 flex items-center justify-center">
                {/* Wheel stand */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-4 h-12 bg-gray-600 -mt-16 rounded-t-lg shadow-inner"></div>
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-b-12 border-l-transparent border-r-transparent border-b-red-500 transform rotate-180 z-10"></div>
                
                <div 
                    className="relative w-full h-full rounded-full border-8 border-gray-600 shadow-2xl overflow-hidden transition-transform duration-[4000ms] ease-out"
                    style={{ transform: `rotate(${rotation}deg)` }}
                >
                    {Array.from({ length: segments }).map((_, i) => (
                         <div 
                            key={i} 
                            className="absolute w-1/2 h-1/2 origin-bottom-right"
                            style={{ 
                                transform: `rotate(${i * segmentAngle}deg)`,
                                clipPath: `polygon(0 0, 100% 0, 100% 100%)`,
                                backgroundColor: i % 2 === 0 ? '#3b82f6' : '#60a5fa',
                             }}
                        >
                             <div className="absolute w-full h-full flex justify-center items-start pt-4 transform -rotate-45">
                                <span className="text-white font-bold text-lg flex items-center gap-1">
                                    {prize} <CoinIcon className="w-5 h-5" />
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                <button 
                    onClick={handleSpin}
                    disabled={spinning || spinCount <= 0}
                    className="absolute w-20 h-20 bg-white rounded-full border-4 border-red-500 text-red-500 font-extrabold text-xl z-10 transform hover:scale-110 transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                >
                    SPIN
                </button>
            </div>
            
            {showResult && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white p-8 rounded-2xl shadow-xl text-center animate-fade-in-up">
                        <h2 className="text-2xl font-bold mb-2">Congratulations!</h2>
                        <p className="text-lg text-gray-700">You won</p>
                        <div className="flex items-center justify-center space-x-2 my-4">
                            <CoinIcon className="w-12 h-12 text-yellow-400" />
                            <span className="text-6xl font-extrabold text-gray-800">{prize}</span>
                        </div>
                        <p className="text-lg text-gray-700">coins!</p>
                        <button 
                            onClick={closeResultModalAndShowAd}
                            className="mt-6 bg-red-500 text-white font-bold py-2 px-8 rounded-full shadow-lg hover:bg-red-600 transition-colors"
                        >
                            Collect
                        </button>
                    </div>
                </div>
            )}

            {showAd && <AdModal onClose={handleAdClose} />}
        </div>
    );
};

export default SpinWheelScreen;
