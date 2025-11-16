
import React from 'react';
import { Screen } from '../types';
import { HistoryIcon, HomeIcon, WalletIcon } from './icons';

interface BottomNavProps {
    activeScreen: Screen;
    setActiveScreen: (screen: Screen) => void;
}

const NavItem: React.FC<{
    screen: Screen;
    label: string;
    icon: React.ReactNode;
    isActive: boolean;
    onClick: () => void;
}> = ({ screen, label, icon, isActive, onClick }) => {
    const activeClasses = 'text-blue-600';
    const inactiveClasses = 'text-gray-500';

    return (
        <button
            onClick={onClick}
            className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${isActive ? activeClasses : inactiveClasses}`}
        >
            {icon}
            <span className={`text-xs font-bold mt-1 ${isActive ? 'text-blue-600' : 'text-gray-600'}`}>{label}</span>
        </button>
    );
};

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, setActiveScreen }) => {
    return (
        <footer className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
            <div className="flex justify-around h-16">
                <NavItem
                    screen={Screen.Home}
                    label="Home"
                    icon={<HomeIcon className="w-6 h-6" />}
                    isActive={activeScreen === Screen.Home || activeScreen === Screen.Scratch || activeScreen === Screen.Spin}
                    onClick={() => setActiveScreen(Screen.Home)}
                />
                <NavItem
                    screen={Screen.Wallet}
                    label="Wallet"
                    icon={<WalletIcon className="w-6 h-6" />}
                    isActive={activeScreen === Screen.Wallet}
                    onClick={() => setActiveScreen(Screen.Wallet)}
                />
                <NavItem
                    screen={Screen.History}
                    label="History"
                    icon={<HistoryIcon className="w-6 h-6" />}
                    isActive={activeScreen === Screen.History}
                    onClick={() => setActiveScreen(Screen.History)}
                />
            </div>
        </footer>
    );
};

export default BottomNav;
