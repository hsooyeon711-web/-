import svgPaths from "./svg-b8t03szcqy";

function Svg() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d="M4 6H20M4 12H20M4 18H20" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ButtonMenu() {
  return (
    <div className="relative shrink-0" data-name="Button - Menu">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <Svg />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="relative shrink-0" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#1ed760] text-[20px] tracking-[-0.5px] w-[104.83px]">
          <p className="leading-[28px]">사이다 반박기</p>
        </div>
      </div>
    </div>
  );
}

function ButtonUserProfile() {
  return <div className="shrink-0 size-[28px]" data-name="Button - User Profile" />;
}

function Header() {
  return (
    <div className="relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#1d2320] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[17px] pl-[24px] pr-[24.02px] pt-[16px] relative w-full">
          <ButtonMenu />
          <Heading />
          <ButtonUserProfile />
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(23,207,84,0.8)] text-center tracking-[-0.35px] w-[169.45px]">
        <p className="leading-[20px]">참으면 병 되고, 말하면 갑분싸?</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#1ed760] text-[14px] text-center w-[232.25px]">
        <p className="leading-[20px]">AI가 시원하게 논리로 반박 폭격해드립니다</p>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[0.75px] pt-[12px] relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[75px] justify-center leading-[35px] not-italic relative shrink-0 text-[#f1f5f2] text-[32px] text-center w-[210px]">
        <p className="mb-0">상대방의 망언을</p>
        <p>입력하세요</p>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <div className="relative shrink-0 w-full" data-name="HeroSection">
      <div className="content-stretch flex flex-col gap-[4px] items-start pb-[32px] pt-[40px] px-[24px] relative w-full">
        <Container />
        <Container1 />
        <Heading1 />
      </div>
    </div>
  );
}

function Svg1() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="SVG">
          <path d={svgPaths.p16063f00} id="Vector" stroke="var(--stroke-0, #1ED760)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[rgba(30,215,96,0.1)] content-stretch flex gap-[8px] items-center px-[12px] py-[6px] relative rounded-[9999px] shrink-0" data-name="Button">
      <Svg1 />
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#1ed760] text-[10px] text-center w-[139.41px]">
        <p className="leading-[15px]">다른 사람들은 어떤 고민을 할까? 🔥</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex items-start justify-end relative shrink-0 w-full" data-name="Container">
      <Button />
    </div>
  );
}

function Container4() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] w-full">
          <p className="leading-[20px]">여기에 무례한 말이나 당황스러운 말을 입력해보세요...</p>
        </div>
      </div>
    </div>
  );
}

function Textarea() {
  return (
    <div className="bg-[#121614] h-[119px] relative rounded-[16px] shrink-0 w-full" data-name="Textarea">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center p-[17px] relative size-full">
          <Container4 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#1d2320] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute bottom-[16px] content-stretch flex flex-col items-start right-[16px]" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[12px] w-[38.64px]">
        <p className="leading-[16px]">0 / 500</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <Textarea />
      <Container5 />
    </div>
  );
}

function Svg2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SVG">
          <path d={svgPaths.p34dd7180} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p30f2c000} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#121614] content-stretch flex gap-[8px] items-center justify-center px-[24.17px] py-[17px] relative rounded-[16px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[#1d2320] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Svg2 />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white w-[86.66px]">
        <p className="leading-[24px]">이미지 업로드</p>
      </div>
    </div>
  );
}

function Svg3() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SVG">
          <path clipRule="evenodd" d={svgPaths.p384c1080} fill="var(--fill-0, black)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#1ed760] content-stretch flex gap-[8px] items-center justify-center pb-[17.5px] pl-[17.25px] pr-[17.27px] pt-[16.5px] relative rounded-[16px] shrink-0" data-name="Button">
      <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(30,215,96,0.2),0px_4px_6px_-4px_rgba(30,215,96,0.2)]" data-name="Button:shadow" />
      <Svg3 />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black text-center w-[100.48px]">
        <p className="leading-[24px]">반박문 생성하기</p>
      </div>
    </div>
  );
}

function NewPopularExamplesEntryPoint() {
  return (
    <div className="content-stretch flex gap-[16px] items-start pt-[16px] relative shrink-0 w-full" data-name="NEW: Popular Examples Entry Point">
      <Button1 />
      <Button2 />
    </div>
  );
}

function SectionInputArea() {
  return (
    <div className="relative shrink-0 w-full" data-name="Section - InputArea">
      <div className="content-stretch flex flex-col gap-[8px] items-start px-[24px] relative w-full">
        <Container2 />
        <Container3 />
        <NewPopularExamplesEntryPoint />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 3">
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white w-[79.06px]">
        <p className="leading-[20px]">반박 모드 선택</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Container">
      <div className="bg-[#1ed760] rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
      <Heading2 />
    </div>
  );
}

function Container8() {
  return (
    <div className="relative shrink-0 size-[18.333px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 18.3333">
        <g id="Container">
          <path d={svgPaths.p3ca8ed80} fill="var(--fill-0, #17CF54)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Overlay() {
  return (
    <div className="bg-[rgba(23,207,84,0.2)] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[40px]" data-name="Overlay">
      <Container8 />
    </div>
  );
}

function Margin() {
  return (
    <div className="h-[48px] relative shrink-0 w-[40px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8px] relative size-full">
        <Overlay />
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-0 top-[-1px]" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[17px] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-center text-white w-[40.56px]">
        <p className="leading-[16.5px]">선비 모드</p>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="h-[20.5px] relative shrink-0 w-[40.56px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container9 />
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="absolute bg-[#1ed760] right-[3.61px] rounded-[8099.189px] top-[-3.48px]" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center px-[4.86px] py-[1.62px] relative">
        <div className="flex flex-col font-['Pretendard:Extra_Bold',sans-serif] h-[9.72px] justify-center leading-[0] not-italic relative shrink-0 text-[6.48px] text-center text-white w-[29.581px]">
          <p className="leading-[9.72px]">ELEGANT</p>
        </div>
      </div>
    </div>
  );
}

function Svg4() {
  return (
    <div className="absolute left-[8px] size-[16px] top-[8px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SVG">
          <path clipRule="evenodd" d={svgPaths.p1d6d0f80} fill="var(--fill-0, #1ED760)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="bg-[rgba(30,215,96,0.05)] relative rounded-[16px] shrink-0 w-full" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[#17cf54] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center p-[13px] relative w-full">
          <Margin />
          <Margin1 />
          <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[9px] text-center w-[64.5px]">
            <p className="leading-[11.25px]">우아하게 돌려까기</p>
          </div>
          <Background />
          <Svg4 />
        </div>
      </div>
    </div>
  );
}

function LabelMode1ScholarChecked() {
  return (
    <div className="absolute content-stretch flex flex-col items-start justify-center left-0 right-[236px] top-0" data-name="Label - Mode 1: Scholar (Checked)">
      <OverlayBorder />
    </div>
  );
}

function Svg5() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SVG">
          <path d={svgPaths.pbf685c0} id="Vector" stroke="var(--stroke-0, #1ED760)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Overlay1() {
  return (
    <div className="bg-[rgba(30,215,96,0.2)] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[40px]" data-name="Overlay">
      <Svg5 />
    </div>
  );
}

function Margin2() {
  return (
    <div className="h-[48px] relative shrink-0 w-[40px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8px] relative size-full">
        <Overlay1 />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-0 top-[-1px]" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[17px] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-center text-white w-[40.56px]">
        <p className="leading-[16.5px]">팩폭 모드</p>
      </div>
    </div>
  );
}

function Margin3() {
  return (
    <div className="h-[20.5px] relative shrink-0 w-[40.56px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container10 />
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="absolute bg-[#1ed760] right-[5.89px] rounded-[7999.2px] top-[-3.4px]" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center px-[4.8px] py-[1.6px] relative">
        <div className="flex flex-col font-['Pretendard:Extra_Bold',sans-serif] h-[9.6px] justify-center leading-[0] not-italic relative shrink-0 text-[6.4px] text-center text-white w-[13.488px]">
          <p className="leading-[9.6px]">HOT</p>
        </div>
      </div>
    </div>
  );
}

function Svg6() {
  return (
    <div className="absolute left-[8px] size-[16px] top-[8px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SVG">
          <path clipRule="evenodd" d={svgPaths.p1d6d0f80} fill="var(--fill-0, #1ED760)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function OverlayBorder1() {
  return (
    <div className="bg-[rgba(228,255,238,0.05)] relative rounded-[16px] shrink-0 w-full" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[#17cf54] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center p-[13px] relative w-full">
          <Margin2 />
          <Margin3 />
          <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[9px] text-center w-[69.02px]">
            <p className="leading-[11.25px]">뼈 때리는 팩트 공격</p>
          </div>
          <Background1 />
          <Svg6 />
        </div>
      </div>
    </div>
  );
}

function LabelMode2FactChecked() {
  return (
    <div className="absolute content-stretch flex flex-col items-start justify-center left-[118px] right-[118px] top-0" data-name="Label - Mode 2: Fact (Checked)">
      <OverlayBorder1 />
    </div>
  );
}

function Svg7() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SVG">
          <path d={svgPaths.pc6398c0} id="Vector" stroke="var(--stroke-0, #1ED760)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#1f2937] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[40px]" data-name="Background">
      <Svg7 />
    </div>
  );
}

function Margin4() {
  return (
    <div className="h-[48px] relative shrink-0 w-[40px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8px] relative size-full">
        <Background2 />
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-0 top-[-1px]" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[17px] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-center text-white w-[38.03px]">
        <p className="leading-[16.5px]">논리정연</p>
      </div>
    </div>
  );
}

function Margin5() {
  return (
    <div className="h-[20.5px] relative shrink-0 w-[38.03px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container11 />
      </div>
    </div>
  );
}

function Background3() {
  return (
    <div className="absolute bg-[rgba(30,215,96,0.5)] right-[5.63px] rounded-[7999.2px] top-[-4.4px]" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center px-[4.8px] py-[1.6px] relative">
        <div className="flex flex-col font-['Pretendard:Extra_Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[6.4px] text-black text-center whitespace-nowrap">
          <p className="leading-[9.6px]">LOGIC</p>
        </div>
      </div>
    </div>
  );
}

function Svg8() {
  return (
    <div className="absolute left-[8px] size-[16px] top-[8px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SVG">
          <path clipRule="evenodd" d={svgPaths.p1d6d0f80} fill="var(--fill-0, #585858)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#121614] relative rounded-[16px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#1d2320] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center p-[13px] relative w-full">
          <Margin4 />
          <Margin5 />
          <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[9px] text-center w-[69.02px]">
            <p className="leading-[11.25px]">숨 막히는 논리 전개</p>
          </div>
          <Background3 />
          <Svg8 />
        </div>
      </div>
    </div>
  );
}

function LabelMode4LogicNew() {
  return (
    <div className="absolute content-stretch flex flex-col items-start justify-center left-[236px] right-0 top-0" data-name="Label - Mode 4: Logic (NEW)">
      <BackgroundBorder />
    </div>
  );
}

function Svg9() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SVG">
          <path d={svgPaths.p2ed4aaa0} fill="var(--fill-0, #17CF54)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#1f2937] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[40px]" data-name="Background">
      <Svg9 />
    </div>
  );
}

function Margin6() {
  return (
    <div className="h-[48px] relative shrink-0 w-[40px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8px] relative size-full">
        <Background4 />
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-0 top-[-1px]" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[17px] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-center text-white w-[40.56px]">
        <p className="leading-[16.5px]">병맛 모드</p>
      </div>
    </div>
  );
}

function Margin7() {
  return (
    <div className="h-[20.5px] relative shrink-0 w-[40.56px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container12 />
      </div>
    </div>
  );
}

function Background5() {
  return (
    <div className="absolute bg-[rgba(30,215,96,0.5)] right-[4.99px] rounded-[7999.2px] top-[-4.4px]" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center px-[4.8px] py-[1.6px] relative">
        <div className="flex flex-col font-['Pretendard:Extra_Bold',sans-serif] h-[9.6px] justify-center leading-[0] not-italic relative shrink-0 text-[6.4px] text-black text-center w-[22.328px]">
          <p className="leading-[9.6px]">CRAZY</p>
        </div>
      </div>
    </div>
  );
}

function Svg10() {
  return (
    <div className="absolute left-[8px] size-[16px] top-[8px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SVG">
          <path clipRule="evenodd" d={svgPaths.p1d6d0f80} fill="var(--fill-0, #585858)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-[#121614] relative rounded-[16px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#1d2320] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center p-[13px] relative w-full">
          <Margin6 />
          <Margin7 />
          <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[9px] text-center w-[41.16px]">
            <p className="leading-[11.25px]">무지성 반격</p>
          </div>
          <Background5 />
          <Svg10 />
        </div>
      </div>
    </div>
  );
}

function LabelMode3Crazy() {
  return (
    <div className="absolute content-stretch flex flex-col items-start justify-center left-0 right-[236px] top-[117.75px]" data-name="Label - Mode 3: Crazy">
      <BackgroundBorder1 />
    </div>
  );
}

function Svg11() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="SVG">
          <path d={svgPaths.p1c817500} id="Vector" stroke="var(--stroke-0, #1ED760)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Background6() {
  return (
    <div className="bg-[#1f2937] content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[40px]" data-name="Background">
      <Svg11 />
    </div>
  );
}

function Margin8() {
  return (
    <div className="h-[48px] relative shrink-0 w-[40px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8px] relative size-full">
        <Background6 />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-0 top-[-1px]" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[17px] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-center text-white w-[42.5px]">
        <p className="leading-[16.5px]">T발 C야?</p>
      </div>
    </div>
  );
}

function Margin9() {
  return (
    <div className="h-[20.5px] relative shrink-0 w-[42.5px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container13 />
      </div>
    </div>
  );
}

function Background7() {
  return (
    <div className="absolute bg-[rgba(30,215,96,0.5)] right-[4.9px] rounded-[7999.2px] top-[-4.4px]" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center px-[4.8px] py-[1.6px] relative">
        <div className="flex flex-col font-['Pretendard:Extra_Bold',sans-serif] h-[9.6px] justify-center leading-[0] not-italic relative shrink-0 text-[6.4px] text-black text-center w-[21.584px]">
          <p className="leading-[9.6px]">SHARP</p>
        </div>
      </div>
    </div>
  );
}

function Svg12() {
  return (
    <div className="absolute left-[8px] size-[16px] top-[8px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SVG">
          <path clipRule="evenodd" d={svgPaths.p1d6d0f80} fill="var(--fill-0, #585858)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function BackgroundBorder2() {
  return (
    <div className="bg-[#121614] relative rounded-[16px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#1d2320] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center p-[13px] relative w-full">
          <Margin8 />
          <Margin9 />
          <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[9px] text-center w-[58.97px]">
            <p className="leading-[11.25px]">차가운 팩트 폭격</p>
          </div>
          <Background7 />
          <Svg12 />
        </div>
      </div>
    </div>
  );
}

function LabelMode5BluntNew() {
  return (
    <div className="absolute content-stretch flex flex-col items-start justify-center left-[118px] right-[118px] top-[117.75px]" data-name="Label - Mode 5: Blunt (NEW)">
      <BackgroundBorder2 />
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[223.5px] relative shrink-0 w-full" data-name="Container">
      <LabelMode1ScholarChecked />
      <LabelMode2FactChecked />
      <LabelMode4LogicNew />
      <LabelMode3Crazy />
      <LabelMode5BluntNew />
    </div>
  );
}

function ModeSelectionSection() {
  return (
    <div className="relative shrink-0 w-full" data-name="ModeSelectionSection">
      <div className="content-stretch flex flex-col gap-[16px] items-start px-[24px] relative w-full">
        <Container6 />
        <Container7 />
      </div>
    </div>
  );
}

function ModeSelectionSectionMargin() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[30px] relative shrink-0 w-full" data-name="ModeSelectionSection:margin">
      <ModeSelectionSection />
    </div>
  );
}

function Svg13() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d={svgPaths.p42a6600} id="Vector" stroke="var(--stroke-0, #1ED760)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4px] items-center left-[43.8px] top-[calc(50%-4px)]" data-name="Button">
      <Svg13 />
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#1ed760] text-[10px] text-center w-[8.66px]">
        <p className="leading-[15px]">홈</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="h-[26.125px] relative shrink-0 w-[20.9px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.9 26.125">
        <g id="Container">
          <path d={svgPaths.p17359280} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div className="bg-[#17cf54] content-stretch flex items-center justify-center relative rounded-[10448.955px] shrink-0 size-[58.52px]" data-name="Button">
      <div className="absolute bg-[rgba(255,255,255,0)] left-0 rounded-[10448.955px] shadow-[0px_10.45px_15.675px_-3.135px_rgba(23,207,84,0.4),0px_4.18px_6.27px_-4.18px_rgba(23,207,84,0.4)] size-[58.52px] top-0" data-name="Button:shadow" />
      <Container16 />
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Button5 />
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-[#1ed760] content-stretch flex items-center justify-center relative rounded-[10448.955px] shrink-0 size-[66.88px]" data-name="Button">
      <div className="absolute bg-[rgba(255,255,255,0)] left-0 rounded-[10448.955px] shadow-[0px_26.125px_52.25px_-12.54px_rgba(30,215,96,0.4)] size-[66.88px] top-0" data-name="Button:shadow" />
      <Container15 />
    </div>
  );
}

function CenterFloatingButton() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[41.43%] right-[41.43%] top-[-24.44px]" data-name="Center Floating Button">
      <Button4 />
    </div>
  );
}

function Svg14() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d={svgPaths.p9177460} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Button6() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4px] items-center left-[107.39px] opacity-50 top-[calc(50%-4px)]" data-name="Button">
      <Svg14 />
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-center text-white w-[17.3px]">
        <p className="leading-[15px]">서재</p>
      </div>
    </div>
  );
}

function Svg15() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d={svgPaths.pb12b480} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Button7() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4px] items-center left-[258.58px] opacity-50 top-[calc(50%-4px)]" data-name="Button">
      <Svg15 />
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-center text-white w-[17.3px]">
        <p className="leading-[15px]">기록</p>
      </div>
    </div>
  );
}

function Svg16() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d={svgPaths.p1b1900c0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p22be0800} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Button8() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4px] items-center left-[322.17px] opacity-50 top-[calc(50%-4px)]" data-name="Button">
      <Svg16 />
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-center text-white w-[17.3px]">
        <p className="leading-[15px]">설정</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[80px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Button3 />
        <CenterFloatingButton />
        <Button6 />
        <Button7 />
        <Button8 />
      </div>
    </div>
  );
}

function BottomNavigation() {
  return (
    <div className="absolute bg-[#0a0d0c] bottom-[-0.25px] content-stretch flex flex-col items-start left-0 max-w-[448px] pt-px right-0" data-name="BottomNavigation">
      <div aria-hidden="true" className="absolute border-[#1d2320] border-solid border-t inset-0 pointer-events-none" />
      <Container14 />
    </div>
  );
}

function MainContainer() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[448px] min-h-[884px] pb-[127.5px] relative shrink-0 w-full" data-name="MainContainer">
      <Header />
      <HeroSection />
      <SectionInputArea />
      <ModeSelectionSectionMargin />
      <BottomNavigation />
    </div>
  );
}

export default function Body() {
  return (
    <div className="bg-[#0a0d0c] content-stretch flex flex-col items-start relative size-full" data-name="Body">
      <MainContainer />
    </div>
  );
}