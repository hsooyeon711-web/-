import svgPaths from "./svg-7yo86bt4e1";

function Svg() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d={svgPaths.p42a6600} id="Vector" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ButtonHome() {
  return (
    <div className="relative shrink-0" data-name="Button - Home">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-center relative">
        <Svg />
        <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[10px] text-center w-[8.66px]">
          <p className="leading-[15px]">홈</p>
        </div>
      </div>
    </div>
  );
}

function Svg1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d={svgPaths.p33e13680} id="Vector" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ButtonLibrary() {
  return (
    <div className="relative shrink-0" data-name="Button - Library">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-center relative">
        <Svg1 />
        <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#8b5cf6] text-[10px] text-center w-[43.22px]">
          <p className="leading-[15px]">라이브러리</p>
        </div>
      </div>
    </div>
  );
}

function Svg2() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d={svgPaths.pb12b480} id="Vector" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ButtonHistory() {
  return (
    <div className="relative shrink-0" data-name="Button - History">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-center relative">
        <Svg2 />
        <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[10px] text-center w-[17.3px]">
          <p className="leading-[15px]">기록</p>
        </div>
      </div>
    </div>
  );
}

function Svg3() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d={svgPaths.p1b1900c0} id="Vector" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p22be0800} id="Vector_2" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ButtonSettings() {
  return (
    <div className="relative shrink-0" data-name="Button - Settings">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-center relative">
        <Svg3 />
        <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[10px] text-center w-[17.3px]">
          <p className="leading-[15px]">설정</p>
        </div>
      </div>
    </div>
  );
}

function BottomNavigation() {
  return (
    <div className="absolute backdrop-blur-[8px] bg-[rgba(15,23,42,0.95)] bottom-0 content-stretch flex items-center justify-between left-0 pb-[12px] pt-[13px] px-[24px] right-0 z-[3]" data-name="BottomNavigation">
      <div aria-hidden="true" className="absolute border-[#1e293b] border-solid border-t inset-0 pointer-events-none" />
      <ButtonHome />
      <ButtonLibrary />
      <ButtonHistory />
      <ButtonSettings />
    </div>
  );
}

function Svg4() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d="M15 19L8 12L15 5" id="Vector" stroke="var(--stroke-0, #CBD5E1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ButtonGoBack() {
  return (
    <div className="relative shrink-0" data-name="Button - Go back">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[8px] relative">
        <Svg4 />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="relative shrink-0" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#f1f5f9] text-[18px] w-[117.2px]">
          <p className="leading-[28px]">발언 대처 리스트</p>
        </div>
      </div>
    </div>
  );
}

function Svg5() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d={svgPaths.p35e5b580} id="Vector" stroke="var(--stroke-0, #8B5CF6)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ButtonSearch() {
  return (
    <div className="relative shrink-0" data-name="Button - Search">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[8px] relative">
        <Svg5 />
      </div>
    </div>
  );
}

function MainHeader() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(15,23,42,0.8)] relative shrink-0 w-full z-[2]" data-name="MainHeader">
      <div aria-hidden="true" className="absolute border-[#1e293b] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[17px] pl-[16px] pr-[16.02px] pt-[16px] relative w-full">
          <ButtonGoBack />
          <Heading />
          <ButtonSearch />
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8b5cf6] text-[12px] tracking-[1.2px] uppercase w-full">
        <p className="leading-[16px]">Remark (망언)</p>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['Pretendard:Semi_Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-white w-full">
        <p className="leading-[32.5px]">{`"나중에는 다 너 잘되라고 하는 소리야."`}</p>
      </div>
    </div>
  );
}

function RemarkSection() {
  return (
    <div className="relative shrink-0 w-full" data-name="REMARK Section">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative w-full">
        <Container />
        <Heading1 />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-full">
          <p className="leading-[16px]">반박결과 보기</p>
        </div>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[22px] not-italic relative shrink-0 text-[#e2e8f0] text-[16px] w-full">
          <p className="mb-0">{`"제 앞길은 제가 알아서 할 테니, 본인 앞길부`}</p>
          <p>{`터 잘 챙기세요."`}</p>
        </div>
      </div>
    </div>
  );
}

function CounterResponseResultSection() {
  return (
    <div className="bg-[rgba(15,23,42,0.5)] relative rounded-[8px] shrink-0 w-full" data-name="Counter-Response Result Section">
      <div aria-hidden="true" className="absolute border-[#475569] border-l-4 border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start pb-[8px] pl-[20px] pr-[16px] pt-[16px] relative w-full">
        <Container1 />
        <Container2 />
      </div>
    </div>
  );
}

function Svg6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SVG">
          <path d={svgPaths.p43eff00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#8b5cf6] content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Button">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white w-[115.73px]">
        <p className="leading-[20px]">다른 반박스타일 보기</p>
      </div>
      <Svg6 />
    </div>
  );
}

function ActionButton() {
  return (
    <div className="relative shrink-0 w-full" data-name="Action Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-end relative w-full">
        <Button />
      </div>
    </div>
  );
}

function ArticleCounterResponseCard() {
  return (
    <div className="bg-[#1e293b] relative rounded-[16px] shrink-0 w-full" data-name="Article - CounterResponseCard 1">
      <div aria-hidden="true" className="absolute border border-[#1e293b] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[21px] relative w-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0_0.5px_0] rounded-[16px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" data-name="Article - CounterResponseCard 1:shadow" />
        <RemarkSection />
        <CounterResponseResultSection />
        <ActionButton />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8b5cf6] text-[12px] tracking-[1.2px] uppercase w-full">
        <p className="leading-[16px]">Remark (망언)</p>
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['Pretendard:Semi_Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-white w-full">
        <p className="leading-[32.5px]">{`"너 원래 성격이 그래?"`}</p>
      </div>
    </div>
  );
}

function Section() {
  return (
    <div className="relative shrink-0 w-full" data-name="Section">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative w-full">
        <Container3 />
        <Heading2 />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-full">
          <p className="leading-[16px]">반박결과 보기</p>
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[22px] not-italic relative shrink-0 text-[#e2e8f0] text-[16px] w-full">
          <p className="mb-0">{`"네, 참지 않는 성격이라 지금 이렇게 말씀드`}</p>
          <p>{`리는 거예요."`}</p>
        </div>
      </div>
    </div>
  );
}

function Section1() {
  return (
    <div className="bg-[rgba(15,23,42,0.5)] relative rounded-[8px] shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#475569] border-l-4 border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start pb-[8px] pl-[20px] pr-[16px] pt-[16px] relative w-full">
        <Container4 />
        <Container5 />
      </div>
    </div>
  );
}

function Svg7() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SVG">
          <path d={svgPaths.p43eff00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#8b5cf6] content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Button">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white w-[115.73px]">
        <p className="leading-[20px]">다른 반박스타일 보기</p>
      </div>
      <Svg7 />
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-end relative w-full">
        <Button1 />
      </div>
    </div>
  );
}

function ArticleCounterResponseCard1() {
  return (
    <div className="bg-[#1e293b] relative rounded-[16px] shrink-0 w-full" data-name="Article - CounterResponseCard 2">
      <div aria-hidden="true" className="absolute border border-[#1e293b] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[21px] relative w-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0_0.5px_0] rounded-[16px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" data-name="Article - CounterResponseCard 2:shadow" />
        <Section />
        <Section1 />
        <Container6 />
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8b5cf6] text-[12px] tracking-[1.2px] uppercase w-full">
        <p className="leading-[16px]">Remark (망언)</p>
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['Pretendard:Semi_Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-white w-full">
        <p className="leading-[32.5px]">{`"요즘 애들은 참 끈기가 없어."`}</p>
      </div>
    </div>
  );
}

function Section2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Section">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative w-full">
        <Container7 />
        <Heading3 />
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-full">
          <p className="leading-[16px]">반박결과 보기</p>
        </div>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[22px] not-italic relative shrink-0 text-[#e2e8f0] text-[16px] w-full">
          <p className="mb-0">{`"끈기가 없는 게 아니라, 무의미한 일에 에너`}</p>
          <p>{`지를 낭비하지 않는 거예요."`}</p>
        </div>
      </div>
    </div>
  );
}

function Section3() {
  return (
    <div className="bg-[rgba(15,23,42,0.5)] relative rounded-[8px] shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#475569] border-l-4 border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start pb-[8px] pl-[20px] pr-[16px] pt-[16px] relative w-full">
        <Container8 />
        <Container9 />
      </div>
    </div>
  );
}

function Svg8() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SVG">
          <path d={svgPaths.p43eff00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#8b5cf6] content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Button">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white w-[115.73px]">
        <p className="leading-[20px]">다른 반박스타일 보기</p>
      </div>
      <Svg8 />
    </div>
  );
}

function Container10() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-end relative w-full">
        <Button2 />
      </div>
    </div>
  );
}

function ArticleCounterResponseCard2() {
  return (
    <div className="bg-[#1e293b] relative rounded-[16px] shrink-0 w-full" data-name="Article - CounterResponseCard 3">
      <div aria-hidden="true" className="absolute border border-[#1e293b] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[21px] relative w-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0_0.5px_0] rounded-[16px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" data-name="Article - CounterResponseCard 3:shadow" />
        <Section2 />
        <Section3 />
        <Container10 />
      </div>
    </div>
  );
}

function MainContentArea() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Main - ContentArea">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start pb-[96px] pt-[16px] px-[16px] relative w-full">
          <ArticleCounterResponseCard />
          <ArticleCounterResponseCard1 />
          <ArticleCounterResponseCard2 />
        </div>
      </div>
    </div>
  );
}

export default function Body() {
  return (
    <div className="bg-[#0f172a] content-stretch flex flex-col isolate items-start relative size-full" data-name="Body">
      <BottomNavigation />
      <MainHeader />
      <MainContentArea />
    </div>
  );
}