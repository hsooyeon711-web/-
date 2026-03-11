import { useEffect } from 'react';

interface ToastProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
}

export default function Toast({ message, isVisible, onClose }: ToastProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-[24px] left-1/2 -translate-x-1/2 z-[200] animate-in fade-in slide-in-from-top-2 duration-300">
      <div className="bg-[#1e293b] border border-[rgba(123,244,37,0.3)] rounded-[12px] px-[20px] py-[14px] shadow-[0px_10px_25px_-5px_rgba(0,0,0,0.4)]">
        <div className="flex items-center gap-[8px]">
          <svg className="shrink-0" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="8" fill="#7BF425" fillOpacity="0.2" />
            <path d="M7 10L9 12L13 8" stroke="#7BF425" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="font-['Pretendard:Medium',sans-serif] text-[14px] text-[#f1f5f9] leading-[20px]">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}
