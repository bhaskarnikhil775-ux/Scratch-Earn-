import React, { useRef, useEffect, useState, useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { Screen, TransactionType } from '../types';
import { ArrowLeftIcon, CoinIcon } from './icons';
import AdModal from './AdModal';

const ScratchCardScreen: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [isScratched, setIsScratched] = useState(false);
    const [prize] = useState(10);
    const context = useContext(AppContext);
    const [isDrawing, setIsDrawing] = useState(false);
    const [showAd, setShowAd] = useState(false);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas dimensions based on its container
        const rect = canvas.parentElement!.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;

        // Draw the scratchable overlay
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#a8c0ff');
        gradient.addColorStop(1, '#3f2b96');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = 'white';
        ctx.font = 'bold 24px Poppins';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SCRATCH HERE', canvas.width / 2, canvas.height / 2);

    }, []);

    useEffect(() => {
        const handleStopDrawing = () => {
            setIsDrawing(false);
        };

        window.addEventListener('mouseup', handleStopDrawing);
        window.addEventListener('touchend', handleStopDrawing);

        return () => {
            window.removeEventListener('mouseup', handleStopDrawing);
            window.removeEventListener('touchend', handleStopDrawing);
        };
    }, []);

    const getCoords = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        let clientX, clientY;
        if ('touches' in e.nativeEvent) {
            if (e.nativeEvent.touches.length > 0) {
                clientX = e.nativeEvent.touches[0].clientX;
                clientY = e.nativeEvent.touches[0].clientY;
            } else {
                return null;
            }
        } else {
             clientX = e.nativeEvent.clientX;
             clientY = e.nativeEvent.clientY;
        }
        return { clientX, clientY };
    }

    const performScratch = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        if (isScratched) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const coords = getCoords(e);
        if (!coords) return;
        
        const rect = canvas.getBoundingClientRect();
        const x = coords.clientX - rect.left;
        const y = coords.clientY - rect.top;

        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, 20, 0, Math.PI * 2, false);
        ctx.fill();

        checkScratchedArea();
    }
    
    const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        setIsDrawing(true);
        performScratch(e);
    };
    
    const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
        if ('touches' in e.nativeEvent) {
            e.preventDefault();
        }
        if (isDrawing) {
            performScratch(e);
        }
    };
    
    const checkScratchedArea = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        let transparentPixels = 0;

        for (let i = 0; i < data.length; i += 4) {
            if (data[i + 3] === 0) {
                transparentPixels++;
            }
        }

        const totalPixels = canvas.width * canvas.height;
        const scratchedPercentage = (transparentPixels / totalPixels) * 100;

        if (scratchedPercentage > 50) {
            revealAll();
        }
    };

    const revealAll = () => {
        if (isScratched) return;
        setIsScratched(true);
        if (context && context.scratchCount > 0) {
            context.addTransaction({
                type: TransactionType.EARN,
                title: 'Scratch Card',
                amount: prize,
                source: 'Game'
            });
            context.setScratchCount(prev => prev - 1);
        }
    };
    
    if (!context) return null;
    const { scratchCount, changeScreen } = context;

    const handleAwesomeClick = () => {
        setShowAd(true);
    };

    const handleAdClose = () => {
        setShowAd(false);
        changeScreen(Screen.Home);
    };

    return (
        <div className="flex flex-col h-full items-center animate-fade-in">
             <header className="w-full flex items-center mb-6">
                <button onClick={() => changeScreen(Screen.Home)} className="p-2 rounded-full hover:bg-gray-200">
                    <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-800 text-center flex-grow">Scratch Card</h1>
                <div className="w-8"></div>
            </header>

            <p className="text-md text-gray-600 mb-4">
                You have <span className="font-bold text-blue-600">{scratchCount}</span> scratches remaining today.
            </p>

            <div className="w-full max-w-xs aspect-video relative rounded-xl shadow-2xl overflow-hidden">
                <div className="absolute inset-0 bg-green-400 flex flex-col items-center justify-center text-white">
                    <span className="text-2xl">🎉 You won 🎉</span>
                    <div className="flex items-center space-x-2 mt-2">
                         <CoinIcon className="w-10 h-10 text-yellow-300" />
                         <span className="text-5xl font-extrabold">{prize}</span>
                    </div>
                     <span className="text-2xl">coins!</span>
                </div>
                {scratchCount > 0 && (
                     <canvas
                        ref={canvasRef}
                        className={`absolute inset-0 cursor-pointer transition-opacity duration-700 ${isScratched ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
                        onMouseDown={startDrawing}
                        onMouseMove={draw}
                        onTouchStart={startDrawing}
                        onTouchMove={draw}
                     />
                )}
                 {scratchCount === 0 && !isScratched && (
                    <div className="absolute inset-0 bg-gray-700 bg-opacity-80 flex items-center justify-center text-white text-center p-4">
                        <p className="text-lg font-bold">No more scratches today! Come back tomorrow.</p>
                    </div>
                 )}
            </div>

            {isScratched && !showAd && (
                <div className="mt-8 text-center animate-bounce">
                    <p className="text-lg font-semibold text-green-700">Congratulations!</p>
                    <p className="text-gray-600">{prize} coins have been added to your wallet.</p>
                    <button 
                        onClick={handleAwesomeClick}
                        className="mt-4 bg-blue-500 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:bg-blue-600 transition-colors"
                    >
                        Awesome!
                    </button>
                </div>
            )}
            
            {showAd && <AdModal onClose={handleAdClose} />}
        </div>
    );
};

export default ScratchCardScreen;
