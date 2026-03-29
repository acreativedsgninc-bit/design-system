import { useTheme } from "../contexts/ThemeContext";

interface PlaceholderPageProps {
  title: string;
  description?: string;
  badge?: string;
}

export function PlaceholderPage({ title, description, badge }: PlaceholderPageProps) {
  const { isDarkMode } = useTheme();
  
  return (
    <div className="max-w-[900px] mx-auto px-8 py-12">
      <div className="flex items-center gap-3 mb-4">
        <h1 className={`font-['IBM_Plex_Mono:Bold',sans-serif] text-[36px] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"}`}>
          {title}
        </h1>
        {badge && (
          <span className="px-3 py-1 bg-[#7d6cff] text-white rounded-[4px] text-[12px] font-['IBM_Plex_Mono:Medium',sans-serif]">
            {badge}
          </span>
        )}
      </div>
      
      {description && (
        <p className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[16px] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#404040]"} mb-8`}>
          {description}
        </p>
      )}

      <div className={`mt-16 ${isDarkMode ? "bg-[#0d0d0d] border-[#2d2d2d]" : "bg-[#fafafa] border-[#e5e5e5]"} border rounded-[8px] p-12 text-center`}>
        <div className="max-w-md mx-auto">
          <div className={`w-16 h-16 ${isDarkMode ? "bg-[#2d2d2d]" : "bg-[#e5e5e5]"} rounded-full mx-auto mb-6 flex items-center justify-center`}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M16 8V16M16 20V20.5M28 16C28 22.6274 22.6274 28 16 28C9.37258 28 4 22.6274 4 16C4 9.37258 9.37258 4 16 4C22.6274 4 28 9.37258 28 16Z" stroke={isDarkMode ? "#b3b3b3" : "#808080"} strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <h2 className={`font-['IBM_Plex_Mono:Bold',sans-serif] text-[20px] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-3`}>
            Coming soon
          </h2>
          <p className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[14px] ${isDarkMode ? "text-[#808080]" : "text-[#808080]"} leading-relaxed`}>
            This page is currently under development. Check back later for updates and documentation.
          </p>
        </div>
      </div>
    </div>
  );
}