
import React from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, title }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md" 
        onClick={onClose}
      />
      <div className="relative w-full max-w-lg bg-[#1c1917] border border-[#44403c] rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(214,188,126,0.15)] animate-in zoom-in-95 duration-300">
        <div className="flex items-center justify-between p-6 border-b border-[#44403c]">
          <h3 className="text-xl font-magic text-[#d6bc7e]">{title || 'Details'}</h3>
          <button 
            onClick={onClose}
            className="p-2 text-stone-500 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
