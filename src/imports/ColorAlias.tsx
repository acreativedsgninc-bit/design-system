import svgPaths from "./svg-i5zqe1815m";

function TitleText() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-name="Title Text">
      <p className="font-['IBM_Plex_Mono:Bold',sans-serif] relative shrink-0 text-[#1a1a1a] text-[20px]">Variables Documentation - alias</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] relative shrink-0 text-[#808080] text-[12px]">Generated: 09/02/2025</p>
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-name="Title">
      <TitleText />
    </div>
  );
}

function HeaderType() {
  return (
    <div className="content-stretch flex h-[36px] items-center overflow-clip pl-[8px] relative shrink-0 w-[40px]" data-name="Header Type">
      <p className="font-['IBM_Plex_Mono:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1a1a] text-[12px] whitespace-nowrap">Type</p>
    </div>
  );
}

function HeaderTokenName() {
  return (
    <div className="content-stretch flex h-[36px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Header Token name">
      <p className="font-['IBM_Plex_Mono:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1a1a] text-[12px] whitespace-nowrap">Token name</p>
    </div>
  );
}

function HeaderDarkThemeDefault() {
  return (
    <div className="content-stretch flex h-[36px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Header dark-theme [DEFAULT]">
      <p className="font-['IBM_Plex_Mono:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1a1a] text-[12px] whitespace-nowrap">dark-theme [DEFAULT]</p>
    </div>
  );
}

function HeaderLightThemeWip() {
  return (
    <div className="content-stretch flex h-[36px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Header light-theme [WIP]">
      <p className="font-['IBM_Plex_Mono:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1a1a] text-[12px] whitespace-nowrap">light-theme [WIP]</p>
    </div>
  );
}

function HeaderDescription() {
  return (
    <div className="content-stretch flex h-[36px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Header Description">
      <p className="font-['IBM_Plex_Mono:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1a1a] text-[12px] whitespace-nowrap">Description</p>
    </div>
  );
}

function TableHeader() {
  return (
    <div className="bg-[#f5f5f5] content-stretch flex items-start overflow-clip relative rounded-[4px] shrink-0" data-name="Table Header">
      <HeaderType />
      <HeaderTokenName />
      <HeaderDarkThemeDefault />
      <HeaderLightThemeWip />
      <HeaderDescription />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame />
    </div>
  );
}

function TypeContainer() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon />
    </div>
  );
}

function NameContainer() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents [WIP]/blue/bahamas</p>
    </div>
  );
}

function AliasTextContainer() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/bahamas</p>
    </div>
  );
}

function AliasBadge() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#00fff0] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#00FFF0</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge />
    </div>
  );
}

function AliasTextContainer1() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/bahamas</p>
    </div>
  );
}

function AliasBadge1() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#00fff0] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer1 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#00FFF0</p>
    </div>
  );
}

function ValueContainerLightThemeWip() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge1 />
    </div>
  );
}

function DescriptionContainer() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowAccentsWipBlueBahamas() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents [WIP]/blue/bahamas">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer />
        <NameContainer />
        <ValueContainerDarkThemeDefault />
        <ValueContainerLightThemeWip />
        <DescriptionContainer />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame1 />
    </div>
  );
}

function TypeContainer1() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon1 />
    </div>
  );
}

function NameContainer1() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents [WIP]/blue/cornflower</p>
    </div>
  );
}

function AliasTextContainer2() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/cornflower</p>
    </div>
  );
}

function AliasBadge2() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#65a3ff] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer2 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#65A3FF</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault1() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge2 />
    </div>
  );
}

function AliasTextContainer3() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/cornflower</p>
    </div>
  );
}

function AliasBadge3() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#65a3ff] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer3 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#65A3FF</p>
    </div>
  );
}

function ValueContainerLightThemeWip1() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge3 />
    </div>
  );
}

function DescriptionContainer1() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowAccentsWipBlueCornflower() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents [WIP]/blue/cornflower">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer1 />
        <NameContainer1 />
        <ValueContainerDarkThemeDefault1 />
        <ValueContainerLightThemeWip1 />
        <DescriptionContainer1 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon2() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame2 />
    </div>
  );
}

function TypeContainer2() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon2 />
    </div>
  );
}

function NameContainer2() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents [WIP]/green/aqua-mint</p>
    </div>
  );
}

function AliasTextContainer4() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/aqua-mint</p>
    </div>
  );
}

function AliasBadge4() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#00ffb2] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer4 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#00FFB2</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault2() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge4 />
    </div>
  );
}

function AliasTextContainer5() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/aqua-mint</p>
    </div>
  );
}

function AliasBadge5() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#00ffb2] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer5 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#00FFB2</p>
    </div>
  );
}

function ValueContainerLightThemeWip2() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge5 />
    </div>
  );
}

function DescriptionContainer2() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowAccentsWipGreenAquaMint() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents [WIP]/green/aqua-mint">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer2 />
        <NameContainer2 />
        <ValueContainerDarkThemeDefault2 />
        <ValueContainerLightThemeWip2 />
        <DescriptionContainer2 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon3() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame3 />
    </div>
  );
}

function TypeContainer3() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon3 />
    </div>
  );
}

function NameContainer3() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents [WIP]/green/grass</p>
    </div>
  );
}

function AliasTextContainer6() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/grass</p>
    </div>
  );
}

function AliasBadge6() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#1dbf00] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer6 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#1DBF00</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault3() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge6 />
    </div>
  );
}

function AliasTextContainer7() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/grass</p>
    </div>
  );
}

function AliasBadge7() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#1dbf00] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer7 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#1DBF00</p>
    </div>
  );
}

function ValueContainerLightThemeWip3() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge7 />
    </div>
  );
}

function DescriptionContainer3() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowAccentsWipGreenGrass() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents [WIP]/green/grass">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer3 />
        <NameContainer3 />
        <ValueContainerDarkThemeDefault3 />
        <ValueContainerLightThemeWip3 />
        <DescriptionContainer3 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon4() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame4 />
    </div>
  );
}

function TypeContainer4() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon4 />
    </div>
  );
}

function NameContainer4() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents [WIP]/green/lime</p>
    </div>
  );
}

function AliasTextContainer8() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/lime</p>
    </div>
  );
}

function AliasBadge8() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#92ff08] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer8 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#92FF08</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault4() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge8 />
    </div>
  );
}

function AliasTextContainer9() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/lime</p>
    </div>
  );
}

function AliasBadge9() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#92ff08] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer9 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#92FF08</p>
    </div>
  );
}

function ValueContainerLightThemeWip4() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge9 />
    </div>
  );
}

function DescriptionContainer4() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowAccentsWipGreenLime() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents [WIP]/green/lime">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer4 />
        <NameContainer4 />
        <ValueContainerDarkThemeDefault4 />
        <ValueContainerLightThemeWip4 />
        <DescriptionContainer4 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon5() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame5 />
    </div>
  );
}

function TypeContainer5() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon5 />
    </div>
  );
}

function NameContainer5() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents [WIP]/green/sea</p>
    </div>
  );
}

function AliasTextContainer10() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/sea</p>
    </div>
  );
}

function AliasBadge10() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#05d999] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer10 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#05D999</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault5() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge10 />
    </div>
  );
}

function AliasTextContainer11() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/sea</p>
    </div>
  );
}

function AliasBadge11() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#05d999] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer11 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#05D999</p>
    </div>
  );
}

function ValueContainerLightThemeWip5() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge11 />
    </div>
  );
}

function DescriptionContainer5() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowAccentsWipGreenSea() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents [WIP]/green/sea">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer5 />
        <NameContainer5 />
        <ValueContainerDarkThemeDefault5 />
        <ValueContainerLightThemeWip5 />
        <DescriptionContainer5 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon6() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame6 />
    </div>
  );
}

function TypeContainer6() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon6 />
    </div>
  );
}

function NameContainer6() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents [WIP]/orange/tangerine</p>
    </div>
  );
}

function AliasTextContainer12() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/tangerine</p>
    </div>
  );
}

function AliasBadge12() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ff8c00] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer12 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FF8C00</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault6() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge12 />
    </div>
  );
}

function AliasTextContainer13() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/tangerine</p>
    </div>
  );
}

function AliasBadge13() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ff8c00] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer13 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FF8C00</p>
    </div>
  );
}

function ValueContainerLightThemeWip6() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge13 />
    </div>
  );
}

function DescriptionContainer6() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowAccentsWipOrangeTangerine() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents [WIP]/orange/tangerine">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer6 />
        <NameContainer6 />
        <ValueContainerDarkThemeDefault6 />
        <ValueContainerLightThemeWip6 />
        <DescriptionContainer6 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon7() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame7 />
    </div>
  );
}

function TypeContainer7() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon7 />
    </div>
  );
}

function NameContainer7() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents [WIP]/pink/coral</p>
    </div>
  );
}

function AliasTextContainer14() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/coral</p>
    </div>
  );
}

function AliasBadge14() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ff8a75] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer14 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FF8A75</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault7() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge14 />
    </div>
  );
}

function AliasTextContainer15() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/coral</p>
    </div>
  );
}

function AliasBadge15() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ff8a75] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer15 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FF8A75</p>
    </div>
  );
}

function ValueContainerLightThemeWip7() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge15 />
    </div>
  );
}

function DescriptionContainer7() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowAccentsWipPinkCoral() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents [WIP]/pink/coral">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer7 />
        <NameContainer7 />
        <ValueContainerDarkThemeDefault7 />
        <ValueContainerLightThemeWip7 />
        <DescriptionContainer7 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon8() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame8 />
    </div>
  );
}

function TypeContainer8() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon8 />
    </div>
  );
}

function NameContainer8() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents [WIP]/pink/magenta</p>
    </div>
  );
}

function AliasTextContainer16() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/magenta</p>
    </div>
  );
}

function AliasBadge16() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ff64dd] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer16 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FF64DD</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault8() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge16 />
    </div>
  );
}

function AliasTextContainer17() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/magenta</p>
    </div>
  );
}

function AliasBadge17() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ff64dd] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer17 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FF64DD</p>
    </div>
  );
}

function ValueContainerLightThemeWip8() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge17 />
    </div>
  );
}

function DescriptionContainer8() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowAccentsWipPinkMagenta() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents [WIP]/pink/magenta">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer8 />
        <NameContainer8 />
        <ValueContainerDarkThemeDefault8 />
        <ValueContainerLightThemeWip8 />
        <DescriptionContainer8 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon9() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame9 />
    </div>
  );
}

function TypeContainer9() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon9 />
    </div>
  );
}

function NameContainer9() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents [WIP]/pink/peach</p>
    </div>
  );
}

function AliasTextContainer18() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/peach</p>
    </div>
  );
}

function AliasBadge18() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ffb19e] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer18 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FFB19E</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault9() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge18 />
    </div>
  );
}

function AliasTextContainer19() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/peach</p>
    </div>
  );
}

function AliasBadge19() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ffb19e] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer19 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FFB19E</p>
    </div>
  );
}

function ValueContainerLightThemeWip9() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge19 />
    </div>
  );
}

function DescriptionContainer9() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowAccentsWipPinkPeach() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents [WIP]/pink/peach">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer9 />
        <NameContainer9 />
        <ValueContainerDarkThemeDefault9 />
        <ValueContainerLightThemeWip9 />
        <DescriptionContainer9 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon10() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame10 />
    </div>
  );
}

function TypeContainer10() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon10 />
    </div>
  );
}

function NameContainer10() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents [WIP]/pink/powder</p>
    </div>
  );
}

function AliasTextContainer20() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/powder-pink</p>
    </div>
  );
}

function AliasBadge20() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ff76d1] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer20 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FF76D1</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault10() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge20 />
    </div>
  );
}

function AliasTextContainer21() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/powder-pink</p>
    </div>
  );
}

function AliasBadge21() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ff76d1] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer21 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FF76D1</p>
    </div>
  );
}

function ValueContainerLightThemeWip10() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge21 />
    </div>
  );
}

function DescriptionContainer10() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowAccentsWipPinkPowder() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents [WIP]/pink/powder">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer10 />
        <NameContainer10 />
        <ValueContainerDarkThemeDefault10 />
        <ValueContainerLightThemeWip10 />
        <DescriptionContainer10 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon11() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame11 />
    </div>
  );
}

function TypeContainer11() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon11 />
    </div>
  );
}

function NameContainer11() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents [WIP]/pink/rose</p>
    </div>
  );
}

function AliasTextContainer22() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/rose</p>
    </div>
  );
}

function AliasBadge22() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ff7a7a] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer22 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FF7A7A</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault11() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge22 />
    </div>
  );
}

function AliasTextContainer23() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/rose</p>
    </div>
  );
}

function AliasBadge23() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ff7a7a] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer23 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FF7A7A</p>
    </div>
  );
}

function ValueContainerLightThemeWip11() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge23 />
    </div>
  );
}

function DescriptionContainer11() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowAccentsWipPinkRose() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents [WIP]/pink/rose">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer11 />
        <NameContainer11 />
        <ValueContainerDarkThemeDefault11 />
        <ValueContainerLightThemeWip11 />
        <DescriptionContainer11 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame12() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon12() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame12 />
    </div>
  );
}

function TypeContainer12() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon12 />
    </div>
  );
}

function NameContainer12() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents [WIP]/purple/lavender</p>
    </div>
  );
}

function AliasTextContainer24() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/lavender</p>
    </div>
  );
}

function AliasBadge24() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#949eff] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer24 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#949EFF</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault12() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge24 />
    </div>
  );
}

function AliasTextContainer25() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/lavender</p>
    </div>
  );
}

function AliasBadge25() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#949eff] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer25 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#949EFF</p>
    </div>
  );
}

function ValueContainerLightThemeWip12() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge25 />
    </div>
  );
}

function DescriptionContainer12() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowAccentsWipPurpleLavender() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents [WIP]/purple/lavender">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer12 />
        <NameContainer12 />
        <ValueContainerDarkThemeDefault12 />
        <ValueContainerLightThemeWip12 />
        <DescriptionContainer12 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame13() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon13() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame13 />
    </div>
  );
}

function TypeContainer13() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon13 />
    </div>
  );
}

function NameContainer13() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents [WIP]/purple/orchid</p>
    </div>
  );
}

function AliasTextContainer26() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/orchid</p>
    </div>
  );
}

function AliasBadge26() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ef8aff] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer26 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#EF8AFF</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault13() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge26 />
    </div>
  );
}

function AliasTextContainer27() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/orchid</p>
    </div>
  );
}

function AliasBadge27() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ef8aff] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer27 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#EF8AFF</p>
    </div>
  );
}

function ValueContainerLightThemeWip13() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge27 />
    </div>
  );
}

function DescriptionContainer13() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowAccentsWipPurpleOrchid() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents [WIP]/purple/orchid">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer13 />
        <NameContainer13 />
        <ValueContainerDarkThemeDefault13 />
        <ValueContainerLightThemeWip13 />
        <DescriptionContainer13 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame14() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon14() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame14 />
    </div>
  );
}

function TypeContainer14() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon14 />
    </div>
  );
}

function NameContainer14() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents [WIP]/purple/plum</p>
    </div>
  );
}

function AliasTextContainer28() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/plum</p>
    </div>
  );
}

function AliasBadge28() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ba90ff] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer28 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#BA90FF</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault14() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge28 />
    </div>
  );
}

function AliasTextContainer29() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/plum</p>
    </div>
  );
}

function AliasBadge29() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ba90ff] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer29 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#BA90FF</p>
    </div>
  );
}

function ValueContainerLightThemeWip14() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge29 />
    </div>
  );
}

function DescriptionContainer14() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowAccentsWipPurplePlum() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents [WIP]/purple/plum">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer14 />
        <NameContainer14 />
        <ValueContainerDarkThemeDefault14 />
        <ValueContainerLightThemeWip14 />
        <DescriptionContainer14 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame15() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon15() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame15 />
    </div>
  );
}

function TypeContainer15() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon15 />
    </div>
  );
}

function NameContainer15() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents [WIP]/purple/violet</p>
    </div>
  );
}

function AliasTextContainer30() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/violet</p>
    </div>
  );
}

function AliasBadge30() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#d083ff] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer30 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#D083FF</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault15() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge30 />
    </div>
  );
}

function AliasTextContainer31() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">accents/violet</p>
    </div>
  );
}

function AliasBadge31() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#d083ff] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer31 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#D083FF</p>
    </div>
  );
}

function ValueContainerLightThemeWip15() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge31 />
    </div>
  );
}

function DescriptionContainer15() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowAccentsWipPurpleViolet() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents [WIP]/purple/violet">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer15 />
        <NameContainer15 />
        <ValueContainerDarkThemeDefault15 />
        <ValueContainerLightThemeWip15 />
        <DescriptionContainer15 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame16() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon16() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame16 />
    </div>
  );
}

function TypeContainer16() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon16 />
    </div>
  );
}

function NameContainer16() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/border/default</p>
    </div>
  );
}

function AliasTextContainer32() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-700</p>
    </div>
  );
}

function AliasBadge32() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#3d4549] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer32 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#3D4549</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault16() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge32 />
    </div>
  );
}

function AliasTextContainer33() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-300</p>
    </div>
  );
}

function AliasBadge33() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#dddedf] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer33 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#DDDEDF</p>
    </div>
  );
}

function ValueContainerLightThemeWip16() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge33 />
    </div>
  );
}

function DescriptionContainer16() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseBorderDefault() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/border/default">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer16 />
        <NameContainer16 />
        <ValueContainerDarkThemeDefault16 />
        <ValueContainerLightThemeWip16 />
        <DescriptionContainer16 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame17() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon17() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame17 />
    </div>
  );
}

function TypeContainer17() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon17 />
    </div>
  );
}

function NameContainer17() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/border/highlight</p>
    </div>
  );
}

function AliasTextContainer34() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-400</p>
    </div>
  );
}

function AliasBadge34() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ced0d2] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer34 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#CED0D2</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault17() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge34 />
    </div>
  );
}

function AliasTextContainer35() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-600</p>
    </div>
  );
}

function AliasBadge35() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#6d7377] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer35 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#6D7377</p>
    </div>
  );
}

function ValueContainerLightThemeWip17() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge35 />
    </div>
  );
}

function DescriptionContainer17() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseBorderHighlight() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/border/highlight">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer17 />
        <NameContainer17 />
        <ValueContainerDarkThemeDefault17 />
        <ValueContainerLightThemeWip17 />
        <DescriptionContainer17 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame18() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon18() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame18 />
    </div>
  );
}

function TypeContainer18() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon18 />
    </div>
  );
}

function NameContainer18() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/border/inverse</p>
    </div>
  );
}

function AliasTextContainer36() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-50</p>
    </div>
  );
}

function AliasBadge36() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#f9fafa] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer36 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#F9FAFA</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault18() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge36 />
    </div>
  );
}

function AliasTextContainer37() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-950</p>
    </div>
  );
}

function AliasBadge37() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#080e12] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer37 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#080E12</p>
    </div>
  );
}

function ValueContainerLightThemeWip18() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge37 />
    </div>
  );
}

function DescriptionContainer18() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseBorderInverse() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/border/inverse">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer18 />
        <NameContainer18 />
        <ValueContainerDarkThemeDefault18 />
        <ValueContainerLightThemeWip18 />
        <DescriptionContainer18 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame19() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon19() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame19 />
    </div>
  );
}

function TypeContainer19() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon19 />
    </div>
  );
}

function NameContainer19() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/border/muted</p>
    </div>
  );
}

function AliasTextContainer38() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-600</p>
    </div>
  );
}

function AliasBadge38() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#6d7377] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer38 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#6D7377</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault19() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge38 />
    </div>
  );
}

function AliasTextContainer39() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-400</p>
    </div>
  );
}

function AliasBadge39() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ced0d2] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer39 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#CED0D2</p>
    </div>
  );
}

function ValueContainerLightThemeWip19() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge39 />
    </div>
  );
}

function DescriptionContainer19() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseBorderMuted() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/border/muted">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer19 />
        <NameContainer19 />
        <ValueContainerDarkThemeDefault19 />
        <ValueContainerLightThemeWip19 />
        <DescriptionContainer19 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame20() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon20() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame20 />
    </div>
  );
}

function TypeContainer20() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon20 />
    </div>
  );
}

function NameContainer20() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/border/neutral</p>
    </div>
  );
}

function AliasTextContainer40() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-500</p>
    </div>
  );
}

function AliasBadge40() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#9ea2a4] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer40 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#9EA2A4</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault20() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge40 />
    </div>
  );
}

function AliasTextContainer41() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-500</p>
    </div>
  );
}

function AliasBadge41() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#9ea2a4] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer41 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#9EA2A4</p>
    </div>
  );
}

function ValueContainerLightThemeWip20() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge41 />
    </div>
  );
}

function DescriptionContainer20() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseBorderNeutral() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/border/neutral">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer20 />
        <NameContainer20 />
        <ValueContainerDarkThemeDefault20 />
        <ValueContainerLightThemeWip20 />
        <DescriptionContainer20 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame21() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon21() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame21 />
    </div>
  );
}

function TypeContainer21() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon21 />
    </div>
  );
}

function NameContainer21() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/border/secondary</p>
    </div>
  );
}

function AliasTextContainer42() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-750</p>
    </div>
  );
}

function AliasBadge42() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#242d33] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer42 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#242D33</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault21() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge42 />
    </div>
  );
}

function AliasTextContainer43() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-150</p>
    </div>
  );
}

function AliasBadge43() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#f0f2f2] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer43 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#F0F2F2</p>
    </div>
  );
}

function ValueContainerLightThemeWip21() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge43 />
    </div>
  );
}

function DescriptionContainer21() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseBorderSecondary() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/border/secondary">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer21 />
        <NameContainer21 />
        <ValueContainerDarkThemeDefault21 />
        <ValueContainerLightThemeWip21 />
        <DescriptionContainer21 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame22() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon22() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame22 />
    </div>
  );
}

function TypeContainer22() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon22 />
    </div>
  );
}

function NameContainer22() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/border/static-dark</p>
    </div>
  );
}

function AliasTextContainer44() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-950</p>
    </div>
  );
}

function AliasBadge44() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#080e12] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer44 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#080E12</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault22() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge44 />
    </div>
  );
}

function AliasTextContainer45() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-950</p>
    </div>
  );
}

function AliasBadge45() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#080e12] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer45 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#080E12</p>
    </div>
  );
}

function ValueContainerLightThemeWip22() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge45 />
    </div>
  );
}

function DescriptionContainer22() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseBorderStaticDark() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/border/static-dark">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer22 />
        <NameContainer22 />
        <ValueContainerDarkThemeDefault22 />
        <ValueContainerLightThemeWip22 />
        <DescriptionContainer22 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame23() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon23() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame23 />
    </div>
  );
}

function TypeContainer23() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon23 />
    </div>
  );
}

function NameContainer23() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/border/static-light</p>
    </div>
  );
}

function AliasTextContainer46() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-50</p>
    </div>
  );
}

function AliasBadge46() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#f9fafa] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer46 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#F9FAFA</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault23() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge46 />
    </div>
  );
}

function AliasTextContainer47() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-50</p>
    </div>
  );
}

function AliasBadge47() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#f9fafa] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer47 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#F9FAFA</p>
    </div>
  );
}

function ValueContainerLightThemeWip23() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge47 />
    </div>
  );
}

function DescriptionContainer23() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseBorderStaticLight() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/border/static-light">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer23 />
        <NameContainer23 />
        <ValueContainerDarkThemeDefault23 />
        <ValueContainerLightThemeWip23 />
        <DescriptionContainer23 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame24() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon24() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame24 />
    </div>
  );
}

function TypeContainer24() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon24 />
    </div>
  );
}

function NameContainer24() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/border/transparent-static-dark</p>
    </div>
  );
}

function ColorSwatchContainer() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#e6e6e6] left-0 size-[20px] top-0" data-name="Transparency Background" />
        <div className="absolute bg-[#ccc] left-0 size-[10px] top-0" data-name="Checker Square 1" />
        <div className="absolute bg-[#ccc] left-[10px] size-[10px] top-[10px]" data-name="Checker Square 2" />
        <div className="absolute bg-[rgba(12,22,28,0.1)] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#0C161C @ 10%</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault24() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <ColorContainer />
    </div>
  );
}

function ColorSwatchContainer1() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#e6e6e6] left-0 size-[20px] top-0" data-name="Transparency Background" />
        <div className="absolute bg-[#ccc] left-0 size-[10px] top-0" data-name="Checker Square 1" />
        <div className="absolute bg-[#ccc] left-[10px] size-[10px] top-[10px]" data-name="Checker Square 2" />
        <div className="absolute bg-[rgba(12,22,28,0.1)] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer1 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#0C161C @ 10%</p>
    </div>
  );
}

function ValueContainerLightThemeWip24() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <ColorContainer1 />
    </div>
  );
}

function DescriptionContainer24() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseBorderTransparentStaticDark() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/border/transparent-static-dark">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer24 />
        <NameContainer24 />
        <ValueContainerDarkThemeDefault24 />
        <ValueContainerLightThemeWip24 />
        <DescriptionContainer24 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame25() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon25() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame25 />
    </div>
  );
}

function TypeContainer25() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon25 />
    </div>
  );
}

function NameContainer25() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/border/transparent-static-light</p>
    </div>
  );
}

function ColorSwatchContainer2() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#e6e6e6] left-0 size-[20px] top-0" data-name="Transparency Background" />
        <div className="absolute bg-[#ccc] left-0 size-[10px] top-0" data-name="Checker Square 1" />
        <div className="absolute bg-[#ccc] left-[10px] size-[10px] top-[10px]" data-name="Checker Square 2" />
        <div className="absolute bg-[rgba(249,250,250,0.2)] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer2 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#F9FAFA @ 20%</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault25() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <ColorContainer2 />
    </div>
  );
}

function ColorSwatchContainer3() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#e6e6e6] left-0 size-[20px] top-0" data-name="Transparency Background" />
        <div className="absolute bg-[#ccc] left-0 size-[10px] top-0" data-name="Checker Square 1" />
        <div className="absolute bg-[#ccc] left-[10px] size-[10px] top-[10px]" data-name="Checker Square 2" />
        <div className="absolute bg-[rgba(249,250,250,0.2)] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer3 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#F9FAFA @ 20%</p>
    </div>
  );
}

function ValueContainerLightThemeWip25() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <ColorContainer3 />
    </div>
  );
}

function DescriptionContainer25() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseBorderTransparentStaticLight() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/border/transparent-static-light">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer25 />
        <NameContainer25 />
        <ValueContainerDarkThemeDefault25 />
        <ValueContainerLightThemeWip25 />
        <DescriptionContainer25 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame26() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon26() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame26 />
    </div>
  );
}

function TypeContainer26() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon26 />
    </div>
  );
}

function NameContainer26() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/effects/default</p>
    </div>
  );
}

function AliasTextContainer48() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-950</p>
    </div>
  );
}

function AliasBadge48() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#080e12] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer48 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#080E12</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault26() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge48 />
    </div>
  );
}

function AliasTextContainer49() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-50</p>
    </div>
  );
}

function AliasBadge49() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#f9fafa] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer49 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#F9FAFA</p>
    </div>
  );
}

function ValueContainerLightThemeWip26() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge49 />
    </div>
  );
}

function DescriptionContainer26() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseEffectsDefault() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/effects/default">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer26 />
        <NameContainer26 />
        <ValueContainerDarkThemeDefault26 />
        <ValueContainerLightThemeWip26 />
        <DescriptionContainer26 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame27() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon27() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame27 />
    </div>
  );
}

function TypeContainer27() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon27 />
    </div>
  );
}

function NameContainer27() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/effects/emphasis</p>
    </div>
  );
}

function AliasTextContainer50() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-300</p>
    </div>
  );
}

function AliasBadge50() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#dddedf] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer50 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#DDDEDF</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault27() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge50 />
    </div>
  );
}

function AliasTextContainer51() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-700</p>
    </div>
  );
}

function AliasBadge51() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#3d4549] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer51 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#3D4549</p>
    </div>
  );
}

function ValueContainerLightThemeWip27() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge51 />
    </div>
  );
}

function DescriptionContainer27() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseEffectsEmphasis() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/effects/emphasis">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer27 />
        <NameContainer27 />
        <ValueContainerDarkThemeDefault27 />
        <ValueContainerLightThemeWip27 />
        <DescriptionContainer27 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame28() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon28() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame28 />
    </div>
  );
}

function TypeContainer28() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon28 />
    </div>
  );
}

function NameContainer28() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/effects/gold-dark</p>
    </div>
  );
}

function AliasTextContainer52() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">gold/gold-700</p>
    </div>
  );
}

function AliasBadge52() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#cfa120] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer52 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#CFA120</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault28() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge52 />
    </div>
  );
}

function AliasTextContainer53() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">gold/gold-700</p>
    </div>
  );
}

function AliasBadge53() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#cfa120] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer53 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#CFA120</p>
    </div>
  );
}

function ValueContainerLightThemeWip28() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge53 />
    </div>
  );
}

function DescriptionContainer28() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseEffectsGoldDark() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/effects/gold-dark">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer28 />
        <NameContainer28 />
        <ValueContainerDarkThemeDefault28 />
        <ValueContainerLightThemeWip28 />
        <DescriptionContainer28 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame29() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon29() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame29 />
    </div>
  );
}

function TypeContainer29() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon29 />
    </div>
  );
}

function NameContainer29() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/effects/gold-light</p>
    </div>
  );
}

function AliasTextContainer54() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">gold/gold-200</p>
    </div>
  );
}

function AliasBadge54() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#fbed7d] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer54 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FBED7D</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault29() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge54 />
    </div>
  );
}

function AliasTextContainer55() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">gold/gold-200</p>
    </div>
  );
}

function AliasBadge55() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#fbed7d] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer55 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FBED7D</p>
    </div>
  );
}

function ValueContainerLightThemeWip29() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge55 />
    </div>
  );
}

function DescriptionContainer29() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseEffectsGoldLight() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/effects/gold-light">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer29 />
        <NameContainer29 />
        <ValueContainerDarkThemeDefault29 />
        <ValueContainerLightThemeWip29 />
        <DescriptionContainer29 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame30() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon30() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame30 />
    </div>
  );
}

function TypeContainer30() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon30 />
    </div>
  );
}

function NameContainer30() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/effects/highlight</p>
    </div>
  );
}

function AliasTextContainer56() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-550</p>
    </div>
  );
}

function AliasBadge56() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#b3b9bb] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer56 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#B3B9BB</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault30() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge56 />
    </div>
  );
}

function AliasTextContainer57() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-600</p>
    </div>
  );
}

function AliasBadge57() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#6d7377] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer57 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#6D7377</p>
    </div>
  );
}

function ValueContainerLightThemeWip30() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge57 />
    </div>
  );
}

function DescriptionContainer30() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseEffectsHighlight() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/effects/highlight">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer30 />
        <NameContainer30 />
        <ValueContainerDarkThemeDefault30 />
        <ValueContainerLightThemeWip30 />
        <DescriptionContainer30 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame31() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon31() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame31 />
    </div>
  );
}

function TypeContainer31() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon31 />
    </div>
  );
}

function NameContainer31() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/effects/inverse</p>
    </div>
  );
}

function AliasTextContainer58() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-50</p>
    </div>
  );
}

function AliasBadge58() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#f9fafa] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer58 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#F9FAFA</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault31() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge58 />
    </div>
  );
}

function AliasTextContainer59() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-950</p>
    </div>
  );
}

function AliasBadge59() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#080e12] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer59 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#080E12</p>
    </div>
  );
}

function ValueContainerLightThemeWip31() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge59 />
    </div>
  );
}

function DescriptionContainer31() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseEffectsInverse() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/effects/inverse">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer31 />
        <NameContainer31 />
        <ValueContainerDarkThemeDefault31 />
        <ValueContainerLightThemeWip31 />
        <DescriptionContainer31 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame32() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon32() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame32 />
    </div>
  );
}

function TypeContainer32() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon32 />
    </div>
  );
}

function NameContainer32() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/effects/muted</p>
    </div>
  );
}

function AliasTextContainer60() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-750</p>
    </div>
  );
}

function AliasBadge60() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#242d33] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer60 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#242D33</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault32() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge60 />
    </div>
  );
}

function AliasTextContainer61() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-300</p>
    </div>
  );
}

function AliasBadge61() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#dddedf] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer61 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#DDDEDF</p>
    </div>
  );
}

function ValueContainerLightThemeWip32() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge61 />
    </div>
  );
}

function DescriptionContainer32() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseEffectsMuted() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/effects/muted">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer32 />
        <NameContainer32 />
        <ValueContainerDarkThemeDefault32 />
        <ValueContainerLightThemeWip32 />
        <DescriptionContainer32 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame33() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon33() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame33 />
    </div>
  );
}

function TypeContainer33() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon33 />
    </div>
  );
}

function NameContainer33() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/effects/neutral</p>
    </div>
  );
}

function AliasTextContainer62() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-700</p>
    </div>
  );
}

function AliasBadge62() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#3d4549] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer62 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#3D4549</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault33() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge62 />
    </div>
  );
}

function AliasTextContainer63() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-400</p>
    </div>
  );
}

function AliasBadge63() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ced0d2] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer63 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#CED0D2</p>
    </div>
  );
}

function ValueContainerLightThemeWip33() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge63 />
    </div>
  );
}

function DescriptionContainer33() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseEffectsNeutral() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/effects/neutral">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer33 />
        <NameContainer33 />
        <ValueContainerDarkThemeDefault33 />
        <ValueContainerLightThemeWip33 />
        <DescriptionContainer33 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame34() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon34() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame34 />
    </div>
  );
}

function TypeContainer34() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon34 />
    </div>
  );
}

function NameContainer34() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/effects/static-dark</p>
    </div>
  );
}

function AliasTextContainer64() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-950</p>
    </div>
  );
}

function AliasBadge64() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#080e12] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer64 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#080E12</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault34() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge64 />
    </div>
  );
}

function AliasTextContainer65() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-950</p>
    </div>
  );
}

function AliasBadge65() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#080e12] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer65 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#080E12</p>
    </div>
  );
}

function ValueContainerLightThemeWip34() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge65 />
    </div>
  );
}

function DescriptionContainer34() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseEffectsStaticDark() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/effects/static-dark">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer34 />
        <NameContainer34 />
        <ValueContainerDarkThemeDefault34 />
        <ValueContainerLightThemeWip34 />
        <DescriptionContainer34 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame35() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon35() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame35 />
    </div>
  );
}

function TypeContainer35() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon35 />
    </div>
  );
}

function NameContainer35() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/effects/static-light</p>
    </div>
  );
}

function AliasTextContainer66() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-50</p>
    </div>
  );
}

function AliasBadge66() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#f9fafa] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer66 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#F9FAFA</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault35() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge66 />
    </div>
  );
}

function AliasTextContainer67() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-50</p>
    </div>
  );
}

function AliasBadge67() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#f9fafa] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer67 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#F9FAFA</p>
    </div>
  );
}

function ValueContainerLightThemeWip35() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge67 />
    </div>
  );
}

function DescriptionContainer35() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseEffectsStaticLight() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/effects/static-light">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer35 />
        <NameContainer35 />
        <ValueContainerDarkThemeDefault35 />
        <ValueContainerLightThemeWip35 />
        <DescriptionContainer35 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame36() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon36() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame36 />
    </div>
  );
}

function TypeContainer36() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon36 />
    </div>
  );
}

function NameContainer36() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/surface/backdrop</p>
    </div>
  );
}

function ColorSwatchContainer4() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#e6e6e6] left-0 size-[20px] top-0" data-name="Transparency Background" />
        <div className="absolute bg-[#ccc] left-0 size-[10px] top-0" data-name="Checker Square 1" />
        <div className="absolute bg-[#ccc] left-[10px] size-[10px] top-[10px]" data-name="Checker Square 2" />
        <div className="absolute bg-[rgba(8,14,18,0.64)] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer4() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer4 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#080E12 @ 64%</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault36() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <ColorContainer4 />
    </div>
  );
}

function ColorSwatchContainer5() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#e6e6e6] left-0 size-[20px] top-0" data-name="Transparency Background" />
        <div className="absolute bg-[#ccc] left-0 size-[10px] top-0" data-name="Checker Square 1" />
        <div className="absolute bg-[#ccc] left-[10px] size-[10px] top-[10px]" data-name="Checker Square 2" />
        <div className="absolute bg-[rgba(12,22,28,0.32)] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer5() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer5 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#0C161C @ 32%</p>
    </div>
  );
}

function ValueContainerLightThemeWip36() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <ColorContainer5 />
    </div>
  );
}

function DescriptionContainer36() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseSurfaceBackdrop() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/surface/backdrop">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer36 />
        <NameContainer36 />
        <ValueContainerDarkThemeDefault36 />
        <ValueContainerLightThemeWip36 />
        <DescriptionContainer36 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame37() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon37() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame37 />
    </div>
  );
}

function TypeContainer37() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon37 />
    </div>
  );
}

function NameContainer37() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/surface/default</p>
    </div>
  );
}

function ColorSwatchContainer6() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-white left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer6() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer6 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#FFFFFF</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault37() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <ColorContainer6 />
    </div>
  );
}

function ColorSwatchContainer7() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-white left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer7() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer7 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#FFFFFF</p>
    </div>
  );
}

function ValueContainerLightThemeWip37() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <ColorContainer7 />
    </div>
  );
}

function DescriptionContainer37() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseSurfaceDefault() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/surface/default">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer37 />
        <NameContainer37 />
        <ValueContainerDarkThemeDefault37 />
        <ValueContainerLightThemeWip37 />
        <DescriptionContainer37 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame38() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon38() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame38 />
    </div>
  );
}

function TypeContainer38() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon38 />
    </div>
  );
}

function NameContainer38() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/surface/elevated</p>
    </div>
  );
}

function AliasTextContainer68() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral -800</p>
    </div>
  );
}

function AliasBadge68() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#1b2326] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer68 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#1B2326</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault38() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge68 />
    </div>
  );
}

function AliasTextContainer69() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-150</p>
    </div>
  );
}

function AliasBadge69() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#f0f2f2] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer69 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#F0F2F2</p>
    </div>
  );
}

function ValueContainerLightThemeWip38() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge69 />
    </div>
  );
}

function DescriptionContainer38() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseSurfaceElevated() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/surface/elevated">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer38 />
        <NameContainer38 />
        <ValueContainerDarkThemeDefault38 />
        <ValueContainerLightThemeWip38 />
        <DescriptionContainer38 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame39() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon39() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame39 />
    </div>
  );
}

function TypeContainer39() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon39 />
    </div>
  );
}

function NameContainer39() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/surface/emphasis</p>
    </div>
  );
}

function AliasTextContainer70() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-300</p>
    </div>
  );
}

function AliasBadge70() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#dddedf] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer70 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#DDDEDF</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault39() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge70 />
    </div>
  );
}

function AliasTextContainer71() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-700</p>
    </div>
  );
}

function AliasBadge71() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#3d4549] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer71 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#3D4549</p>
    </div>
  );
}

function ValueContainerLightThemeWip39() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge71 />
    </div>
  );
}

function DescriptionContainer39() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseSurfaceEmphasis() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/surface/emphasis">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer39 />
        <NameContainer39 />
        <ValueContainerDarkThemeDefault39 />
        <ValueContainerLightThemeWip39 />
        <DescriptionContainer39 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame40() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon40() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame40 />
    </div>
  );
}

function TypeContainer40() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon40 />
    </div>
  );
}

function NameContainer40() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/surface/highlight</p>
    </div>
  );
}

function AliasTextContainer72() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-400</p>
    </div>
  );
}

function AliasBadge72() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ced0d2] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer72 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#CED0D2</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault40() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge72 />
    </div>
  );
}

function AliasTextContainer73() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-600</p>
    </div>
  );
}

function AliasBadge73() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#6d7377] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer73 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#6D7377</p>
    </div>
  );
}

function ValueContainerLightThemeWip40() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge73 />
    </div>
  );
}

function DescriptionContainer40() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseSurfaceHighlight() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/surface/highlight">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer40 />
        <NameContainer40 />
        <ValueContainerDarkThemeDefault40 />
        <ValueContainerLightThemeWip40 />
        <DescriptionContainer40 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame41() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon41() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame41 />
    </div>
  );
}

function TypeContainer41() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon41 />
    </div>
  );
}

function NameContainer41() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/surface/inverse</p>
    </div>
  );
}

function AliasTextContainer74() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-50</p>
    </div>
  );
}

function AliasBadge74() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#f9fafa] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer74 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#F9FAFA</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault41() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge74 />
    </div>
  );
}

function AliasTextContainer75() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-950</p>
    </div>
  );
}

function AliasBadge75() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#080e12] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer75 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#080E12</p>
    </div>
  );
}

function ValueContainerLightThemeWip41() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge75 />
    </div>
  );
}

function DescriptionContainer41() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseSurfaceInverse() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/surface/inverse">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer41 />
        <NameContainer41 />
        <ValueContainerDarkThemeDefault41 />
        <ValueContainerLightThemeWip41 />
        <DescriptionContainer41 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame42() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon42() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame42 />
    </div>
  );
}

function TypeContainer42() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon42 />
    </div>
  );
}

function NameContainer42() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/surface/muted</p>
    </div>
  );
}

function AliasTextContainer76() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-750</p>
    </div>
  );
}

function AliasBadge76() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#242d33] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer76 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#242D33</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault42() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge76 />
    </div>
  );
}

function AliasTextContainer77() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-300</p>
    </div>
  );
}

function AliasBadge77() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#dddedf] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer77 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#DDDEDF</p>
    </div>
  );
}

function ValueContainerLightThemeWip42() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge77 />
    </div>
  );
}

function DescriptionContainer42() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseSurfaceMuted() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/surface/muted">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer42 />
        <NameContainer42 />
        <ValueContainerDarkThemeDefault42 />
        <ValueContainerLightThemeWip42 />
        <DescriptionContainer42 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame43() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon43() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame43 />
    </div>
  );
}

function TypeContainer43() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon43 />
    </div>
  );
}

function NameContainer43() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/surface/neutral</p>
    </div>
  );
}

function AliasTextContainer78() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-700</p>
    </div>
  );
}

function AliasBadge78() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#3d4549] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer78 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#3D4549</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault43() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge78 />
    </div>
  );
}

function AliasTextContainer79() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-400</p>
    </div>
  );
}

function AliasBadge79() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ced0d2] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer79 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#CED0D2</p>
    </div>
  );
}

function ValueContainerLightThemeWip43() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge79 />
    </div>
  );
}

function DescriptionContainer43() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseSurfaceNeutral() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/surface/neutral">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer43 />
        <NameContainer43 />
        <ValueContainerDarkThemeDefault43 />
        <ValueContainerLightThemeWip43 />
        <DescriptionContainer43 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame44() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon44() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame44 />
    </div>
  );
}

function TypeContainer44() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon44 />
    </div>
  );
}

function NameContainer44() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/surface/secondary</p>
    </div>
  );
}

function AliasTextContainer80() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-850</p>
    </div>
  );
}

function AliasBadge80() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#0c161c] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer80 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#0C161C</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault44() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge80 />
    </div>
  );
}

function AliasTextContainer81() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-150</p>
    </div>
  );
}

function AliasBadge81() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#f0f2f2] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer81 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#F0F2F2</p>
    </div>
  );
}

function ValueContainerLightThemeWip44() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge81 />
    </div>
  );
}

function DescriptionContainer44() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseSurfaceSecondary() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/surface/secondary">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer44 />
        <NameContainer44 />
        <ValueContainerDarkThemeDefault44 />
        <ValueContainerLightThemeWip44 />
        <DescriptionContainer44 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame45() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon45() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame45 />
    </div>
  );
}

function TypeContainer45() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon45 />
    </div>
  );
}

function NameContainer45() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/surface/static-dark</p>
    </div>
  );
}

function AliasTextContainer82() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-950</p>
    </div>
  );
}

function AliasBadge82() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#080e12] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer82 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#080E12</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault45() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge82 />
    </div>
  );
}

function AliasTextContainer83() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-950</p>
    </div>
  );
}

function AliasBadge83() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#080e12] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer83 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#080E12</p>
    </div>
  );
}

function ValueContainerLightThemeWip45() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge83 />
    </div>
  );
}

function DescriptionContainer45() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseSurfaceStaticDark() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/surface/static-dark">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer45 />
        <NameContainer45 />
        <ValueContainerDarkThemeDefault45 />
        <ValueContainerLightThemeWip45 />
        <DescriptionContainer45 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame46() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon46() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame46 />
    </div>
  );
}

function TypeContainer46() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon46 />
    </div>
  );
}

function NameContainer46() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/surface/static-light</p>
    </div>
  );
}

function AliasTextContainer84() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-50</p>
    </div>
  );
}

function AliasBadge84() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#f9fafa] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer84 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#F9FAFA</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault46() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge84 />
    </div>
  );
}

function AliasTextContainer85() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-50</p>
    </div>
  );
}

function AliasBadge85() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#f9fafa] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer85 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#F9FAFA</p>
    </div>
  );
}

function ValueContainerLightThemeWip46() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge85 />
    </div>
  );
}

function DescriptionContainer46() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseSurfaceStaticLight() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/surface/static-light">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer46 />
        <NameContainer46 />
        <ValueContainerDarkThemeDefault46 />
        <ValueContainerLightThemeWip46 />
        <DescriptionContainer46 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame47() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon47() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame47 />
    </div>
  );
}

function TypeContainer47() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon47 />
    </div>
  );
}

function NameContainer47() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/surface/tertiary</p>
    </div>
  );
}

function AliasTextContainer86() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-600</p>
    </div>
  );
}

function AliasBadge86() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#6d7377] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer86 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#6D7377</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault47() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge86 />
    </div>
  );
}

function AliasTextContainer87() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-500</p>
    </div>
  );
}

function AliasBadge87() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#9ea2a4] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer87 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#9EA2A4</p>
    </div>
  );
}

function ValueContainerLightThemeWip47() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge87 />
    </div>
  );
}

function DescriptionContainer47() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseSurfaceTertiary() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/surface/tertiary">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer47 />
        <NameContainer47 />
        <ValueContainerDarkThemeDefault47 />
        <ValueContainerLightThemeWip47 />
        <DescriptionContainer47 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame48() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon48() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame48 />
    </div>
  );
}

function TypeContainer48() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon48 />
    </div>
  );
}

function NameContainer48() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/surface/transparent</p>
    </div>
  );
}

function AliasTextContainer88() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/black-opacity-0</p>
    </div>
  );
}

function AliasBadge88() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[rgba(0,0,0,0)] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer88 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#000000</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault48() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge88 />
    </div>
  );
}

function AliasTextContainer89() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/black-opacity-0</p>
    </div>
  );
}

function AliasBadge89() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[rgba(0,0,0,0)] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer89 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#000000</p>
    </div>
  );
}

function ValueContainerLightThemeWip48() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge89 />
    </div>
  );
}

function DescriptionContainer48() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseSurfaceTransparent() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/surface/transparent">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer48 />
        <NameContainer48 />
        <ValueContainerDarkThemeDefault48 />
        <ValueContainerLightThemeWip48 />
        <DescriptionContainer48 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame49() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon49() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame49 />
    </div>
  );
}

function TypeContainer49() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon49 />
    </div>
  );
}

function NameContainer49() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/text/default</p>
    </div>
  );
}

function AliasTextContainer90() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-50</p>
    </div>
  );
}

function AliasBadge90() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#f9fafa] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer90 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#F9FAFA</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault49() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge90 />
    </div>
  );
}

function AliasTextContainer91() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-850</p>
    </div>
  );
}

function AliasBadge91() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#0c161c] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer91 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#0C161C</p>
    </div>
  );
}

function ValueContainerLightThemeWip49() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge91 />
    </div>
  );
}

function DescriptionContainer49() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">Used for default text contrasts</p>
    </div>
  );
}

function RowBaseTextDefault() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/text/default">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer49 />
        <NameContainer49 />
        <ValueContainerDarkThemeDefault49 />
        <ValueContainerLightThemeWip49 />
        <DescriptionContainer49 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame50() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon50() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame50 />
    </div>
  );
}

function TypeContainer50() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon50 />
    </div>
  );
}

function NameContainer50() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/text/disabled</p>
    </div>
  );
}

function AliasTextContainer92() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-600</p>
    </div>
  );
}

function AliasBadge92() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#6d7377] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer92 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#6D7377</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault50() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge92 />
    </div>
  );
}

function AliasTextContainer93() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-500</p>
    </div>
  );
}

function AliasBadge93() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#9ea2a4] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer93 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#9EA2A4</p>
    </div>
  );
}

function ValueContainerLightThemeWip50() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge93 />
    </div>
  );
}

function DescriptionContainer50() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">Used for default text contrasts</p>
    </div>
  );
}

function RowBaseTextDisabled() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/text/disabled">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer50 />
        <NameContainer50 />
        <ValueContainerDarkThemeDefault50 />
        <ValueContainerLightThemeWip50 />
        <DescriptionContainer50 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame51() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon51() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame51 />
    </div>
  );
}

function TypeContainer51() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon51 />
    </div>
  );
}

function NameContainer51() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/text/emphasis</p>
    </div>
  );
}

function AliasTextContainer94() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-950</p>
    </div>
  );
}

function AliasBadge94() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#080e12] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer94 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#080E12</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault51() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge94 />
    </div>
  );
}

function AliasTextContainer95() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-50</p>
    </div>
  );
}

function AliasBadge95() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#f9fafa] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer95 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#F9FAFA</p>
    </div>
  );
}

function ValueContainerLightThemeWip51() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge95 />
    </div>
  );
}

function DescriptionContainer51() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">Used for default text contrasts</p>
    </div>
  );
}

function RowBaseTextEmphasis() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/text/emphasis">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer51 />
        <NameContainer51 />
        <ValueContainerDarkThemeDefault51 />
        <ValueContainerLightThemeWip51 />
        <DescriptionContainer51 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame52() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon52() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame52 />
    </div>
  );
}

function TypeContainer52() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon52 />
    </div>
  );
}

function NameContainer52() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/text/muted</p>
    </div>
  );
}

function AliasTextContainer96() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-550</p>
    </div>
  );
}

function AliasBadge96() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#b3b9bb] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer96 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#B3B9BB</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault52() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge96 />
    </div>
  );
}

function AliasTextContainer97() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-700</p>
    </div>
  );
}

function AliasBadge97() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#3d4549] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer97 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#3D4549</p>
    </div>
  );
}

function ValueContainerLightThemeWip52() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge97 />
    </div>
  );
}

function DescriptionContainer52() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">Used for default text contrasts</p>
    </div>
  );
}

function RowBaseTextMuted() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/text/muted">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer52 />
        <NameContainer52 />
        <ValueContainerDarkThemeDefault52 />
        <ValueContainerLightThemeWip52 />
        <DescriptionContainer52 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame53() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon53() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame53 />
    </div>
  );
}

function TypeContainer53() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon53 />
    </div>
  );
}

function NameContainer53() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/text/neutral</p>
    </div>
  );
}

function AliasTextContainer98() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-700</p>
    </div>
  );
}

function AliasBadge98() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#3d4549] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer98 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#3D4549</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault53() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge98 />
    </div>
  );
}

function AliasTextContainer99() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-550</p>
    </div>
  );
}

function AliasBadge99() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#b3b9bb] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer99 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#B3B9BB</p>
    </div>
  );
}

function ValueContainerLightThemeWip53() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge99 />
    </div>
  );
}

function DescriptionContainer53() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowBaseTextNeutral() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/text/neutral">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer53 />
        <NameContainer53 />
        <ValueContainerDarkThemeDefault53 />
        <ValueContainerLightThemeWip53 />
        <DescriptionContainer53 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame54() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon54() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame54 />
    </div>
  );
}

function TypeContainer54() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon54 />
    </div>
  );
}

function NameContainer54() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/text/static-dark</p>
    </div>
  );
}

function AliasTextContainer100() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-950</p>
    </div>
  );
}

function AliasBadge100() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#080e12] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer100 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#080E12</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault54() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge100 />
    </div>
  );
}

function AliasTextContainer101() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-950</p>
    </div>
  );
}

function AliasBadge101() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#080e12] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer101 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#080E12</p>
    </div>
  );
}

function ValueContainerLightThemeWip54() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge101 />
    </div>
  );
}

function DescriptionContainer54() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">Used for default text contrasts</p>
    </div>
  );
}

function RowBaseTextStaticDark() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/text/static-dark">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer54 />
        <NameContainer54 />
        <ValueContainerDarkThemeDefault54 />
        <ValueContainerLightThemeWip54 />
        <DescriptionContainer54 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame55() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon55() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame55 />
    </div>
  );
}

function TypeContainer55() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon55 />
    </div>
  );
}

function NameContainer55() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">base/text/static-light</p>
    </div>
  );
}

function AliasTextContainer102() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-50</p>
    </div>
  );
}

function AliasBadge102() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#f9fafa] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer102 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#F9FAFA</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault55() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge102 />
    </div>
  );
}

function AliasTextContainer103() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">mono/neutral-50</p>
    </div>
  );
}

function AliasBadge103() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#f9fafa] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer103 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#F9FAFA</p>
    </div>
  );
}

function ValueContainerLightThemeWip55() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge103 />
    </div>
  );
}

function DescriptionContainer55() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">Used for default text contrasts</p>
    </div>
  );
}

function RowBaseTextStaticLight() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-base/text/static-light">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer55 />
        <NameContainer55 />
        <ValueContainerDarkThemeDefault55 />
        <ValueContainerLightThemeWip55 />
        <DescriptionContainer55 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame56() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon56() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame56 />
    </div>
  );
}

function TypeContainer56() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon56 />
    </div>
  );
}

function NameContainer56() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/border/brand</p>
    </div>
  );
}

function AliasTextContainer104() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">brand/brand-500</p>
    </div>
  );
}

function AliasBadge104() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#fffa00] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer104 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FFFA00</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault56() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge104 />
    </div>
  );
}

function AliasTextContainer105() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">brand/brand-500</p>
    </div>
  );
}

function AliasBadge105() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#fffa00] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer105 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FFFA00</p>
    </div>
  );
}

function ValueContainerLightThemeWip56() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge105 />
    </div>
  );
}

function DescriptionContainer56() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateBorderBrand() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/border/brand">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer56 />
        <NameContainer56 />
        <ValueContainerDarkThemeDefault56 />
        <ValueContainerLightThemeWip56 />
        <DescriptionContainer56 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame57() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon57() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame57 />
    </div>
  );
}

function TypeContainer57() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon57 />
    </div>
  );
}

function NameContainer57() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/border/critical</p>
    </div>
  );
}

function AliasTextContainer106() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">red/red-300</p>
    </div>
  );
}

function AliasBadge106() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ff8d8d] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer106 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FF8D8D</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault57() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge106 />
    </div>
  );
}

function AliasTextContainer107() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">red/red-500</p>
    </div>
  );
}

function AliasBadge107() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#d12424] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer107 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#D12424</p>
    </div>
  );
}

function ValueContainerLightThemeWip57() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge107 />
    </div>
  );
}

function DescriptionContainer57() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateBorderCritical() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/border/critical">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer57 />
        <NameContainer57 />
        <ValueContainerDarkThemeDefault57 />
        <ValueContainerLightThemeWip57 />
        <DescriptionContainer57 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame58() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon58() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame58 />
    </div>
  );
}

function TypeContainer58() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon58 />
    </div>
  );
}

function NameContainer58() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/border/info</p>
    </div>
  );
}

function AliasTextContainer108() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">blue/blue-500</p>
    </div>
  );
}

function AliasBadge108() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#1183ff] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer108 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#1183FF</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault58() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge108 />
    </div>
  );
}

function AliasTextContainer109() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">blue/blue-500</p>
    </div>
  );
}

function AliasBadge109() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#1183ff] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer109 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#1183FF</p>
    </div>
  );
}

function ValueContainerLightThemeWip58() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge109 />
    </div>
  );
}

function DescriptionContainer58() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateBorderInfo() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/border/info">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer58 />
        <NameContainer58 />
        <ValueContainerDarkThemeDefault58 />
        <ValueContainerLightThemeWip58 />
        <DescriptionContainer58 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame59() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon59() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame59 />
    </div>
  );
}

function TypeContainer59() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon59 />
    </div>
  );
}

function NameContainer59() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/border/live</p>
    </div>
  );
}

function AliasTextContainer110() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">red/red-500</p>
    </div>
  );
}

function AliasBadge110() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#d12424] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer110 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#D12424</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault59() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge110 />
    </div>
  );
}

function AliasTextContainer111() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">red/red-500</p>
    </div>
  );
}

function AliasBadge111() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#d12424] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer111 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#D12424</p>
    </div>
  );
}

function ValueContainerLightThemeWip59() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge111 />
    </div>
  );
}

function DescriptionContainer59() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateBorderLive() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/border/live">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer59 />
        <NameContainer59 />
        <ValueContainerDarkThemeDefault59 />
        <ValueContainerLightThemeWip59 />
        <DescriptionContainer59 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame60() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon60() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame60 />
    </div>
  );
}

function TypeContainer60() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon60 />
    </div>
  );
}

function NameContainer60() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/border/success</p>
    </div>
  );
}

function AliasTextContainer112() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">green/green-400</p>
    </div>
  );
}

function AliasBadge112() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#79e99c] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer112 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#79E99C</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault60() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge112 />
    </div>
  );
}

function AliasTextContainer113() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">green/green-600</p>
    </div>
  );
}

function AliasBadge113() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#147e4a] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer113 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#147E4A</p>
    </div>
  );
}

function ValueContainerLightThemeWip60() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge113 />
    </div>
  );
}

function DescriptionContainer60() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateBorderSuccess() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/border/success">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer60 />
        <NameContainer60 />
        <ValueContainerDarkThemeDefault60 />
        <ValueContainerLightThemeWip60 />
        <DescriptionContainer60 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame61() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon61() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame61 />
    </div>
  );
}

function TypeContainer61() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon61 />
    </div>
  );
}

function NameContainer61() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/border/warning</p>
    </div>
  );
}

function AliasTextContainer114() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">orange/orange-600</p>
    </div>
  );
}

function AliasBadge114() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ff9600] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer114 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FF9600</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault61() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge114 />
    </div>
  );
}

function AliasTextContainer115() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">orange/orange-600</p>
    </div>
  );
}

function AliasBadge115() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ff9600] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer115 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FF9600</p>
    </div>
  );
}

function ValueContainerLightThemeWip61() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge115 />
    </div>
  );
}

function DescriptionContainer61() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateBorderWarning() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/border/warning">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer61 />
        <NameContainer61 />
        <ValueContainerDarkThemeDefault61 />
        <ValueContainerLightThemeWip61 />
        <DescriptionContainer61 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame62() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon62() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame62 />
    </div>
  );
}

function TypeContainer62() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon62 />
    </div>
  );
}

function NameContainer62() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/surface/brand/default</p>
    </div>
  );
}

function AliasTextContainer116() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">brand/brand-500</p>
    </div>
  );
}

function AliasBadge116() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#fffa00] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer116 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FFFA00</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault62() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge116 />
    </div>
  );
}

function AliasTextContainer117() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">brand/brand-500</p>
    </div>
  );
}

function AliasBadge117() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#fffa00] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer117 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FFFA00</p>
    </div>
  );
}

function ValueContainerLightThemeWip62() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge117 />
    </div>
  );
}

function DescriptionContainer62() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateSurfaceBrandDefault() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/surface/brand/default">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer62 />
        <NameContainer62 />
        <ValueContainerDarkThemeDefault62 />
        <ValueContainerLightThemeWip62 />
        <DescriptionContainer62 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame63() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon63() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame63 />
    </div>
  );
}

function TypeContainer63() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon63 />
    </div>
  );
}

function NameContainer63() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/surface/critical/default</p>
    </div>
  );
}

function AliasTextContainer118() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">red/red-500</p>
    </div>
  );
}

function AliasBadge118() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#d12424] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer118 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#D12424</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault63() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge118 />
    </div>
  );
}

function AliasTextContainer119() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">red/red-500</p>
    </div>
  );
}

function AliasBadge119() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#d12424] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer119 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#D12424</p>
    </div>
  );
}

function ValueContainerLightThemeWip63() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge119 />
    </div>
  );
}

function DescriptionContainer63() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateSurfaceCriticalDefault() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/surface/critical/default">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer63 />
        <NameContainer63 />
        <ValueContainerDarkThemeDefault63 />
        <ValueContainerLightThemeWip63 />
        <DescriptionContainer63 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame64() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon64() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame64 />
    </div>
  );
}

function TypeContainer64() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon64 />
    </div>
  );
}

function NameContainer64() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/surface/critical/secondary</p>
    </div>
  );
}

function AliasTextContainer120() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">red/red-900</p>
    </div>
  );
}

function AliasBadge120() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#460909] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer120 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#460909</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault64() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge120 />
    </div>
  );
}

function AliasTextContainer121() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">red/red-100</p>
    </div>
  );
}

function AliasBadge121() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#f5e5e5] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer121 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#F5E5E5</p>
    </div>
  );
}

function ValueContainerLightThemeWip64() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge121 />
    </div>
  );
}

function DescriptionContainer64() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateSurfaceCriticalSecondary() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/surface/critical/secondary">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer64 />
        <NameContainer64 />
        <ValueContainerDarkThemeDefault64 />
        <ValueContainerLightThemeWip64 />
        <DescriptionContainer64 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame65() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon65() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame65 />
    </div>
  );
}

function TypeContainer65() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon65 />
    </div>
  );
}

function NameContainer65() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/surface/info/default</p>
    </div>
  );
}

function AliasTextContainer122() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">blue/blue-500</p>
    </div>
  );
}

function AliasBadge122() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#1183ff] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer122 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#1183FF</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault65() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge122 />
    </div>
  );
}

function AliasTextContainer123() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">blue/blue-500</p>
    </div>
  );
}

function AliasBadge123() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#1183ff] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer123 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#1183FF</p>
    </div>
  );
}

function ValueContainerLightThemeWip65() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge123 />
    </div>
  );
}

function DescriptionContainer65() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateSurfaceInfoDefault() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/surface/info/default">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer65 />
        <NameContainer65 />
        <ValueContainerDarkThemeDefault65 />
        <ValueContainerLightThemeWip65 />
        <DescriptionContainer65 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame66() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon66() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame66 />
    </div>
  );
}

function TypeContainer66() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon66 />
    </div>
  );
}

function NameContainer66() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/surface/info/secondary</p>
    </div>
  );
}

function AliasTextContainer124() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">blue/blue-900</p>
    </div>
  );
}

function AliasBadge124() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#08294d] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer124 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#08294D</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault66() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge124 />
    </div>
  );
}

function AliasTextContainer125() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">blue/blue-100</p>
    </div>
  );
}

function AliasBadge125() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#e3f3fd] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer125 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#E3F3FD</p>
    </div>
  );
}

function ValueContainerLightThemeWip66() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge125 />
    </div>
  );
}

function DescriptionContainer66() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateSurfaceInfoSecondary() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/surface/info/secondary">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer66 />
        <NameContainer66 />
        <ValueContainerDarkThemeDefault66 />
        <ValueContainerLightThemeWip66 />
        <DescriptionContainer66 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame67() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon67() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame67 />
    </div>
  );
}

function TypeContainer67() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon67 />
    </div>
  );
}

function NameContainer67() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/surface/live/default</p>
    </div>
  );
}

function AliasTextContainer126() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">red/red-500</p>
    </div>
  );
}

function AliasBadge126() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#d12424] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer126 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#D12424</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault67() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge126 />
    </div>
  );
}

function AliasTextContainer127() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">red/red-500</p>
    </div>
  );
}

function AliasBadge127() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#d12424] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer127 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#D12424</p>
    </div>
  );
}

function ValueContainerLightThemeWip67() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge127 />
    </div>
  );
}

function DescriptionContainer67() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateSurfaceLiveDefault() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/surface/live/default">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer67 />
        <NameContainer67 />
        <ValueContainerDarkThemeDefault67 />
        <ValueContainerLightThemeWip67 />
        <DescriptionContainer67 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame68() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon68() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame68 />
    </div>
  );
}

function TypeContainer68() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon68 />
    </div>
  );
}

function NameContainer68() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/surface/success/content</p>
    </div>
  );
}

function AliasTextContainer128() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">green/green-600</p>
    </div>
  );
}

function AliasBadge128() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#147e4a] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer128 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#147E4A</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault68() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge128 />
    </div>
  );
}

function AliasTextContainer129() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">green/green-600</p>
    </div>
  );
}

function AliasBadge129() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#147e4a] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer129 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#147E4A</p>
    </div>
  );
}

function ValueContainerLightThemeWip68() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge129 />
    </div>
  );
}

function DescriptionContainer68() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateSurfaceSuccessContent() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/surface/success/content">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer68 />
        <NameContainer68 />
        <ValueContainerDarkThemeDefault68 />
        <ValueContainerLightThemeWip68 />
        <DescriptionContainer68 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame69() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon69() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame69 />
    </div>
  );
}

function TypeContainer69() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon69 />
    </div>
  );
}

function NameContainer69() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/surface/success/default</p>
    </div>
  );
}

function AliasTextContainer130() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">green/green-400</p>
    </div>
  );
}

function AliasBadge130() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#79e99c] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer130 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#79E99C</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault69() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge130 />
    </div>
  );
}

function AliasTextContainer131() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">green/green-600</p>
    </div>
  );
}

function AliasBadge131() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#147e4a] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer131 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#147E4A</p>
    </div>
  );
}

function ValueContainerLightThemeWip69() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge131 />
    </div>
  );
}

function DescriptionContainer69() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateSurfaceSuccessDefault() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/surface/success/default">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer69 />
        <NameContainer69 />
        <ValueContainerDarkThemeDefault69 />
        <ValueContainerLightThemeWip69 />
        <DescriptionContainer69 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame70() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon70() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame70 />
    </div>
  );
}

function TypeContainer70() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon70 />
    </div>
  );
}

function NameContainer70() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/surface/success/secondary</p>
    </div>
  );
}

function AliasTextContainer132() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">green/green-900</p>
    </div>
  );
}

function AliasBadge132() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#043820] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer132 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#043820</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault70() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge132 />
    </div>
  );
}

function AliasTextContainer133() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">green/green-100</p>
    </div>
  );
}

function AliasBadge133() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#def1e9] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer133 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#DEF1E9</p>
    </div>
  );
}

function ValueContainerLightThemeWip70() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge133 />
    </div>
  );
}

function DescriptionContainer70() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateSurfaceSuccessSecondary() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/surface/success/secondary">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer70 />
        <NameContainer70 />
        <ValueContainerDarkThemeDefault70 />
        <ValueContainerLightThemeWip70 />
        <DescriptionContainer70 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame71() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon71() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame71 />
    </div>
  );
}

function TypeContainer71() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon71 />
    </div>
  );
}

function NameContainer71() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/surface/warning/default</p>
    </div>
  );
}

function AliasTextContainer134() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">orange/orange-400</p>
    </div>
  );
}

function AliasBadge134() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ffc36e] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer134 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FFC36E</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault71() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge134 />
    </div>
  );
}

function AliasTextContainer135() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">orange/orange-600</p>
    </div>
  );
}

function AliasBadge135() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ff9600] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer135 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FF9600</p>
    </div>
  );
}

function ValueContainerLightThemeWip71() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge135 />
    </div>
  );
}

function DescriptionContainer71() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateSurfaceWarningDefault() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/surface/warning/default">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer71 />
        <NameContainer71 />
        <ValueContainerDarkThemeDefault71 />
        <ValueContainerLightThemeWip71 />
        <DescriptionContainer71 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame72() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon72() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame72 />
    </div>
  );
}

function TypeContainer72() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon72 />
    </div>
  );
}

function NameContainer72() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/surface/warning/secondary</p>
    </div>
  );
}

function AliasTextContainer136() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">orange/orange-900</p>
    </div>
  );
}

function AliasBadge136() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#4a2e06] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer136 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#4A2E06</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault72() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge136 />
    </div>
  );
}

function AliasTextContainer137() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">orange/orange-100</p>
    </div>
  );
}

function AliasBadge137() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#fcf1e1] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer137 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FCF1E1</p>
    </div>
  );
}

function ValueContainerLightThemeWip72() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge137 />
    </div>
  );
}

function DescriptionContainer72() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateSurfaceWarningSecondary() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/surface/warning/secondary">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer72 />
        <NameContainer72 />
        <ValueContainerDarkThemeDefault72 />
        <ValueContainerLightThemeWip72 />
        <DescriptionContainer72 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame73() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon73() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame73 />
    </div>
  );
}

function TypeContainer73() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon73 />
    </div>
  );
}

function NameContainer73() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/text/brand</p>
    </div>
  );
}

function AliasTextContainer138() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">brand/brand-500</p>
    </div>
  );
}

function AliasBadge138() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#fffa00] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer138 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FFFA00</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault73() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge138 />
    </div>
  );
}

function AliasTextContainer139() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">brand/brand-500</p>
    </div>
  );
}

function AliasBadge139() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#fffa00] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer139 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FFFA00</p>
    </div>
  );
}

function ValueContainerLightThemeWip73() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge139 />
    </div>
  );
}

function DescriptionContainer73() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">Used for default text contrasts</p>
    </div>
  );
}

function RowStateTextBrand() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/text/brand">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer73 />
        <NameContainer73 />
        <ValueContainerDarkThemeDefault73 />
        <ValueContainerLightThemeWip73 />
        <DescriptionContainer73 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame74() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon74() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame74 />
    </div>
  );
}

function TypeContainer74() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon74 />
    </div>
  );
}

function NameContainer74() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/text/critical</p>
    </div>
  );
}

function AliasTextContainer140() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">red/red-300</p>
    </div>
  );
}

function AliasBadge140() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ff8d8d] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer140 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FF8D8D</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault74() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge140 />
    </div>
  );
}

function AliasTextContainer141() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">red/red-500</p>
    </div>
  );
}

function AliasBadge141() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#d12424] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer141 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#D12424</p>
    </div>
  );
}

function ValueContainerLightThemeWip74() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge141 />
    </div>
  );
}

function DescriptionContainer74() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateTextCritical() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/text/critical">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer74 />
        <NameContainer74 />
        <ValueContainerDarkThemeDefault74 />
        <ValueContainerLightThemeWip74 />
        <DescriptionContainer74 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame75() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon75() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame75 />
    </div>
  );
}

function TypeContainer75() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon75 />
    </div>
  );
}

function NameContainer75() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/text/info</p>
    </div>
  );
}

function AliasTextContainer142() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">blue/blue-500</p>
    </div>
  );
}

function AliasBadge142() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#1183ff] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer142 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#1183FF</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault75() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge142 />
    </div>
  );
}

function AliasTextContainer143() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">blue/blue-500</p>
    </div>
  );
}

function AliasBadge143() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#1183ff] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer143 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#1183FF</p>
    </div>
  );
}

function ValueContainerLightThemeWip75() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge143 />
    </div>
  );
}

function DescriptionContainer75() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateTextInfo() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/text/info">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer75 />
        <NameContainer75 />
        <ValueContainerDarkThemeDefault75 />
        <ValueContainerLightThemeWip75 />
        <DescriptionContainer75 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame76() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon76() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame76 />
    </div>
  );
}

function TypeContainer76() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon76 />
    </div>
  );
}

function NameContainer76() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/text/live</p>
    </div>
  );
}

function AliasTextContainer144() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">red/red-500</p>
    </div>
  );
}

function AliasBadge144() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#d12424] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer144 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#D12424</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault76() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge144 />
    </div>
  );
}

function AliasTextContainer145() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">red/red-500</p>
    </div>
  );
}

function AliasBadge145() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#d12424] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer145 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#D12424</p>
    </div>
  );
}

function ValueContainerLightThemeWip76() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge145 />
    </div>
  );
}

function DescriptionContainer76() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateTextLive() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/text/live">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer76 />
        <NameContainer76 />
        <ValueContainerDarkThemeDefault76 />
        <ValueContainerLightThemeWip76 />
        <DescriptionContainer76 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame77() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon77() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame77 />
    </div>
  );
}

function TypeContainer77() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon77 />
    </div>
  );
}

function NameContainer77() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/text/success</p>
    </div>
  );
}

function AliasTextContainer146() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">green/green-400</p>
    </div>
  );
}

function AliasBadge146() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#79e99c] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer146 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#79E99C</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault77() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge146 />
    </div>
  );
}

function AliasTextContainer147() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">green/green-600</p>
    </div>
  );
}

function AliasBadge147() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#147e4a] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer147 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#147E4A</p>
    </div>
  );
}

function ValueContainerLightThemeWip77() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge147 />
    </div>
  );
}

function DescriptionContainer77() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateTextSuccess() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/text/success">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer77 />
        <NameContainer77 />
        <ValueContainerDarkThemeDefault77 />
        <ValueContainerLightThemeWip77 />
        <DescriptionContainer77 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame78() {
  return (
    <div className="absolute left-px size-[22px] top-px" data-name="Frame">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5e931f0} fill="var(--fill-0, black)" fillOpacity="0.9" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function TypeIcon78() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Type Icon">
      <Frame78 />
    </div>
  );
}

function TypeContainer78() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[40px]" data-name="Type Container">
      <TypeIcon78 />
    </div>
  );
}

function NameContainer78() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Name Container">
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">state/text/warning</p>
    </div>
  );
}

function AliasTextContainer148() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">orange/orange-600</p>
    </div>
  );
}

function AliasBadge148() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ff9600] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer148 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FF9600</p>
    </div>
  );
}

function ValueContainerDarkThemeDefault78() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-dark-theme [DEFAULT]">
      <AliasBadge148 />
    </div>
  );
}

function AliasTextContainer149() {
  return (
    <div className="content-stretch flex font-['IBM_Plex_Mono:Regular',sans-serif] gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 text-[#4d4d4d] text-[10px] whitespace-nowrap" data-name="Alias Text Container">
      <p className="relative shrink-0">↖︎</p>
      <p className="relative shrink-0">orange/orange-600</p>
    </div>
  );
}

function AliasBadge149() {
  return (
    <div className="bg-[#ebebeb] content-stretch flex gap-[4px] items-center justify-center overflow-clip px-[6px] py-[3px] relative rounded-[4px] shrink-0" data-name="Alias Badge">
      <div className="bg-[#ff9600] relative rounded-[2px] shrink-0 size-[12px]" data-name="Color Swatch">
        <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[2px]" />
      </div>
      <AliasTextContainer149 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">{` • `}</p>
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[9px] whitespace-nowrap">#FF9600</p>
    </div>
  );
}

function ValueContainerLightThemeWip78() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-light-theme [WIP]">
      <AliasBadge149 />
    </div>
  );
}

function DescriptionContainer78() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function RowStateTextWarning() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-state/text/warning">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer78 />
        <NameContainer78 />
        <ValueContainerDarkThemeDefault78 />
        <ValueContainerLightThemeWip78 />
        <DescriptionContainer78 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Table() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0" data-name="Table">
      <RowAccentsWipBlueBahamas />
      <RowAccentsWipBlueCornflower />
      <RowAccentsWipGreenAquaMint />
      <RowAccentsWipGreenGrass />
      <RowAccentsWipGreenLime />
      <RowAccentsWipGreenSea />
      <RowAccentsWipOrangeTangerine />
      <RowAccentsWipPinkCoral />
      <RowAccentsWipPinkMagenta />
      <RowAccentsWipPinkPeach />
      <RowAccentsWipPinkPowder />
      <RowAccentsWipPinkRose />
      <RowAccentsWipPurpleLavender />
      <RowAccentsWipPurpleOrchid />
      <RowAccentsWipPurplePlum />
      <RowAccentsWipPurpleViolet />
      <RowBaseBorderDefault />
      <RowBaseBorderHighlight />
      <RowBaseBorderInverse />
      <RowBaseBorderMuted />
      <RowBaseBorderNeutral />
      <RowBaseBorderSecondary />
      <RowBaseBorderStaticDark />
      <RowBaseBorderStaticLight />
      <RowBaseBorderTransparentStaticDark />
      <RowBaseBorderTransparentStaticLight />
      <RowBaseEffectsDefault />
      <RowBaseEffectsEmphasis />
      <RowBaseEffectsGoldDark />
      <RowBaseEffectsGoldLight />
      <RowBaseEffectsHighlight />
      <RowBaseEffectsInverse />
      <RowBaseEffectsMuted />
      <RowBaseEffectsNeutral />
      <RowBaseEffectsStaticDark />
      <RowBaseEffectsStaticLight />
      <RowBaseSurfaceBackdrop />
      <RowBaseSurfaceDefault />
      <RowBaseSurfaceElevated />
      <RowBaseSurfaceEmphasis />
      <RowBaseSurfaceHighlight />
      <RowBaseSurfaceInverse />
      <RowBaseSurfaceMuted />
      <RowBaseSurfaceNeutral />
      <RowBaseSurfaceSecondary />
      <RowBaseSurfaceStaticDark />
      <RowBaseSurfaceStaticLight />
      <RowBaseSurfaceTertiary />
      <RowBaseSurfaceTransparent />
      <RowBaseTextDefault />
      <RowBaseTextDisabled />
      <RowBaseTextEmphasis />
      <RowBaseTextMuted />
      <RowBaseTextNeutral />
      <RowBaseTextStaticDark />
      <RowBaseTextStaticLight />
      <RowStateBorderBrand />
      <RowStateBorderCritical />
      <RowStateBorderInfo />
      <RowStateBorderLive />
      <RowStateBorderSuccess />
      <RowStateBorderWarning />
      <RowStateSurfaceBrandDefault />
      <RowStateSurfaceCriticalDefault />
      <RowStateSurfaceCriticalSecondary />
      <RowStateSurfaceInfoDefault />
      <RowStateSurfaceInfoSecondary />
      <RowStateSurfaceLiveDefault />
      <RowStateSurfaceSuccessContent />
      <RowStateSurfaceSuccessDefault />
      <RowStateSurfaceSuccessSecondary />
      <RowStateSurfaceWarningDefault />
      <RowStateSurfaceWarningSecondary />
      <RowStateTextBrand />
      <RowStateTextCritical />
      <RowStateTextInfo />
      <RowStateTextLive />
      <RowStateTextSuccess />
      <RowStateTextWarning />
    </div>
  );
}

export default function ColorAlias() {
  return (
    <div className="bg-white relative rounded-[8px] size-full" data-name="color-alias">
      <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[24px] relative rounded-[inherit] size-full">
        <Title />
        <TableHeader />
        <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[14px] whitespace-nowrap">alias</p>
        <Table />
        <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#808080] text-[11px] whitespace-nowrap">Total variables: 79</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}