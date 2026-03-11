import svgPaths from "./svg-22zxg59o2x";
import imgBackground from "figma:asset/80af0d1a0774efa1cf5e3476446ebe6a18ec8c41.png";
import imgImage from "figma:asset/e3557472a977dcde942346ee4eb3f18258a08b11.png";
import imgImage1 from "figma:asset/9f5cf9fac11ec5119371476df51897d46950cd82.png";
import imgImage2 from "figma:asset/fd689d90a78e7bebdf4f8ad29c6a60d952122795.png";
import imgAb6AXuC4C6Rt996LbCIw5OYaCRjVl2RuQuWz9FTazOg1RGbvkpUIjRc5Tthv0Q8Jp0F9QdXYlxV96EmCJa4Db8XhdPasgLeMo0RauHv4FODz4Njar83MEoQYqiyhfC71Y7FZnzFacvnVNuT36NhQqSbDaXNqgnstfZgrRaDcBb3Tog9Nh55XOjPv5YfdcqxYwJkZeMq689MNeCyydw6Ynme48OxGqElwf0P5EeL42OgG6OixhHp0D9M3PlzR6IUepUgUoeqZ2Yjo0 from "figma:asset/44e9cf78ca73cfb14b0623d979b1d369f9eaee1f.png";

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

function Container() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Container1 />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative w-full">
        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[23px] justify-center leading-[0] not-italic relative shrink-0 text-[#f1f5f9] text-[18px] text-center tracking-[-0.45px] w-[108.06px]">
          <p className="leading-[22.5px]">달변가의 서재</p>
        </div>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p8a35e00} fill="var(--fill-0, #F1F5F9)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="Button">
      <Container3 />
    </div>
  );
}

function Container2() {
  return (
    <div className="relative shrink-0 w-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end relative w-full">
        <Button />
      </div>
    </div>
  );
}

function TopNavigationBar() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(23,34,16,0.8)] relative shrink-0 w-full z-[3]" data-name="Top Navigation Bar">
      <div aria-hidden="true" className="absolute border-[rgba(123,244,37,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[17px] pt-[16px] px-[16px] relative w-full">
          <Container />
          <Heading />
          <Container2 />
        </div>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="absolute bg-[#7bf425] content-stretch flex items-start left-0 px-[8px] py-[4px] rounded-[4px] top-0" data-name="Background">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] relative shrink-0 text-[#172210] text-[10px] tracking-[0.5px] uppercase w-[121.2px]">
        <p className="leading-[15px]">Recommended Style</p>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[31px]" data-name="Heading 3">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[32px] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-white w-[124.28px]">
        <p className="leading-[32px]">철벽 정치인</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[63px]" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(123,244,37,0.9)] w-[130.86px]">
        <p className="leading-[20px]">빈틈없는 방어와 역공</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute bottom-[16px] h-[83px] left-[16px] w-[137.2px]" data-name="Container">
      <Background1 />
      <Heading1 />
      <Container5 />
    </div>
  );
}

function Background() {
  return (
    <div className="h-[256px] relative shrink-0 w-full" data-name="Background">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[139.06%] left-0 max-w-none top-[-19.53%] w-full" src={imgBackground} />
      </div>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="absolute bg-gradient-to-t from-[rgba(23,34,16,0.9)] inset-0 to-[rgba(23,34,16,0)]" data-name="Gradient" />
        <Container4 />
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[26px] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
          <p className="mb-0">{`"질문의 의도가 무엇입니까? 본질을 흐리`}</p>
          <p>{`지 마십시오."`}</p>
        </div>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] w-full">
          <p className="leading-[16px]">— 명언 섹션</p>
        </div>
      </div>
    </div>
  );
}

function QuoteSection() {
  return (
    <div className="relative shrink-0 w-full" data-name="Quote Section">
      <div aria-hidden="true" className="absolute border-[rgba(123,244,37,0.4)] border-l-2 border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col gap-[4px] items-start pl-[26px] relative w-full">
        <Container7 />
        <Container8 />
        <div className="-translate-y-1/2 absolute flex h-[18px] items-center justify-center left-[-7px] top-[4px] w-[13.508px]" style={{ "--transform-inner-width": "1200", "--transform-inner-height": "19" } as React.CSSProperties}>
          <div className="flex-none scale-x-75 scale-y-75">
            <div className="flex flex-col font-['Material_Symbols_Outlined:Thin',sans-serif] h-[24px] justify-center leading-[0] not-italic opacity-50 relative text-[#7bf425] text-[24px] w-[18.01px]">
              <p className="leading-[24px]">format_quote</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[11.667px] relative shrink-0 w-[8.75px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.75 11.6667">
        <g id="Container">
          <path d={svgPaths.p1645fa00} fill="var(--fill-0, #7BF425)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#7bf425] text-[14px] tracking-[-0.35px] w-[26.33px]">
        <p className="leading-[20px]">Tips</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative w-full">
        <Container10 />
        <Container11 />
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[21px] not-italic relative shrink-0 text-[#e2e8f0] text-[14px] w-full">
          <p className="mb-0">상대방의 전제를 부정하고 프레임을 전환하세</p>
          <p>요. 논점 이탈을 지적하는 것이 핵심입니다.</p>
        </div>
      </div>
    </div>
  );
}

function TipsBox() {
  return (
    <div className="bg-[rgba(123,244,37,0.1)] relative rounded-[8px] shrink-0 w-full" data-name="Tips Box">
      <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col gap-[8px] items-start p-[17px] relative w-full">
        <Container9 />
        <Container12 />
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start p-[20px] relative w-full">
        <QuoteSection />
        <TipsBox />
      </div>
    </div>
  );
}

function ExpandedHeroCard() {
  return (
    <div className="bg-[rgba(123,244,37,0.05)] relative rounded-[12px] shrink-0 w-[358px]" data-name="Expanded Hero Card">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] w-full">
        <Background />
        <Container6 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.2)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Heading2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="content-stretch flex flex-col items-start px-[4px] relative w-full">
        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f1f5f9] text-[18px] w-full">
          <p className="leading-[28px]">다른 스타일 탐색</p>
        </div>
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f1f5f9] text-[14px] w-full">
        <p className="leading-[20px]">날카로운 아나운서</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-full">
        <p className="leading-[16px]">정확한 딕션과 팩트 중심 공격</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Heading3 />
        <Container15 />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="h-[12px] relative shrink-0 w-[7.4px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.4 12">
        <g id="Container">
          <path d={svgPaths.p28c84800} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function StyleItem() {
  return (
    <div className="bg-[rgba(123,244,37,0.05)] relative rounded-[8px] shrink-0 w-full" data-name="Style Item 1">
      <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[13px] relative w-full">
          <div className="relative rounded-[4px] shrink-0 size-[48px]" data-name="Image">
            <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none rounded-[4px]">
              <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgImage} />
            </div>
          </div>
          <Container14 />
          <Container16 />
        </div>
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f1f5f9] text-[14px] w-full">
        <p className="leading-[20px]">위트 있는 코미디언</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-full">
        <p className="leading-[16px]">풍자와 해학으로 분위기 주도</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Heading4 />
        <Container18 />
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[12px] relative shrink-0 w-[7.4px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.4 12">
        <g id="Container">
          <path d={svgPaths.p28c84800} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function StyleItem1() {
  return (
    <div className="bg-[rgba(123,244,37,0.05)] relative rounded-[8px] shrink-0 w-full" data-name="Style Item 2">
      <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[13px] relative w-full">
          <div className="relative rounded-[4px] shrink-0 size-[48px]" data-name="Image">
            <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none rounded-[4px]">
              <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgImage1} />
            </div>
          </div>
          <Container17 />
          <Container19 />
        </div>
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f1f5f9] text-[14px] w-full">
        <p className="leading-[20px]">심오한 철학자</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-full">
        <p className="leading-[16px]">본질을 꿰뚫는 질문의 힘</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <Heading5 />
        <Container21 />
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="h-[12px] relative shrink-0 w-[7.4px]" data-name="Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.4 12">
        <g id="Container">
          <path d={svgPaths.p28c84800} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function StyleItem2() {
  return (
    <div className="bg-[rgba(123,244,37,0.05)] relative rounded-[8px] shrink-0 w-full" data-name="Style Item 3">
      <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[13px] relative w-full">
          <div className="relative rounded-[4px] shrink-0 size-[48px]" data-name="Image">
            <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none rounded-[4px]">
              <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgImage2} />
            </div>
          </div>
          <Container20 />
          <Container22 />
        </div>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Container">
      <StyleItem />
      <StyleItem1 />
      <StyleItem2 />
    </div>
  );
}

function SectionCollapsedStylesList() {
  return (
    <div className="relative shrink-0 w-full" data-name="Section - Collapsed Styles List">
      <div className="content-stretch flex flex-col gap-[16px] items-start px-[16px] py-[8px] relative w-full">
        <Heading2 />
        <Container13 />
      </div>
    </div>
  );
}

function Ab6AXuC4C6Rt996LbCIw5OYaCRjVl2RuQuWz9FTazOg1RGbvkpUIjRc5Tthv0Q8Jp0F9QdXYlxV96EmCJa4Db8XhdPasgLeMo0RauHv4FODz4Njar83MEoQYqiyhfC71Y7FZnzFacvnVNuT36NhQqSbDaXNqgnstfZgrRaDcBb3Tog9Nh55XOjPv5YfdcqxYwJkZeMq689MNeCyydw6Ynme48OxGqElwf0P5EeL42OgG6OixhHp0D9M3PlzR6IUepUgUoeqZ2Yjo() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[9999px] w-full" data-name="AB6AXuC4-C6RT996LbCIw5oYaCRjVL2RUQuWZ9fTazOG1rGbvkpUIjRC5TTHV0Q8jp0f9qdXYlx-v96EmCJa4db8XhdPasgLEMo0RauHV4F-ODz-4njar83MEoQYqiyhfC71Y7F-ZnzFacvnVNuT36NhQqSbDA_xNqgnstfZGRRaDCBb3tog9nh55xOjPV5yfdcqxYwJkZeMq689MNeCYYDW6Ynme48OxGQElwf0P5Ee_L42ogG6OixhHP0D9m3plzR6IUepUGUoeqZ2Yjo0">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none rounded-[9999px]">
        <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgAb6AXuC4C6Rt996LbCIw5OYaCRjVl2RuQuWz9FTazOg1RGbvkpUIjRc5Tthv0Q8Jp0F9QdXYlxV96EmCJa4Db8XhdPasgLeMo0RauHv4FODz4Njar83MEoQYqiyhfC71Y7FZnzFacvnVNuT36NhQqSbDaXNqgnstfZgrRaDcBb3Tog9Nh55XOjPv5YfdcqxYwJkZeMq689MNeCyydw6Ynme48OxGqElwf0P5EeL42OgG6OixhHp0D9M3PlzR6IUepUgUoeqZ2Yjo0} />
      </div>
    </div>
  );
}

function Border() {
  return (
    <div className="relative rounded-[9999px] shrink-0 size-[48px]" data-name="Border">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-[4px] relative rounded-[inherit] size-full">
        <Ab6AXuC4C6Rt996LbCIw5OYaCRjVl2RuQuWz9FTazOg1RGbvkpUIjRc5Tthv0Q8Jp0F9QdXYlxV96EmCJa4Db8XhdPasgLeMo0RauHv4FODz4Njar83MEoQYqiyhfC71Y7FZnzFacvnVNuT36NhQqSbDaXNqgnstfZgrRaDcBb3Tog9Nh55XOjPv5YfdcqxYwJkZeMq689MNeCyydw6Ynme48OxGqElwf0P5EeL42OgG6OixhHp0D9M3PlzR6IUepUgUoeqZ2Yjo />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#7bf425] border-solid inset-0 pointer-events-none rounded-[9999px]" />
    </div>
  );
}

function Heading6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#7bf425] text-[14px] w-[86.5px]">
        <p className="leading-[20px]">달변가의 조언</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular','Noto_Sans_KR:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[12px] w-[134.03px]">
        <p className="leading-[16px]">논리 앵커 (Logic Anchor)</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[134.03px]" data-name="Container">
      <Heading6 />
      <Container25 />
    </div>
  );
}

function Container23() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative w-full">
        <Border />
        <Container24 />
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[22.75px] not-italic relative shrink-0 text-[#e2e8f0] text-[14px] w-full">
          <p className="mb-0">{`"상대의 감정에 휘말리지 마세요. 무례함은 당신의`}</p>
          <p className="mb-0">잘못이 아닙니다. 여유 있는 태도가 가장 강력한 반</p>
          <p>{`박입니다."`}</p>
        </div>
      </div>
    </div>
  );
}

function OratorsAdviceSection() {
  return (
    <div className="bg-[rgba(123,244,37,0.05)] content-stretch flex flex-col gap-[15.25px] items-start pb-[22px] pt-[33px] px-[22px] relative rounded-[12px] shrink-0 w-[358px]" data-name="Orator's Advice Section">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(123,244,37,0.3)] border-dashed inset-0 pointer-events-none rounded-[12px]" />
      <Container23 />
      <Container26 />
    </div>
  );
}

function MainContentArea() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center overflow-clip pb-[95.75px] pt-[16px] relative shrink-0 w-full z-[2]" data-name="Main Content Area">
      <ExpandedHeroCard />
      <SectionCollapsedStylesList />
      <OratorsAdviceSection />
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

function Button1() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4px] items-center left-[43.8px] top-[calc(50%-4px)]" data-name="Button">
      <Svg />
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#1ed760] text-[10px] text-center w-[8.66px]">
        <p className="leading-[15px]">홈</p>
      </div>
    </div>
  );
}

function Container29() {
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

function Button3() {
  return (
    <div className="bg-[#17cf54] content-stretch flex items-center justify-center relative rounded-[10448.955px] shrink-0 size-[58.52px]" data-name="Button">
      <div className="absolute bg-[rgba(255,255,255,0)] left-0 rounded-[10448.955px] shadow-[0px_10.45px_15.675px_-3.135px_rgba(23,207,84,0.4),0px_4.18px_6.27px_-4.18px_rgba(23,207,84,0.4)] size-[58.52px] top-0" data-name="Button:shadow" />
      <Container29 />
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Button3 />
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#1ed760] content-stretch flex items-center justify-center relative rounded-[10448.955px] shrink-0 size-[66.88px]" data-name="Button">
      <div className="absolute bg-[rgba(255,255,255,0)] left-0 rounded-[10448.955px] shadow-[0px_26.125px_52.25px_-12.54px_rgba(30,215,96,0.4)] size-[66.88px] top-0" data-name="Button:shadow" />
      <Container28 />
    </div>
  );
}

function CenterFloatingButton() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[41.43%] right-[41.43%] top-[-24.44px]" data-name="Center Floating Button">
      <Button2 />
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

function Button4() {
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

function Button5() {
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

function Button6() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[4px] items-center left-[322.17px] opacity-50 top-[calc(50%-4px)]" data-name="Button">
      <Svg3 />
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-center text-white w-[17.3px]">
        <p className="leading-[15px]">설정</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[80px] relative shrink-0 w-full z-[1]" data-name="Container">
      <Button1 />
      <CenterFloatingButton />
      <Button4 />
      <Button5 />
      <Button6 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#172210] content-stretch flex flex-col isolate items-start relative size-full" data-name="달변가의 서재">
      <TopNavigationBar />
      <MainContentArea />
      <Container27 />
    </div>
  );
}