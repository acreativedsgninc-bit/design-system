import exampleImage from "figma:asset/2c9dfb24b9b277f9720b07fc30e171f8cc8a6cd0.png";
import { useTheme } from "../contexts/ThemeContext";

export function GetStartedPage() {
  const { isDarkMode } = useTheme();
  
  return (
    <div className="max-w-[900px] mx-auto px-8 py-12">
      {/* Hero Section */}
      <div className="mb-16">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className={`font-['IBM_Plex_Mono:Bold',sans-serif] text-[48px] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-4 leading-tight`}>
              Get started
            </h1>
            <p className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[18px] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#404040]"}`}>
              Start designing and developing beautiful interfaces with DAZN Design System foundations, components, and standards.
            </p>
          </div>
        </div>
      </div>

      {/* Access Guidelines Section */}
      <div className="mb-16">
        <h2 className={`font-['IBM_Plex_Mono:Bold',sans-serif] text-[32px] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-8`}>
          Access up-to-date guidelines and tools
        </h2>
        
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className={`${isDarkMode ? "bg-[#0d0d0d]" : "bg-[#fafafa]"} rounded-[8px] p-6 hover:shadow-lg transition-shadow cursor-pointer`}>
            <div className="w-16 h-16 bg-[#0052cc] rounded-[8px] mb-4 flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M16 6L10 12L16 18L22 12L16 6Z" fill="white"/>
                <path d="M16 14L10 20L16 26L22 20L16 14Z" fill="white" opacity="0.6"/>
              </svg>
            </div>
            <h3 className={`font-['IBM_Plex_Mono:Bold',sans-serif] text-[18px] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-2`}>
              Design
            </h3>
            <p className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[14px] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#404040]"} leading-relaxed`}>
              Explore design guidelines, and access Figma libraries and plugins.
            </p>
          </div>

          <div className={`${isDarkMode ? "bg-[#0d0d0d]" : "bg-[#fafafa]"} rounded-[8px] p-6 hover:shadow-lg transition-shadow cursor-pointer`}>
            <div className="w-16 h-16 bg-[#ff8c00] rounded-[8px] mb-4 flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect x="8" y="8" width="6" height="6" fill="white"/>
                <rect x="18" y="8" width="6" height="6" fill="white"/>
                <rect x="8" y="18" width="6" height="6" fill="white"/>
                <rect x="18" y="18" width="6" height="6" fill="white" opacity="0.6"/>
              </svg>
            </div>
            <h3 className={`font-['IBM_Plex_Mono:Bold',sans-serif] text-[18px] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-2`}>
              Develop
            </h3>
            <p className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[14px] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#404040]"} leading-relaxed`}>
              Set up your environment, and learn how to use components and compose code.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className={`${isDarkMode ? "bg-[#0d0d0d]" : "bg-[#fafafa]"} rounded-[8px] p-6 hover:shadow-lg transition-shadow cursor-pointer`}>
            <div className="w-16 h-16 bg-[#36b37e] rounded-[8px] mb-4 flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M16 8L12 12H20L16 8Z" fill="white"/>
                <path d="M12 14H20V22H12V14Z" fill="white" opacity="0.6"/>
              </svg>
            </div>
            <h3 className={`font-['IBM_Plex_Mono:Bold',sans-serif] text-[18px] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-2`}>
              Content design
            </h3>
            <p className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[14px] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#404040]"} leading-relaxed`}>
              Learn about UI content standards, voice and tone principles, and design assets.
            </p>
          </div>

          <div className={`${isDarkMode ? "bg-[#0d0d0d]" : "bg-[#fafafa]"} rounded-[8px] p-6 hover:shadow-lg transition-shadow cursor-pointer`}>
            <div className="w-16 h-16 bg-[#7d6cff] rounded-[8px] mb-4 flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect x="10" y="10" width="12" height="12" rx="2" stroke="white" strokeWidth="2" fill="none"/>
                <circle cx="20" cy="20" r="6" fill="#ff64dd"/>
              </svg>
            </div>
            <h3 className={`font-['IBM_Plex_Mono:Bold',sans-serif] text-[18px] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-2`}>
              Figma libraries
            </h3>
            <p className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[14px] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#404040]"} leading-relaxed`}>
              Access design system Figma libraries, plugins, and accessibility annotations.
            </p>
          </div>
        </div>
      </div>

      {/* Explore Section */}
      <div>
        <h2 className={`font-['IBM_Plex_Mono:Bold',sans-serif] text-[32px] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-8`}>
          Explore the design system and contact us
        </h2>
        
        <div className="grid grid-cols-2 gap-6">
          <div className={`${isDarkMode ? "bg-[#1a1a1a] border-[#2d2d2d]" : "bg-white border-[#e5e5e5]"} border rounded-[8px] p-6 hover:border-[#0052cc] transition-colors cursor-pointer`}>
            <div className="w-12 h-12 mb-4">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="20" fill="#ff8c00" opacity="0.2"/>
                <circle cx="24" cy="24" r="12" fill="#ff8c00"/>
              </svg>
            </div>
            <h3 className={`font-['IBM_Plex_Mono:Bold',sans-serif] text-[16px] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-2`}>
              Browse components
            </h3>
            <p className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[13px] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#404040]"}`}>
              Explore our library of reusable UI components.
            </p>
          </div>

          <div className={`${isDarkMode ? "bg-[#1a1a1a] border-[#2d2d2d]" : "bg-white border-[#e5e5e5]"} border rounded-[8px] p-6 hover:border-[#0052cc] transition-colors cursor-pointer`}>
            <div className="w-12 h-12 mb-4">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <rect x="10" y="10" width="28" height="28" rx="4" fill="#7d6cff" opacity="0.2"/>
                <rect x="14" y="14" width="20" height="20" rx="2" fill="#7d6cff"/>
              </svg>
            </div>
            <h3 className={`font-['IBM_Plex_Mono:Bold',sans-serif] text-[16px] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-2`}>
              View patterns
            </h3>
            <p className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[13px] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#404040]"}`}>
              Discover common UX patterns and best practices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}