import { useState } from "react";
import { colorTokens } from "../data/colorTokens";
import { ColorRow } from "../components/ColorRow";

export function ColorAliasPage() {
  const [activeTheme, setActiveTheme] = useState<"dark" | "light">("dark");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Filter tokens based on search
  const filteredTokens = colorTokens.filter(token => 
    token.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    token.alias.toLowerCase().includes(searchQuery.toLowerCase()) ||
    token.darkTheme.toLowerCase().includes(searchQuery.toLowerCase()) ||
    token.lightTheme.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-[1200px] mx-auto px-8 py-12">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="font-['IBM_Plex_Mono:Bold',sans-serif] text-[36px] text-[#1a1a1a] mb-3">
          Color Alias
        </h1>
        <p className="font-['IBM_Plex_Mono:Regular',sans-serif] text-[16px] text-[#404040] mb-2">
          Semantic color tokens that reference primitive colors and adapt to theme modes.
        </p>
        <p className="font-['IBM_Plex_Mono:Regular',sans-serif] text-[12px] text-[#808080]">
          Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </p>
      </div>

      {/* Controls */}
      <div className="mb-6 flex items-center gap-4">
        {/* Search Input */}
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search color tokens by name, alias, or hex value..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2.5 border border-[#e5e5e5] rounded-[6px] font-['IBM_Plex_Mono:Regular',sans-serif] text-[13px] focus:outline-none focus:ring-2 focus:ring-[#0052cc] focus:border-transparent"
          />
        </div>
        
        {/* Theme Toggle */}
        <div className="flex gap-2 bg-[#f5f5f5] p-1 rounded-[6px]">
          <button
            onClick={() => setActiveTheme("dark")}
            className={`px-4 py-2 rounded-[4px] font-['IBM_Plex_Mono:Medium',sans-serif] text-[12px] transition-all ${
              activeTheme === "dark"
                ? "bg-white text-[#1a1a1a] shadow-sm"
                : "text-[#808080] hover:text-[#404040]"
            }`}
          >
            Dark theme
          </button>
          <button
            onClick={() => setActiveTheme("light")}
            className={`px-4 py-2 rounded-[4px] font-['IBM_Plex_Mono:Medium',sans-serif] text-[12px] transition-all ${
              activeTheme === "light"
                ? "bg-white text-[#1a1a1a] shadow-sm"
                : "text-[#808080] hover:text-[#404040]"
            }`}
          >
            Light theme
          </button>
        </div>
      </div>

      {/* Results count */}
      {searchQuery && (
        <div className="mb-4">
          <p className="font-['IBM_Plex_Mono:Regular',sans-serif] text-[12px] text-[#808080]">
            {filteredTokens.length} {filteredTokens.length === 1 ? 'result' : 'results'} found
          </p>
        </div>
      )}

      {/* Table */}
      <div className="rounded-[8px] overflow-hidden border border-[#e5e5e5] shadow-sm">
        {/* Table Header */}
        <div className="bg-[#fafafa] content-stretch flex items-start overflow-clip relative shrink-0 border-b border-[#e5e5e5]">
          <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[12px] relative shrink-0 w-[40px]">
            <p className="font-['IBM_Plex_Mono:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1a1a] text-[11px] whitespace-nowrap">
              Type
            </p>
          </div>
          <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[12px] relative shrink-0 w-[280px]">
            <p className="font-['IBM_Plex_Mono:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1a1a] text-[11px] whitespace-nowrap">
              Token name
            </p>
          </div>
          <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[12px] relative shrink-0 w-[320px]">
            <p className="font-['IBM_Plex_Mono:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1a1a] text-[11px] whitespace-nowrap">
              {activeTheme === "dark" ? "Dark theme [DEFAULT]" : "Light theme [WIP]"}
            </p>
          </div>
          <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[12px] relative shrink-0 flex-1">
            <p className="font-['IBM_Plex_Mono:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1a1a] text-[11px] whitespace-nowrap">
              Description
            </p>
          </div>
        </div>

        {/* Table Rows */}
        <div className="bg-white">
          {filteredTokens.length > 0 ? (
            filteredTokens.map((token, index) => (
              <ColorRow key={index} token={token} theme={activeTheme} />
            ))
          ) : (
            <div className="py-16 text-center">
              <p className="font-['IBM_Plex_Mono:Regular',sans-serif] text-[#808080] text-[14px] mb-2">
                No tokens found
              </p>
              <p className="font-['IBM_Plex_Mono:Regular',sans-serif] text-[#808080] text-[12px]">
                Try adjusting your search query
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-6 flex items-center justify-between">
        <p className="font-['IBM_Plex_Mono:Regular',sans-serif] text-[#808080] text-[11px]">
          {filteredTokens.length} of {colorTokens.length} color tokens
        </p>
        <p className="font-['IBM_Plex_Mono:Regular',sans-serif] text-[#808080] text-[11px]">
          {activeTheme === "dark" ? "Viewing dark theme colors" : "Viewing light theme colors"}
        </p>
      </div>
    </div>
  );
}
