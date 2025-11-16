import React, { useState, useEffect } from 'react';

interface AdModalProps {
  onClose: () => void;
  title?: string;
}

const AdModal: React.FC<AdModalProps> = ({ onClose, title = "Advertisement" }) => {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 animate-fade-in">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-sm mx-4 overflow-hidden">
        <header className="bg-gray-100 p-3 flex justify-between items-center border-b">
          <h2 className="font-semibold text-gray-700">{title}</h2>
          <button
            onClick={onClose}
            disabled={countdown > 0}
            className="text-gray-500 font-bold w-8 h-8 rounded-full flex items-center justify-center transition-colors disabled:text-gray-300 disabled:cursor-not-allowed hover:bg-gray-200"
          >
            {countdown > 0 ? countdown : 'X'}
          </button>
        </header>
        <div className="p-4 bg-gray-50 text-center">
          <div className="bg-gray-300 h-48 flex items-center justify-center rounded-md">
            <p className="text-gray-500">Ad Content Placeholder</p>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            You can close this ad in {countdown} {countdown === 1 ? 'second' : 'seconds'}.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdModal;
