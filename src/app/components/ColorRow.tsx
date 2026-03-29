import { ColorToken } from "../data/colorTokens";
import svgPaths from "../../imports/svg-i5zqe1815m";

interface ColorRowProps {
  token: ColorToken;
  theme: "dark" | "light";
}

export function ColorRow({ token, theme }: ColorRowProps) {
  const colorValue = theme === "dark" ? token.darkTheme : token.lightTheme;
  
  return (
    <div className="bg-white relative shrink-0 hover:bg-[#fafafa] transition-colors">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        {/* Type Icon */}
        <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-[40px]">
          <div className="overflow-clip relative shrink-0 size-[20px]">
            <div className="absolute left-px size-[18px] top-px">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
                <g>
                  <path 
                    clipRule="evenodd" 
                    d={svgPaths.p5e931f0} 
                    fill="black" 
                    fillOpacity="0.6" 
                    fillRule="evenodd" 
                  />
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Token Name */}
        <div className="content-stretch flex h-[44px] items-center overflow-clip pl-[12px] relative shrink-0 w-[280px]">
          <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">
            {token.name}
          </p>
        </div>

        {/* Color Badge for Theme */}
        <div className="content-stretch flex h-[44px] items-center overflow-clip pl-[12px] relative shrink-0 w-[320px]">
          <div className="bg-[#f5f5f5] content-stretch flex gap-[6px] items-center justify-center overflow-clip px-[8px] py-[4px] relative rounded-[6px] shrink-0">
            {/* Color Swatch */}
            <div 
              className="relative rounded-[3px] shrink-0 size-[14px]"
              style={{ backgroundColor: colorValue }}
            >
              <div 
                aria-hidden="true" 
                className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[3px]" 
              />
            </div>
            
            {/* Alias Reference */}
            <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap">
              <p className="relative shrink-0">↖︎</p>
              <p className="relative shrink-0">{token.alias}</p>
            </div>
            
            <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#999] text-[9px] whitespace-nowrap">{` • `}</p>
            
            {/* Hex Value */}
            <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap">
              {colorValue}
            </p>
          </div>
        </div>

        {/* Description */}
        <div className="content-stretch flex h-[44px] items-center overflow-clip pl-[12px] relative shrink-0 flex-1">
          <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#808080] text-[11px] whitespace-nowrap">
            {token.description}
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}