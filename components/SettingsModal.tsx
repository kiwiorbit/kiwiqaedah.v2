import React from 'react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmReset: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, onConfirmReset }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 w-full max-w-sm text-center relative"
        onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
      >
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
            <i className="fas fa-exclamation-triangle text-4xl text-red-500"></i>
          </div>
        </div>
        <h2 id="settings-modal-title" className="text-2xl font-extrabold text-slate-800">
          Reset Progress?
        </h2>
        <p className="text-slate-600 mt-2">
          Are you sure you want to reset all your learning progress? This action cannot be undone.
        </p>

        <div className="mt-8 space-y-3 sm:space-y-0 sm:flex sm:space-x-4 justify-center">
           <button 
              onClick={onConfirmReset}
              className="w-full sm:w-auto bg-red-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-red-700 transition-colors"
          >
              Yes, Reset
          </button>
           <button 
              onClick={onClose}
              className="w-full sm:w-auto bg-slate-200 text-slate-800 font-bold py-3 px-6 rounded-xl hover:bg-slate-300 transition-colors"
          >
              Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;