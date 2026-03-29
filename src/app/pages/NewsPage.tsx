import { Link } from "react-router";
import { Search, Moon, Sun, Grid, Newspaper } from "lucide-react";
import { useState } from "react";
import { SearchModal } from "../components/SearchModal";
import { useTheme } from "../contexts/ThemeContext";

export function NewsPage() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className={`flex flex-col h-screen ${isDarkMode ? "bg-[#1a1a1a]" : "bg-white"}`}>
      {/* Top Header - Full Width */}
      <header className={`h-[64px] border-b ${isDarkMode ? "border-[#2d2d2d]" : "border-[#e5e5e5]"} flex items-center justify-between px-8`}>
        <div className="flex items-center gap-6">
          {/* Logo */}
          <Link to="/home" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <svg width="34" height="34" viewBox="0 0 104 104" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M63.7151 35.7588L67.0423 24.5602L70.4502 35.7588H63.7151ZM80.3093 45.5405L71.5735 19.1134C71.3799 18.5292 71.1572 18.1484 70.9087 17.9677C70.6602 17.7902 70.2568 17.6967 69.705 17.6967H64.8804C64.3253 17.6967 63.9155 17.7967 63.6509 17.9903C63.3895 18.1807 63.1732 18.5583 63.0087 19.1134L54.1919 45.5405C54.079 45.6792 54.0241 45.9536 54.0241 46.3699C54.0241 47.0088 54.4146 47.3251 55.1892 47.3251H58.8068C59.1424 47.3251 59.4103 47.3122 59.6168 47.2863C59.8266 47.2573 59.9912 47.1863 60.1171 47.0766C60.2429 46.9668 60.3526 46.799 60.4494 46.5796C60.5462 46.3537 60.6495 46.0632 60.7625 45.705L62.134 41.0836H72.0735L73.487 45.6211C73.6 46.0083 73.7097 46.3149 73.8194 46.5376C73.9292 46.7571 74.055 46.9313 74.1938 47.0572C74.3326 47.1798 74.4971 47.2573 74.694 47.2863C74.8844 47.3121 75.1361 47.3251 75.4427 47.3251H79.3089C80.0834 47.3251 80.4739 47.0088 80.4739 46.3699C80.4739 46.1762 80.4673 46.0439 80.4546 45.9761C80.4384 45.9052 80.39 45.7599 80.3093 45.5405ZM76.0204 56.1772H73.2321C72.5125 56.1772 72.0349 56.2837 71.7993 56.4903C71.5637 56.7 71.4475 57.1228 71.4475 57.7586V73.4456L63.2117 57.7165C62.8793 57.0517 62.5534 56.6289 62.2339 56.4481C61.9144 56.2674 61.3528 56.177 60.5492 56.177H57.9707C57.2511 56.177 56.7703 56.2835 56.5346 56.4901C56.3023 56.6998 56.1829 57.1226 56.1829 57.7584V84.2243C56.1829 84.8665 56.2926 85.2861 56.5153 85.4959C56.738 85.7024 57.2091 85.8057 57.9287 85.8057H60.759C61.4787 85.8057 61.9563 85.7024 62.1919 85.4959C62.4275 85.2861 62.5436 84.8665 62.5436 84.2243V68.4951L70.7794 84.2665C71.1118 84.9345 71.4378 85.3572 71.7573 85.5348C72.0768 85.7187 72.6383 85.8059 73.4419 85.8059H76.0204C76.7401 85.8059 77.2177 85.7026 77.4533 85.4961C77.6889 85.2863 77.8083 84.8667 77.8083 84.2245V57.7586C77.8083 57.1229 77.6889 56.7001 77.4533 56.4903C77.2177 56.2837 76.7401 56.1772 76.0204 56.1772ZM89.8329 53.673L97.0134 60.8502V97.0111H6.49141V60.8477L13.6622 53.6737C14.724 52.6119 14.724 50.8919 13.6622 49.8334L6.49141 42.6594V6.49276H97.0134V42.6536L89.8329 49.8309C88.7711 50.8926 88.7711 52.6113 89.8329 53.673ZM103.5 0.00644514H0.00736587V45.7738L5.98737 51.7538L0.00736587 57.7338V103.499H103.5V57.7338L97.52 51.7538L103.5 45.7738V0.00644514ZM46.0177 79.6463H34.3292L46.6373 62.3391C46.8309 62.0616 46.9568 61.8389 47.0149 61.6711C47.0697 61.5065 47.0956 61.3129 47.0956 61.0902V57.7598C47.0956 57.1241 46.9794 56.7013 46.7438 56.4915C46.505 56.2849 46.0242 56.1785 45.3013 56.1785H27.529C26.8868 56.1785 26.4706 56.2979 26.2769 56.5302C26.0801 56.769 25.9832 57.2595 25.9832 58.0115V60.5061C25.9832 61.2548 26.0801 61.7485 26.2769 61.9841C26.4705 62.2197 26.8868 62.3392 27.529 62.3392H38.4979L26.3575 79.6463C26.051 80.0368 25.8961 80.4273 25.8961 80.8114V84.2257C25.8961 84.8679 26.0155 85.2875 26.2543 85.4972C26.4866 85.7038 26.9675 85.807 27.6936 85.807H46.0177C46.6599 85.807 47.0762 85.6909 47.2731 85.4553C47.4667 85.2197 47.5636 84.7291 47.5636 83.9772V81.4794C47.5636 80.7307 47.4667 80.2401 47.2731 80.0045C47.0762 79.7657 46.6599 79.6463 46.0177 79.6463ZM40.5768 35.5081C40.5768 36.6473 40.5025 37.5992 40.3476 38.3609C40.196 39.1225 39.9475 39.7422 39.5989 40.2133C39.2536 40.6813 38.7986 41.0136 38.2273 41.2105C37.6594 41.4041 36.959 41.5009 36.1296 41.5009H32.7185V23.5221H36.1296C37.7077 23.5221 38.8437 23.99 39.5375 24.9162C40.2314 25.8457 40.5767 27.3818 40.5767 29.5182L40.5768 35.5081ZM46.5244 23.4834C45.553 21.5116 44.2299 20.0562 42.555 19.1138C40.8736 18.1682 38.7631 17.6971 36.2104 17.6971H27.6877C26.9649 17.6971 26.4872 17.8036 26.2516 18.0101C26.016 18.2199 25.8966 18.6426 25.8966 19.2784V45.7476C25.8966 46.3866 26.016 46.8061 26.2516 47.016C26.4872 47.2225 26.9648 47.3258 27.6877 47.3258H37.2497C41.771 47.3258 44.8625 45.3992 46.5249 41.5427C46.9122 40.6552 47.1833 39.7613 47.3349 38.8577C47.4898 37.9573 47.5641 36.8116 47.5641 35.4271V29.8086C47.5641 28.2273 47.4898 26.9784 47.3349 26.0618C47.1833 25.1453 46.9117 24.287 46.5244 23.4834Z" fill={isDarkMode ? "#ffffff" : "#080E12"} />
            </svg>
            <span className={`font-['IBM_Plex_Mono:Bold',sans-serif] text-[16px] font-bold ${isDarkMode ? "text-white" : "text-[#1a1a1a]"}`}>
              DAZN Design System
            </span>
          </Link>
        </div>

        <div className="flex items-start gap-4">
          <Link 
            to="/get-started"
            className={`flex items-center gap-2 px-[20px] py-[4px] rounded-[4px] transition-colors ${isDarkMode ? "hover:bg-[#2d2d2d]" : "hover:bg-[#f5f5f5]"}`}
          >
            <Grid size={16} className={isDarkMode ? "text-[#b3b3b3]" : "text-[#404040]"} />
            <span className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[16px] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#808080]"}`}>
              Design system
            </span>
          </Link>
          <Link 
            to="/news"
            className="flex items-center gap-2 rounded-[4px] transition-colors px-[20px] py-[4px] bg-[#080E12]"
          >
            <Newspaper size={16} className="text-white" />
            <span className="font-['IBM_Plex_Mono:Regular',sans-serif] text-[16px] text-white">
              News
            </span>
          </Link>

          <button 
            className={`flex items-center gap-2 px-[20px] py-[4px] rounded-[4px] transition-colors ${isDarkMode ? "hover:bg-[#2d2d2d]" : "hover:bg-[#f5f5f5]"}`}
            onClick={() => setIsSearchOpen(true)}
          >
            <Search size={16} className={isDarkMode ? "text-[#b3b3b3]" : "text-[#404040]"} />
            <span className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[16px] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#808080]"}`}>
              Search
            </span>
          </button>
          
          <button 
            className={`flex items-center gap-2 px-[20px] py-[4px] rounded-[4px] transition-colors ${isDarkMode ? "hover:bg-[#2d2d2d]" : "hover:bg-[#f5f5f5]"}`}
            onClick={toggleTheme}
          >
            {isDarkMode ? <Sun size={16} className="text-[#b3b3b3]" /> : <Moon size={16} className="text-[#404040]" />}
            <span className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[16px] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#404040]"}`}>
              Theme
            </span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-[1200px] mx-auto px-8 py-12">
          <h1 className={`text-[48px] font-['IBM_Plex_Mono:Bold',sans-serif] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-8`}>
            What's new
          </h1>

          {/* News Items */}
          <div className="space-y-8">
            {/* News Item 1 */}
            <article className={`border-b ${isDarkMode ? "border-[#2d2d2d]" : "border-[#e5e5e5]"} pb-8`}>
              <div className="flex items-center gap-3 mb-3">
                <span className={`font-['IBM_Plex_Mono:Medium',sans-serif] text-[14px] ${isDarkMode ? "text-[#808080]" : "text-[#808080]"}`}>
                  March 26, 2026
                </span>
                <span className="px-3 py-1 bg-[#e3f5ff] text-[#0052cc] rounded-[4px] font-['IBM_Plex_Mono:Medium',sans-serif] text-[12px]">
                  Component
                </span>
              </div>
              <h2 className={`text-[32px] font-['IBM_Plex_Mono:Bold',sans-serif] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-3`}>
                New button variants released
              </h2>
              <p className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[16px] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#404040]"} leading-relaxed`}>
                We've added new button variants to support more use cases across products. The new variants include ghost, link, and danger styles with improved accessibility and hover states.
              </p>
            </article>

            {/* News Item 2 */}
            <article className={`border-b ${isDarkMode ? "border-[#2d2d2d]" : "border-[#e5e5e5]"} pb-8`}>
              <div className="flex items-center gap-3 mb-3">
                <span className={`font-['IBM_Plex_Mono:Medium',sans-serif] text-[14px] ${isDarkMode ? "text-[#808080]" : "text-[#808080]"}`}>
                  March 20, 2026
                </span>
                <span className="px-3 py-1 bg-[#fff3e0] text-[#e07500] rounded-[4px] font-['IBM_Plex_Mono:Medium',sans-serif] text-[12px]">
                  Foundation
                </span>
              </div>
              <h2 className={`text-[32px] font-['IBM_Plex_Mono:Bold',sans-serif] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-3`}>
                Color token updates for dark mode
              </h2>
              <p className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[16px] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#404040]"} leading-relaxed`}>
                Enhanced dark mode support with updated color tokens. All alias tokens now have optimized dark mode variants for better contrast and readability.
              </p>
            </article>

            {/* News Item 3 */}
            <article className={`border-b ${isDarkMode ? "border-[#2d2d2d]" : "border-[#e5e5e5]"} pb-8`}>
              <div className="flex items-center gap-3 mb-3">
                <span className={`font-['IBM_Plex_Mono:Medium',sans-serif] text-[14px] ${isDarkMode ? "text-[#808080]" : "text-[#808080]"}`}>
                  March 15, 2026
                </span>
                <span className="px-3 py-1 bg-[#e8f5e9] text-[#00a651] rounded-[4px] font-['IBM_Plex_Mono:Medium',sans-serif] text-[12px]">
                  Documentation
                </span>
              </div>
              <h2 className={`text-[32px] font-['IBM_Plex_Mono:Bold',sans-serif] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-3`}>
                Improved accessibility guidelines
              </h2>
              <p className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[16px] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#404040]"} leading-relaxed`}>
                Updated accessibility documentation with WCAG 2.2 AA compliance standards, including new keyboard navigation patterns and screen reader best practices.
              </p>
            </article>

            {/* News Item 4 */}
            <article className="pb-8">
              <div className="flex items-center gap-3 mb-3">
                <span className={`font-['IBM_Plex_Mono:Medium',sans-serif] text-[14px] ${isDarkMode ? "text-[#808080]" : "text-[#808080]"}`}>
                  March 10, 2026
                </span>
                <span className="px-3 py-1 bg-[#e3f5ff] text-[#0052cc] rounded-[4px] font-['IBM_Plex_Mono:Medium',sans-serif] text-[12px]">
                  Component
                </span>
              </div>
              <h2 className={`text-[32px] font-['IBM_Plex_Mono:Bold',sans-serif] ${isDarkMode ? "text-white" : "text-[#1a1a1a]"} mb-3`}>
                Modal dialog improvements
              </h2>
              <p className={`font-['IBM_Plex_Mono:Regular',sans-serif] text-[16px] ${isDarkMode ? "text-[#b3b3b3]" : "text-[#404040]"} leading-relaxed`}>
                Modal dialogs now support better focus management, improved animation performance, and responsive layouts for mobile devices.
              </p>
            </article>
          </div>
        </div>
      </main>

      {/* Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} isDarkMode={isDarkMode} />
    </div>
  );
}