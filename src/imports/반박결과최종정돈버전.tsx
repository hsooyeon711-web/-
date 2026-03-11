import svgPaths from "./svg-5nwy6w0ggz";

function Container1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Container">
          <path d={svgPaths.p300a1100} fill="var(--fill-0, #F1F5F9)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[9999px] shrink-0" data-name="Button">
      <Container1 />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 1">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#f1f5f9] text-[18px] tracking-[-0.45px] w-[128.36px]">
        <p className="leading-[28px]">사이다 반격 결과</p>
      </div>
    </div>
  );
}

function Container2() {
  return <div className="h-[36px] shrink-0 w-[34px]" data-name="Container" />;
}

function Container() {
  return (
    <div className="max-w-[672px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center max-w-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between max-w-[inherit] pl-[16px] pr-[16.01px] py-[16px] relative w-full">
          <Button />
          <Heading />
          <Container2 />
        </div>
      </div>
    </div>
  );
}

function HeaderGnb() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(23,34,16,0.8)] content-stretch flex flex-col items-start pb-px relative shrink-0 w-full z-[4]" data-name="Header / GNB">
      <div aria-hidden="true" className="absolute border-[rgba(123,244,37,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <Container />
    </div>
  );
}

function Container4() {
  return (
    <div className="relative shrink-0 size-[11.667px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
        <g id="Container">
          <path d={svgPaths.p308a4a00} fill="var(--fill-0, #7BF425)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 2">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[14px] tracking-[0.7px] uppercase w-[94.5px]">
        <p className="leading-[20px]">내가 들은 망언</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[4px] relative w-full">
          <Container4 />
          <Heading1 />
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[29.25px] not-italic relative shrink-0 text-[#e2e8f0] text-[20px] w-full">
          <p className="mb-0">{`"너무 오버하는거 아니야? 그냥 가만히`}</p>
          <p>{`있어"`}</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="bg-[rgba(15,23,42,0.4)] relative rounded-bl-[16px] rounded-br-[16px] rounded-tr-[16px] shrink-0 w-full" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.2)] border-solid inset-0 pointer-events-none rounded-bl-[16px] rounded-br-[16px] rounded-tr-[16px]" />
      <div className="content-stretch flex flex-col items-start p-[25px] relative w-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0_10px_0] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" data-name="Overlay+Shadow" />
        <Container5 />
      </div>
    </div>
  );
}

function InputtedNonsenseSection() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Inputted Nonsense Section">
      <Container3 />
      <OverlayBorder />
    </div>
  );
}

function Container7() {
  return (
    <div className="relative shrink-0 size-[12.833px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8333 12.8333">
        <g id="Container">
          <path d={svgPaths.p6da9c80} fill="var(--fill-0, #7BF425)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 2">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[14px] tracking-[0.7px] uppercase w-[127.25px]">
        <p className="leading-[20px]">AI 시원한 반격 제안</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[4px] relative w-full">
          <Container7 />
          <Heading2 />
        </div>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#7bf425] content-stretch flex flex-col items-start px-[10px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Background">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#172210] text-[12px] w-[86.33px]">
        <p className="leading-[16px]">선비 + 병맛 모드</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute content-stretch flex items-start left-[22px] right-[22px] top-[28px]" data-name="Container">
      <Background />
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[22px] right-[22px] top-[59px]" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[78px] justify-center leading-[26px] not-italic relative shrink-0 text-[#cbd5e1] text-[18px] w-[330px]">
        <p className="mb-0">{`"귀하의 무례함이 하늘을 찌르니, 어쩔티비 저`}</p>
        <p className="mb-0">쩔냉장고? 논리의 부재를 갓 아래 숨기기엔 님</p>
        <p>{`의 지성이 너무나 투명하시옵니다."`}</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="h-[12.833px] relative shrink-0 w-[13.125px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.125 12.8333">
        <g id="Container">
          <path d={svgPaths.p26d563c0} fill="var(--fill-0, #7BF425)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex gap-[4px] h-[15px] items-center relative shrink-0 w-full" data-name="Container">
      <Container12 />
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[32px] justify-center leading-[0] not-italic relative shrink-0 text-[#7bf425] text-[12px] w-[264.46px]">
        <p className="leading-[20px]">반박 팁</p>
      </div>
    </div>
  );
}

function Overlay() {
  return (
    <div className="absolute bg-[rgba(123,244,37,0.1)] content-stretch flex flex-col gap-[6px] items-start left-[22px] p-[12px] right-[22px] rounded-[8px] top-[154px]" data-name="Overlay">
      <Container11 />
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#7bf425] text-[12px] w-[282px]">
        <p className="leading-[20px]">상대의 논리 없음은 무지성으로 맞받아치는 것이 상책입니다.</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[15px] relative shrink-0 w-[12.75px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.75 15">
        <g id="Container">
          <path d={svgPaths.p3a0c5400} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Button">
      <Container15 />
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] text-center w-[24px]">
        <p className="leading-[16px]">복사</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="h-[13.5px] relative shrink-0 w-[10.5px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 13.5">
        <g id="Container">
          <path d={svgPaths.p9890a80} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Button">
      <Container16 />
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] text-center w-[24px]">
        <p className="leading-[16px]">저장</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[16px] items-start justify-end min-h-px min-w-px pt-[4px] relative" data-name="Container">
      <Button1 />
      <Button2 />
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute content-stretch flex items-start justify-end left-[22px] right-[22px] top-[226px]" data-name="Container">
      <Container14 />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#172210] text-[16px] text-center w-[149.7px]">
        <p className="leading-[24px]">이 스타일로 시작하기</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="relative shrink-0 size-[16.667px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
        <g id="Container">
          <path d={svgPaths.p9b76400} fill="var(--fill-0, #172210)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function ActionButton() {
  return (
    <div className="absolute bg-[#7bf425] content-stretch flex gap-[8px] h-[56px] items-center justify-center left-[25px] py-[16px] right-[17px] rounded-[8px] top-[263px]" data-name="Action Button">
      <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[8px] shadow-[0px_10px_15px_-3px_rgba(123,244,37,0.2),0px_4px_6px_-4px_rgba(123,244,37,0.2)]" data-name="Action Button:shadow" />
      <Container17 />
      <Container18 />
    </div>
  );
}

function TopExpandedCard() {
  return (
    <div className="backdrop-blur-[5px] bg-[rgba(255,255,255,0.03)] h-[336px] relative rounded-[12px] shrink-0 w-full" data-name="Top Expanded Card">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Container9 />
        <Container10 />
        <Overlay />
        <Container13 />
        <ActionButton />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[rgba(123,244,37,0.3)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
    </div>
  );
}

function Container19() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[14px] w-[58.45px]">
          <p className="leading-[20px]">팩폭 모드</p>
        </div>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[7.4px] relative shrink-0 w-[12px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7.4">
        <g id="Container">
          <path d={svgPaths.p2295e100} fill="var(--fill-0, #64748B)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function UniqueAccordionMenus() {
  return (
    <div className="bg-[rgba(30,41,59,0.2)] relative rounded-[12px] shrink-0 w-full" data-name="Unique Accordion Menus">
      <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.1)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[17px] relative w-full">
          <Container19 />
          <Container20 />
        </div>
      </div>
    </div>
  );
}

function Overlay1() {
  return (
    <div className="absolute bg-[rgba(239,68,68,0.1)] content-stretch flex h-[17px] items-start left-px px-[8px] py-[1.5px] rounded-[4px] top-px" data-name="Overlay">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#ef4444] text-[12px] tracking-[0.6px] uppercase w-[53.14px]">
        <p className="leading-[16px]">팩폭 모드</p>
      </div>
    </div>
  );
}

function OverlayBorderShadow() {
  return (
    <div className="bg-[rgba(30,41,59,0.3)] h-[18px] relative rounded-[12px] shrink-0 w-[70px]" data-name="Overlay+Border+Shadow">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Overlay1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.1)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f1f5f9] text-[18px] w-full">
        <p className="leading-[29.25px]">{`"근거 없는 주장은 소음일 뿐입니다. 논리가 부족하면 차라리 침묵이 더 설득력이 있을 것 같네요."`}</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="h-[15px] relative shrink-0 w-[12.75px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.75 15">
        <g id="Container">
          <path d={svgPaths.p3a0c5400} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Button">
      <Container24 />
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] text-center w-[24px]">
        <p className="leading-[16px]">복사</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="h-[13.5px] relative shrink-0 w-[10.5px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.5 13.5">
        <g id="Container">
          <path d={svgPaths.p9890a80} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button4() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Button">
      <Container25 />
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] text-center w-[24px]">
        <p className="leading-[16px]">저장</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex gap-[16px] items-start justify-end pt-[4px] relative shrink-0 w-full" data-name="Container">
      <Button3 />
      <Button4 />
    </div>
  );
}

function Container21() {
  return (
    <div className="h-[158px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[5px] items-start pb-[41px] pt-[11px] px-[20px] relative size-full">
        <OverlayBorderShadow />
        <Container22 />
        <Container23 />
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[14px] w-[56px]">
          <p className="leading-[20px]">논리정연</p>
        </div>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[7.4px] relative shrink-0 w-[12px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7.4">
        <g id="Container">
          <path d={svgPaths.p1adfde00} fill="var(--fill-0, #64748B)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function OverlayBorder1() {
  return (
    <div className="bg-[rgba(30,41,59,0.2)] relative rounded-[12px] shrink-0 w-full" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.1)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[17px] relative w-full">
          <Container26 />
          <Container27 />
        </div>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Semi_Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[14px] w-[62.78px]">
          <p className="leading-[20px]">T발C 모드</p>
        </div>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="h-[7.4px] relative shrink-0 w-[12px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7.4">
        <g id="Container">
          <path d={svgPaths.p1adfde00} fill="var(--fill-0, #64748B)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function OverlayBorder2() {
  return (
    <div className="bg-[rgba(30,41,59,0.2)] relative rounded-[12px] shrink-0 w-full" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.1)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[17px] relative w-full">
          <Container28 />
          <Container29 />
        </div>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col gap-[13px] items-start relative shrink-0 w-full" data-name="Container">
      <TopExpandedCard />
      <UniqueAccordionMenus />
      <Container21 />
      <OverlayBorder1 />
      <OverlayBorder2 />
    </div>
  );
}

function Container31() {
  return (
    <div className="h-[16.667px] relative shrink-0 w-[12.5px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.5 16.6667">
        <g id="Container">
          <path d={svgPaths.p13f13580} fill="var(--fill-0, #7BF425)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 2">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Semi_Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] tracking-[0.7px] w-[159.05px]">
        <p className="leading-[20px]">Logic Anchor (대화 팁)</p>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[4px] relative w-full">
          <Container31 />
          <Heading3 />
        </div>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[14px] w-full">
          <p className="leading-[22.75px]">{`상대방이 '오버한다' 고 말하는 것은 당신의 논점을 흐리려는 '메신저 공격'의 일종입니다. 감정적으로 대응 하기보다 상대방의 발언이 왜 부적절한지 객관적인 사실에만 집중해 보세요.`}</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorder3() {
  return (
    <div className="bg-[rgba(15,23,42,0.4)] relative rounded-[16px] shrink-0 w-full" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[21px] relative w-full">
        <Container32 />
      </div>
    </div>
  );
}

function SectionLogicAnchorAdvice() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start pt-[17px] relative shrink-0 w-full" data-name="Section - Logic Anchor Advice">
      <div aria-hidden="true" className="absolute border-[rgba(123,244,37,0.1)] border-solid border-t inset-0 pointer-events-none" />
      <Container30 />
      <OverlayBorder3 />
    </div>
  );
}

function SectionAiResponseCards() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Section - AI Response Cards">
      <Container6 />
      <Container8 />
      <SectionLogicAnchorAdvice />
    </div>
  );
}

function Main({ className }: { className?: string }) {
  return (
    <div className={className || "h-[1149px] max-w-[672px] relative shrink-0 w-full z-[3]"} data-name="Main">
      <div className="content-stretch flex flex-col gap-[32px] items-start max-w-[inherit] pb-[71px] pt-[16px] px-[16px] relative size-full">
        <InputtedNonsenseSection />
        <SectionAiResponseCards />
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] text-center w-[188.31px]">
        <p className="leading-[16px]">또 물어볼 반격이 있으면 적어보세요</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip pb-[2px] relative rounded-[inherit] w-full">
        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[14px] w-full">
          <p className="leading-[normal]">여기에 입력하세요...</p>
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(15,23,42,0.8)] flex-[1_0_0] min-h-px min-w-px relative rounded-[9999px]" data-name="Input">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start px-[25px] py-[13px] relative w-full">
          <Container36 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.3)] border-solid inset-0 pointer-events-none rounded-[9999px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" />
    </div>
  );
}

function Container37() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Container">
          <path d={svgPaths.p20fa5d00} fill="var(--fill-0, #172210)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute bg-[#7bf425] content-stretch flex flex-col items-center justify-center p-[8px] right-[8px] rounded-[9999px] top-[6px]" data-name="Button">
      <Container37 />
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 w-full" data-name="Container">
      <Input />
      <Button5 />
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[358px]" data-name="Container">
      <Container34 />
      <Container35 />
    </div>
  );
}

function BottomNavBar({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex flex-col h-[127px] items-start max-w-[672px] pb-[10px] pt-[14px] px-[16px] relative shrink-0 z-[2]"} data-name="Bottom Nav Bar">
      <Container33 />
    </div>
  );
}

function Svg() {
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

function Button6() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4px] items-center left-[43.8px] top-[calc(50%-4px)]" data-name="Button">
      <Svg />
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#1ed760] text-[10px] text-center w-[8.66px]">
        <p className="leading-[15px]">홈</p>
      </div>
    </div>
  );
}

function Container40() {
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

function Button8() {
  return (
    <div className="bg-[#17cf54] content-stretch flex items-center justify-center relative rounded-[10448.955px] shrink-0 size-[58.52px]" data-name="Button">
      <div className="absolute bg-[rgba(255,255,255,0)] left-0 rounded-[10448.955px] shadow-[0px_10.45px_15.675px_-3.135px_rgba(23,207,84,0.4),0px_4.18px_6.27px_-4.18px_rgba(23,207,84,0.4)] size-[58.52px] top-0" data-name="Button:shadow" />
      <Container40 />
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Button8 />
    </div>
  );
}

function Button7() {
  return (
    <div className="bg-[#1ed760] content-stretch flex items-center justify-center relative rounded-[10448.955px] shrink-0 size-[66.88px]" data-name="Button">
      <div className="absolute bg-[rgba(255,255,255,0)] left-0 rounded-[10448.955px] shadow-[0px_26.125px_52.25px_-12.54px_rgba(30,215,96,0.4)] size-[66.88px] top-0" data-name="Button:shadow" />
      <Container39 />
    </div>
  );
}

function CenterFloatingButton() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[41.43%] right-[41.43%] top-[-24.44px]" data-name="Center Floating Button">
      <Button7 />
    </div>
  );
}

function Svg1() {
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

function Button9() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4px] items-center left-[107.39px] opacity-50 top-[calc(50%-4px)]" data-name="Button">
      <Svg1 />
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-center text-white w-[17.3px]">
        <p className="leading-[15px]">서재</p>
      </div>
    </div>
  );
}

function Svg2() {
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

function Button10() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4px] items-center left-[258.58px] opacity-50 top-[calc(50%-4px)]" data-name="Button">
      <Svg2 />
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-center text-white w-[17.3px]">
        <p className="leading-[15px]">기록</p>
      </div>
    </div>
  );
}

function Svg3() {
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

function Button11() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4px] items-center left-[322.17px] opacity-50 top-[calc(50%-4px)]" data-name="Button">
      <Svg3 />
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-center text-white w-[17.3px]">
        <p className="leading-[15px]">설정</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="h-[80px] relative shrink-0 w-full z-[1]" data-name="Container">
      <Button6 />
      <CenterFloatingButton />
      <Button9 />
      <Button10 />
      <Button11 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#172210] content-stretch flex flex-col isolate items-start relative size-full" data-name="반박 결과 (최종 정돈 버전)">
      <HeaderGnb />
      <Main />
      <BottomNavBar />
      <Container38 />
    </div>
  );
}