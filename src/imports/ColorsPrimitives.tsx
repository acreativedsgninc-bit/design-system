import svgPaths from "./svg-ulbpngssk0";

function TitleText() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-name="Title Text">
      <p className="font-['IBM_Plex_Mono:Bold',sans-serif] relative shrink-0 text-[#1a1a1a] text-[20px]">Variables Documentation - colors-primitives</p>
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

function HeaderMode() {
  return (
    <div className="content-stretch flex h-[36px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Header Mode 1">
      <p className="font-['IBM_Plex_Mono:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1a1a] text-[12px] whitespace-nowrap">Mode 1</p>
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

function HeaderVariableScope() {
  return (
    <div className="content-stretch flex h-[36px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Header Variable Scope">
      <p className="font-['IBM_Plex_Mono:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#1a1a1a] text-[12px] whitespace-nowrap">Variable Scope</p>
    </div>
  );
}

function TableHeader() {
  return (
    <div className="bg-[#f5f5f5] content-stretch flex items-start overflow-clip relative rounded-[4px] shrink-0" data-name="Table Header">
      <HeaderType />
      <HeaderTokenName />
      <HeaderMode />
      <HeaderDescription />
      <HeaderVariableScope />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">mono/black-1000</p>
    </div>
  );
}

function ColorSwatchContainer() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#080e12] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#080E12</p>
    </div>
  );
}

function ValueContainerMode() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer />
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

function VariableScopeContainer() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowMonoBlack() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-mono/black-1000">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer />
        <NameContainer />
        <ValueContainerMode />
        <DescriptionContainer />
        <VariableScopeContainer />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">mono/neutral-950</p>
    </div>
  );
}

function ColorSwatchContainer1() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#080e12] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer1 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#080E12</p>
    </div>
  );
}

function ValueContainerMode1() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer1 />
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

function VariableScopeContainer1() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowMonoNeutral12() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-mono/neutral-950">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer1 />
        <NameContainer1 />
        <ValueContainerMode1 />
        <DescriptionContainer1 />
        <VariableScopeContainer1 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">mono/neutral-850</p>
    </div>
  );
}

function ColorSwatchContainer2() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#0c161c] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer2 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#0C161C</p>
    </div>
  );
}

function ValueContainerMode2() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer2 />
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

function VariableScopeContainer2() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowMonoNeutral11() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-mono/neutral-850">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer2 />
        <NameContainer2 />
        <ValueContainerMode2 />
        <DescriptionContainer2 />
        <VariableScopeContainer2 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">mono/neutral -800</p>
    </div>
  );
}

function ColorSwatchContainer3() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#1b2326] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer3 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#1B2326</p>
    </div>
  );
}

function ValueContainerMode3() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer3 />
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

function VariableScopeContainer3() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowMonoNeutral10() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-mono/neutral -800">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer3 />
        <NameContainer3 />
        <ValueContainerMode3 />
        <DescriptionContainer3 />
        <VariableScopeContainer3 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">mono/neutral-750</p>
    </div>
  );
}

function ColorSwatchContainer4() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#242d33] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer4() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer4 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#242D33</p>
    </div>
  );
}

function ValueContainerMode4() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer4 />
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

function VariableScopeContainer4() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowMonoNeutral9() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-mono/neutral-750">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer4 />
        <NameContainer4 />
        <ValueContainerMode4 />
        <DescriptionContainer4 />
        <VariableScopeContainer4 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">mono/neutral-700</p>
    </div>
  );
}

function ColorSwatchContainer5() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#3d4549] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer5() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer5 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#3D4549</p>
    </div>
  );
}

function ValueContainerMode5() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer5 />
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

function VariableScopeContainer5() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowMonoNeutral8() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-mono/neutral-700">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer5 />
        <NameContainer5 />
        <ValueContainerMode5 />
        <DescriptionContainer5 />
        <VariableScopeContainer5 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">mono/neutral-650</p>
    </div>
  );
}

function ColorSwatchContainer6() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#4d5457] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer6() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer6 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#4D5457</p>
    </div>
  );
}

function ValueContainerMode6() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer6 />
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

function VariableScopeContainer6() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowMonoNeutral7() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-mono/neutral-650">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer6 />
        <NameContainer6 />
        <ValueContainerMode6 />
        <DescriptionContainer6 />
        <VariableScopeContainer6 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">mono/neutral-600</p>
    </div>
  );
}

function ColorSwatchContainer7() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#6d7377] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer7() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer7 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#6D7377</p>
    </div>
  );
}

function ValueContainerMode7() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer7 />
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

function VariableScopeContainer7() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowMonoNeutral6() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-mono/neutral-600">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer7 />
        <NameContainer7 />
        <ValueContainerMode7 />
        <DescriptionContainer7 />
        <VariableScopeContainer7 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">mono/neutral-500</p>
    </div>
  );
}

function ColorSwatchContainer8() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#9ea2a4] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer8() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer8 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#9EA2A4</p>
    </div>
  );
}

function ValueContainerMode8() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer8 />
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

function VariableScopeContainer8() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowMonoNeutral4() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-mono/neutral-500">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer8 />
        <NameContainer8 />
        <ValueContainerMode8 />
        <DescriptionContainer8 />
        <VariableScopeContainer8 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">mono/neutral-550</p>
    </div>
  );
}

function ColorSwatchContainer9() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#b3b9bb] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer9() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer9 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#B3B9BB</p>
    </div>
  );
}

function ValueContainerMode9() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer9 />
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

function VariableScopeContainer9() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowMonoNeutral5() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-mono/neutral-550">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer9 />
        <NameContainer9 />
        <ValueContainerMode9 />
        <DescriptionContainer9 />
        <VariableScopeContainer9 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">mono/neutral-400</p>
    </div>
  );
}

function ColorSwatchContainer10() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#ced0d2] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer10() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer10 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#CED0D2</p>
    </div>
  );
}

function ValueContainerMode10() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer10 />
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

function VariableScopeContainer10() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowMonoNeutral3() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-mono/neutral-400">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer10 />
        <NameContainer10 />
        <ValueContainerMode10 />
        <DescriptionContainer10 />
        <VariableScopeContainer10 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">mono/neutral-300</p>
    </div>
  );
}

function ColorSwatchContainer11() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#dddedf] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer11() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer11 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#DDDEDF</p>
    </div>
  );
}

function ValueContainerMode11() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer11 />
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

function VariableScopeContainer11() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowMonoNeutral2() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-mono/neutral-300">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer11 />
        <NameContainer11 />
        <ValueContainerMode11 />
        <DescriptionContainer11 />
        <VariableScopeContainer11 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">mono/neutral-150</p>
    </div>
  );
}

function ColorSwatchContainer12() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#f0f2f2] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer12() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer12 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#F0F2F2</p>
    </div>
  );
}

function ValueContainerMode12() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer12 />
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

function VariableScopeContainer12() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowMonoNeutral1() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-mono/neutral-150">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer12 />
        <NameContainer12 />
        <ValueContainerMode12 />
        <DescriptionContainer12 />
        <VariableScopeContainer12 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">mono/neutral-50</p>
    </div>
  );
}

function ColorSwatchContainer13() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#f9fafa] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer13() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer13 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#F9FAFA</p>
    </div>
  );
}

function ValueContainerMode13() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer13 />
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

function VariableScopeContainer13() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowMonoNeutral() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-mono/neutral-50">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer13 />
        <NameContainer13 />
        <ValueContainerMode13 />
        <DescriptionContainer13 />
        <VariableScopeContainer13 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">mono/white-0</p>
    </div>
  );
}

function ColorSwatchContainer14() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-white left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer14() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer14 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#FFFFFF</p>
    </div>
  );
}

function ValueContainerMode14() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer14 />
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

function VariableScopeContainer14() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowMonoWhite() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-mono/white-0">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer14 />
        <NameContainer14 />
        <ValueContainerMode14 />
        <DescriptionContainer14 />
        <VariableScopeContainer14 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">mono/black-opacity-0</p>
    </div>
  );
}

function ColorSwatchContainer15() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#e6e6e6] left-0 size-[20px] top-0" data-name="Transparency Background" />
        <div className="absolute bg-[#ccc] left-0 size-[10px] top-0" data-name="Checker Square 1" />
        <div className="absolute bg-[#ccc] left-[10px] size-[10px] top-[10px]" data-name="Checker Square 2" />
        <div className="absolute bg-[rgba(0,0,0,0)] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer15() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer15 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#000000 @ 0%</p>
    </div>
  );
}

function ValueContainerMode15() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer15 />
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

function VariableScopeContainer15() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowMonoBlackOpacity() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-mono/black-opacity-0">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer15 />
        <NameContainer15 />
        <ValueContainerMode15 />
        <DescriptionContainer15 />
        <VariableScopeContainer15 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">brand/brand-500</p>
    </div>
  );
}

function ColorSwatchContainer16() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#fffa00] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer16() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer16 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#FFFA00</p>
    </div>
  );
}

function ValueContainerMode16() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer16 />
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

function VariableScopeContainer16() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowBrandBrand() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-brand/brand-500">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer16 />
        <NameContainer16 />
        <ValueContainerMode16 />
        <DescriptionContainer16 />
        <VariableScopeContainer16 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">blue/blue-900</p>
    </div>
  );
}

function ColorSwatchContainer17() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#08294d] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer17() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer17 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#08294D</p>
    </div>
  );
}

function ValueContainerMode17() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer17 />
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

function VariableScopeContainer17() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowBlueBlue3() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-blue/blue-900">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer17 />
        <NameContainer17 />
        <ValueContainerMode17 />
        <DescriptionContainer17 />
        <VariableScopeContainer17 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">blue/blue-500</p>
    </div>
  );
}

function ColorSwatchContainer18() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#1183ff] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer18() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer18 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#1183FF</p>
    </div>
  );
}

function ValueContainerMode18() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer18 />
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

function VariableScopeContainer18() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowBlueBlue2() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-blue/blue-500">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer18 />
        <NameContainer18 />
        <ValueContainerMode18 />
        <DescriptionContainer18 />
        <VariableScopeContainer18 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">blue/blue-300</p>
    </div>
  );
}

function ColorSwatchContainer19() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#7ecdff] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer19() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer19 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#7ECDFF</p>
    </div>
  );
}

function ValueContainerMode19() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer19 />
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

function VariableScopeContainer19() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowBlueBlue1() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-blue/blue-300">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer19 />
        <NameContainer19 />
        <ValueContainerMode19 />
        <DescriptionContainer19 />
        <VariableScopeContainer19 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">blue/blue-100</p>
    </div>
  );
}

function ColorSwatchContainer20() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#e3f3fd] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer20() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer20 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#E3F3FD</p>
    </div>
  );
}

function ValueContainerMode20() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer20 />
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

function VariableScopeContainer20() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowBlueBlue() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-blue/blue-100">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer20 />
        <NameContainer20 />
        <ValueContainerMode20 />
        <DescriptionContainer20 />
        <VariableScopeContainer20 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">red/red-900</p>
    </div>
  );
}

function ColorSwatchContainer21() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#460909] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer21() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer21 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#460909</p>
    </div>
  );
}

function ValueContainerMode21() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer21 />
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

function VariableScopeContainer21() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowRedRed3() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-red/red-900">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer21 />
        <NameContainer21 />
        <ValueContainerMode21 />
        <DescriptionContainer21 />
        <VariableScopeContainer21 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">red/red-500</p>
    </div>
  );
}

function ColorSwatchContainer22() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#d12424] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer22() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer22 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#D12424</p>
    </div>
  );
}

function ValueContainerMode22() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer22 />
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

function VariableScopeContainer22() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowRedRed2() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-red/red-500">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer22 />
        <NameContainer22 />
        <ValueContainerMode22 />
        <DescriptionContainer22 />
        <VariableScopeContainer22 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">red/red-300</p>
    </div>
  );
}

function ColorSwatchContainer23() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#ff8d8d] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer23() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer23 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#FF8D8D</p>
    </div>
  );
}

function ValueContainerMode23() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer23 />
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

function VariableScopeContainer23() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowRedRed1() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-red/red-300">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer23 />
        <NameContainer23 />
        <ValueContainerMode23 />
        <DescriptionContainer23 />
        <VariableScopeContainer23 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">red/red-100</p>
    </div>
  );
}

function ColorSwatchContainer24() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#f5e5e5] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer24() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer24 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#F5E5E5</p>
    </div>
  );
}

function ValueContainerMode24() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer24 />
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

function VariableScopeContainer24() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowRedRed() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-red/red-100">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer24 />
        <NameContainer24 />
        <ValueContainerMode24 />
        <DescriptionContainer24 />
        <VariableScopeContainer24 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">green/green-900</p>
    </div>
  );
}

function ColorSwatchContainer25() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#043820] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer25() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer25 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#043820</p>
    </div>
  );
}

function ValueContainerMode25() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer25 />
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

function VariableScopeContainer25() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowGreenGreen3() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-green/green-900">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer25 />
        <NameContainer25 />
        <ValueContainerMode25 />
        <DescriptionContainer25 />
        <VariableScopeContainer25 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">green/green-600</p>
    </div>
  );
}

function ColorSwatchContainer26() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#147e4a] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer26() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer26 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#147E4A</p>
    </div>
  );
}

function ValueContainerMode26() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer26 />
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

function VariableScopeContainer26() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowGreenGreen2() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-green/green-600">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer26 />
        <NameContainer26 />
        <ValueContainerMode26 />
        <DescriptionContainer26 />
        <VariableScopeContainer26 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">green/green-400</p>
    </div>
  );
}

function ColorSwatchContainer27() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#79e99c] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer27() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer27 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#79E99C</p>
    </div>
  );
}

function ValueContainerMode27() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer27 />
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

function VariableScopeContainer27() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowGreenGreen1() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-green/green-400">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer27 />
        <NameContainer27 />
        <ValueContainerMode27 />
        <DescriptionContainer27 />
        <VariableScopeContainer27 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">green/green-100</p>
    </div>
  );
}

function ColorSwatchContainer28() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#def1e9] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer28() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer28 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#DEF1E9</p>
    </div>
  );
}

function ValueContainerMode28() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer28 />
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

function VariableScopeContainer28() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowGreenGreen() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-green/green-100">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer28 />
        <NameContainer28 />
        <ValueContainerMode28 />
        <DescriptionContainer28 />
        <VariableScopeContainer28 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">orange/orange-900</p>
    </div>
  );
}

function ColorSwatchContainer29() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#4a2e06] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer29() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer29 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#4A2E06</p>
    </div>
  );
}

function ValueContainerMode29() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer29 />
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

function VariableScopeContainer29() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowOrangeOrange3() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-orange/orange-900">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer29 />
        <NameContainer29 />
        <ValueContainerMode29 />
        <DescriptionContainer29 />
        <VariableScopeContainer29 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">orange/orange-600</p>
    </div>
  );
}

function ColorSwatchContainer30() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#ffb900] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer30() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer30 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#FF9600</p>
    </div>
  );
}

function ValueContainerMode30() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer30 />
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

function VariableScopeContainer30() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowOrangeOrange2() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-orange/orange-600">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer30 />
        <NameContainer30 />
        <ValueContainerMode30 />
        <DescriptionContainer30 />
        <VariableScopeContainer30 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">orange/orange-400</p>
    </div>
  );
}

function ColorSwatchContainer31() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#ffc36e] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer31() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer31 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#FFC36E</p>
    </div>
  );
}

function ValueContainerMode31() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer31 />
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

function VariableScopeContainer31() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowOrangeOrange1() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-orange/orange-400">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer31 />
        <NameContainer31 />
        <ValueContainerMode31 />
        <DescriptionContainer31 />
        <VariableScopeContainer31 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">orange/orange-100</p>
    </div>
  );
}

function ColorSwatchContainer32() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#fcf1e1] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer32() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer32 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#FCF1E1</p>
    </div>
  );
}

function ValueContainerMode32() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer32 />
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

function VariableScopeContainer32() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowOrangeOrange() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-orange/orange-100">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer32 />
        <NameContainer32 />
        <ValueContainerMode32 />
        <DescriptionContainer32 />
        <VariableScopeContainer32 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents/tangerine</p>
    </div>
  );
}

function ColorSwatchContainer33() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#ff8c00] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer33() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer33 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#FF8C00</p>
    </div>
  );
}

function ValueContainerMode33() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer33 />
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

function VariableScopeContainer33() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowAccentsTangerine() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents/tangerine">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer33 />
        <NameContainer33 />
        <ValueContainerMode33 />
        <DescriptionContainer33 />
        <VariableScopeContainer33 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents/coral</p>
    </div>
  );
}

function ColorSwatchContainer34() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#ff8a75] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer34() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer34 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#FF8A75</p>
    </div>
  );
}

function ValueContainerMode34() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer34 />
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

function VariableScopeContainer34() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowAccentsCoral() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents/coral">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer34 />
        <NameContainer34 />
        <ValueContainerMode34 />
        <DescriptionContainer34 />
        <VariableScopeContainer34 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents/rose</p>
    </div>
  );
}

function ColorSwatchContainer35() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#ff7a7a] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer35() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer35 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#FF7A7A</p>
    </div>
  );
}

function ValueContainerMode35() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer35 />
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

function VariableScopeContainer35() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowAccentsRose() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents/rose">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer35 />
        <NameContainer35 />
        <ValueContainerMode35 />
        <DescriptionContainer35 />
        <VariableScopeContainer35 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents/peach</p>
    </div>
  );
}

function ColorSwatchContainer36() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#ffb19e] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer36() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer36 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#FFB19E</p>
    </div>
  );
}

function ValueContainerMode36() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer36 />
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

function VariableScopeContainer36() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowAccentsPeach() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents/peach">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer36 />
        <NameContainer36 />
        <ValueContainerMode36 />
        <DescriptionContainer36 />
        <VariableScopeContainer36 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents/lime</p>
    </div>
  );
}

function ColorSwatchContainer37() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#92ff08] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer37() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer37 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#92FF08</p>
    </div>
  );
}

function ValueContainerMode37() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer37 />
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

function VariableScopeContainer37() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowAccentsLime() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents/lime">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer37 />
        <NameContainer37 />
        <ValueContainerMode37 />
        <DescriptionContainer37 />
        <VariableScopeContainer37 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents/grass</p>
    </div>
  );
}

function ColorSwatchContainer38() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#1dbf00] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer38() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer38 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#1DBF00</p>
    </div>
  );
}

function ValueContainerMode38() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer38 />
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

function VariableScopeContainer38() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowAccentsGrass() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents/grass">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer38 />
        <NameContainer38 />
        <ValueContainerMode38 />
        <DescriptionContainer38 />
        <VariableScopeContainer38 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents/sea</p>
    </div>
  );
}

function ColorSwatchContainer39() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#05d999] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer39() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer39 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#05D999</p>
    </div>
  );
}

function ValueContainerMode39() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer39 />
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

function VariableScopeContainer39() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowAccentsSea() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents/sea">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer39 />
        <NameContainer39 />
        <ValueContainerMode39 />
        <DescriptionContainer39 />
        <VariableScopeContainer39 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents/aqua-mint</p>
    </div>
  );
}

function ColorSwatchContainer40() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#00ffb2] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer40() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer40 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#00FFB2</p>
    </div>
  );
}

function ValueContainerMode40() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer40 />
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

function VariableScopeContainer40() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowAccentsAquaMint() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents/aqua-mint">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer40 />
        <NameContainer40 />
        <ValueContainerMode40 />
        <DescriptionContainer40 />
        <VariableScopeContainer40 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents/bahamas</p>
    </div>
  );
}

function ColorSwatchContainer41() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#00fff0] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer41() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer41 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#00FFF0</p>
    </div>
  );
}

function ValueContainerMode41() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer41 />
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

function VariableScopeContainer41() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowAccentsBahamas() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents/bahamas">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer41 />
        <NameContainer41 />
        <ValueContainerMode41 />
        <DescriptionContainer41 />
        <VariableScopeContainer41 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents/lemon</p>
    </div>
  );
}

function ColorSwatchContainer42() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#fffa00] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer42() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer42 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#FFFA00</p>
    </div>
  );
}

function ValueContainerMode42() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer42 />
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

function VariableScopeContainer42() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowAccentsLemon() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents/lemon">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer42 />
        <NameContainer42 />
        <ValueContainerMode42 />
        <DescriptionContainer42 />
        <VariableScopeContainer42 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents/cornflower</p>
    </div>
  );
}

function ColorSwatchContainer43() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#65a3ff] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer43() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer43 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#65A3FF</p>
    </div>
  );
}

function ValueContainerMode43() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer43 />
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

function VariableScopeContainer43() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowAccentsCornflower() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents/cornflower">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer43 />
        <NameContainer43 />
        <ValueContainerMode43 />
        <DescriptionContainer43 />
        <VariableScopeContainer43 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents/lavender</p>
    </div>
  );
}

function ColorSwatchContainer44() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#949eff] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer44() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer44 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#949EFF</p>
    </div>
  );
}

function ValueContainerMode44() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer44 />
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

function VariableScopeContainer44() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowAccentsLavender() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents/lavender">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer44 />
        <NameContainer44 />
        <ValueContainerMode44 />
        <DescriptionContainer44 />
        <VariableScopeContainer44 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents/plum</p>
    </div>
  );
}

function ColorSwatchContainer45() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#ba90ff] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer45() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer45 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#BA90FF</p>
    </div>
  );
}

function ValueContainerMode45() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer45 />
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

function VariableScopeContainer45() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowAccentsPlum() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents/plum">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer45 />
        <NameContainer45 />
        <ValueContainerMode45 />
        <DescriptionContainer45 />
        <VariableScopeContainer45 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents/violet</p>
    </div>
  );
}

function ColorSwatchContainer46() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#d083ff] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer46() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer46 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#D083FF</p>
    </div>
  );
}

function ValueContainerMode46() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer46 />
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

function VariableScopeContainer46() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowAccentsViolet() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents/violet">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer46 />
        <NameContainer46 />
        <ValueContainerMode46 />
        <DescriptionContainer46 />
        <VariableScopeContainer46 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents/orchid</p>
    </div>
  );
}

function ColorSwatchContainer47() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#ef8aff] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer47() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer47 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#EF8AFF</p>
    </div>
  );
}

function ValueContainerMode47() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer47 />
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

function VariableScopeContainer47() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowAccentsOrchid() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents/orchid">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer47 />
        <NameContainer47 />
        <ValueContainerMode47 />
        <DescriptionContainer47 />
        <VariableScopeContainer47 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents/magenta</p>
    </div>
  );
}

function ColorSwatchContainer48() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#ff64dd] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer48() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer48 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#FF64DD</p>
    </div>
  );
}

function ValueContainerMode48() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer48 />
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

function VariableScopeContainer48() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowAccentsMagenta() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents/magenta">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer48 />
        <NameContainer48 />
        <ValueContainerMode48 />
        <DescriptionContainer48 />
        <VariableScopeContainer48 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">accents/powder-pink</p>
    </div>
  );
}

function ColorSwatchContainer49() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#ff76d1] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer49() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer49 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#FF76D1</p>
    </div>
  );
}

function ValueContainerMode49() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer49 />
    </div>
  );
}

function DescriptionContainer49() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function VariableScopeContainer49() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowAccentsPowderPink() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-accents/powder-pink">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer49 />
        <NameContainer49 />
        <ValueContainerMode49 />
        <DescriptionContainer49 />
        <VariableScopeContainer49 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">gold/gold-700</p>
    </div>
  );
}

function ColorSwatchContainer50() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#cfa120] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer50() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer50 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#CFA120</p>
    </div>
  );
}

function ValueContainerMode50() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer50 />
    </div>
  );
}

function DescriptionContainer50() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function VariableScopeContainer50() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowGoldGold1() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-gold/gold-700">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer50 />
        <NameContainer50 />
        <ValueContainerMode50 />
        <DescriptionContainer50 />
        <VariableScopeContainer50 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">gold/gold-200</p>
    </div>
  );
}

function ColorSwatchContainer51() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#fbed7d] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer51() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer51 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#FBED7D</p>
    </div>
  );
}

function ValueContainerMode51() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer51 />
    </div>
  );
}

function DescriptionContainer51() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function VariableScopeContainer51() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowGoldGold() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-gold/gold-200">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer51 />
        <NameContainer51 />
        <ValueContainerMode51 />
        <DescriptionContainer51 />
        <VariableScopeContainer51 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">gradient/gold-700</p>
    </div>
  );
}

function ColorSwatchContainer52() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#cfa120] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer52() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer52 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#CFA120</p>
    </div>
  );
}

function ValueContainerMode52() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer52 />
    </div>
  );
}

function DescriptionContainer52() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Description Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">-</p>
    </div>
  );
}

function VariableScopeContainer52() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowGradientGold1() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-gradient/gold-700">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer52 />
        <NameContainer52 />
        <ValueContainerMode52 />
        <DescriptionContainer52 />
        <VariableScopeContainer52 />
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
      <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">gradient/gold-200</p>
    </div>
  );
}

function ColorSwatchContainer53() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[20px]" data-name="Color Swatch Container">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#fbed7d] left-0 size-[20px] top-0" data-name="Color Swatch" />
      </div>
      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function ColorContainer53() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-name="Color Container">
      <ColorSwatchContainer53 />
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[11px] whitespace-nowrap">#FBED7D</p>
    </div>
  );
}

function ValueContainerMode53() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Value Container-Mode 1">
      <ColorContainer53 />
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

function VariableScopeContainer53() {
  return (
    <div className="content-stretch flex h-[40px] items-center overflow-clip pl-[8px] relative shrink-0 w-[240px]" data-name="Variable Scope Container">
      <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#404040] text-[11px] whitespace-nowrap">&nbsp;</p>
    </div>
  );
}

function RowGradientGold() {
  return (
    <div className="bg-white relative shrink-0" data-name="Row-gradient/gold-200">
      <div className="content-stretch flex items-center overflow-clip py-[2px] relative rounded-[inherit]">
        <TypeContainer53 />
        <NameContainer53 />
        <ValueContainerMode53 />
        <DescriptionContainer53 />
        <VariableScopeContainer53 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f0f0f0] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Table() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0" data-name="Table">
      <RowMonoBlack />
      <RowMonoNeutral12 />
      <RowMonoNeutral11 />
      <RowMonoNeutral10 />
      <RowMonoNeutral9 />
      <RowMonoNeutral8 />
      <RowMonoNeutral7 />
      <RowMonoNeutral6 />
      <RowMonoNeutral4 />
      <RowMonoNeutral5 />
      <RowMonoNeutral3 />
      <RowMonoNeutral2 />
      <RowMonoNeutral1 />
      <RowMonoNeutral />
      <RowMonoWhite />
      <RowMonoBlackOpacity />
      <RowBrandBrand />
      <RowBlueBlue3 />
      <RowBlueBlue2 />
      <RowBlueBlue1 />
      <RowBlueBlue />
      <RowRedRed3 />
      <RowRedRed2 />
      <RowRedRed1 />
      <RowRedRed />
      <RowGreenGreen3 />
      <RowGreenGreen2 />
      <RowGreenGreen1 />
      <RowGreenGreen />
      <RowOrangeOrange3 />
      <RowOrangeOrange2 />
      <RowOrangeOrange1 />
      <RowOrangeOrange />
      <RowAccentsTangerine />
      <RowAccentsCoral />
      <RowAccentsRose />
      <RowAccentsPeach />
      <RowAccentsLime />
      <RowAccentsGrass />
      <RowAccentsSea />
      <RowAccentsAquaMint />
      <RowAccentsBahamas />
      <RowAccentsLemon />
      <RowAccentsCornflower />
      <RowAccentsLavender />
      <RowAccentsPlum />
      <RowAccentsViolet />
      <RowAccentsOrchid />
      <RowAccentsMagenta />
      <RowAccentsPowderPink />
      <RowGoldGold1 />
      <RowGoldGold />
      <RowGradientGold1 />
      <RowGradientGold />
    </div>
  );
}

export default function ColorsPrimitives() {
  return (
    <div className="bg-white relative rounded-[8px] size-full" data-name="colors-primitives">
      <div className="content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[24px] relative rounded-[inherit] size-full">
        <Title />
        <TableHeader />
        <p className="font-['IBM_Plex_Mono:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#4d4d4d] text-[14px] whitespace-nowrap">colors-primitives</p>
        <Table />
        <p className="font-['IBM_Plex_Mono:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#808080] text-[11px] whitespace-nowrap">Total variables: 54</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}