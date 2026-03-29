import { useEffect, useRef } from "react";
import { Search, X } from "lucide-react";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
}

export function SearchModal({ isOpen, onClose, isDarkMode }: SearchModalProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      // Focus the input when modal opens
      setTimeout(() => inputRef.current?.focus(), 0);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed top-[80px] left-1/2 -translate-x-1/2 w-full max-w-[920px] z-50 px-4">
        <div className={`${isDarkMode ? "bg-[#1a1a1a]" : "bg-white"} rounded-[12px] shadow-2xl overflow-hidden`}>
          {/* Search Input */}
          <div className={`flex items-center gap-4 px-6 py-5 border-b ${isDarkMode ? "border-[#2d2d2d]" : "border-[#e5e5e5]"}`}>
            <Search size={24} className={isDarkMode ? "text-[#b3b3b3]" : "text-[#808080]"} />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search the DAZN Design System"
              className={`flex-1 text-[20px] font-['IBM_Plex_Mono:Regular',sans-serif] ${isDarkMode ? "text-white bg-[#1a1a1a]" : "text-[#404040] bg-white"} placeholder:text-[#b3b3b3] outline-none`}
            />
            <button
              onClick={onClose}
              className={`flex-shrink-0 p-1 ${isDarkMode ? "hover:bg-[#2d2d2d]" : "hover:bg-[#f5f5f5]"} rounded transition-colors`}
            >
              <X size={24} className={isDarkMode ? "text-[#b3b3b3]" : "text-[#808080]"} />
            </button>
          </div>

          {/* Results Area */}
          <div className="px-6 py-16 min-h-[200px] flex items-center justify-center">
            <p className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[20px] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#808080]"}`}>
              No results
            </p>
          </div>

          {/* Keyboard Shortcuts */}
          <div className={`flex items-center gap-6 px-6 py-4 ${isDarkMode ? "bg-[#0d0d0d] border-t border-[#2d2d2d]" : "bg-[#f5f5f5] border-t border-[#e5e5e5]"}`}>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <kbd className={`flex items-center justify-center w-6 h-6 ${isDarkMode ? "bg-[#2d2d2d] border-[#404040] text-[#b3b3b3]" : "bg-white border-[#d8d8d8] text-[#404040]"} border rounded font-['IBM_Plex_Mono:Regular',sans-serif] text-[12px]`}>
                  ↑
                </kbd>
                <kbd className={`flex items-center justify-center w-6 h-6 ${isDarkMode ? "bg-[#2d2d2d] border-[#404040] text-[#b3b3b3]" : "bg-white border-[#d8d8d8] text-[#404040]"} border rounded font-['IBM_Plex_Mono:Regular',sans-serif] text-[12px]`}>
                  ↓
                </kbd>
              </div>
              <span className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[14px] ${isDarkMode ? "text-[#808080]" : "text-[#808080]"}`}>
                Navigate
              </span>
            </div>

            <div className="flex items-center gap-2">
              <kbd className={`flex items-center justify-center px-2 h-6 ${isDarkMode ? "bg-[#2d2d2d] border-[#404040] text-[#b3b3b3]" : "bg-white border-[#d8d8d8] text-[#404040]"} border rounded font-['IBM_Plex_Mono:Regular',sans-serif] text-[12px]`}>
                ↵
              </kbd>
              <span className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[14px] ${isDarkMode ? "text-[#808080]" : "text-[#808080]"}`}>
                Select
              </span>
            </div>

            <div className="flex items-center gap-2">
              <kbd className={`flex items-center justify-center px-2 h-6 ${isDarkMode ? "bg-[#2d2d2d] border-[#404040] text-[#b3b3b3]" : "bg-white border-[#d8d8d8] text-[#404040]"} border rounded font-['IBM_Plex_Mono:Regular',sans-serif] text-[12px]`}>
                Esc
              </kbd>
              <span className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[14px] ${isDarkMode ? "text-[#808080]" : "text-[#808080]"}`}>
                Close
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}