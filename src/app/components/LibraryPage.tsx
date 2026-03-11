import { useState } from 'react';
import { useNavigate } from 'react-router';
import svgPaths from '../../imports/svg-22zxg59o2x';
import originalSvgPaths from '../../imports/svg-b8t03szcqy';
import imgBackground from 'figma:asset/80af0d1a0774efa1cf5e3476446ebe6a18ec8c41.png';
import imgImage from 'figma:asset/e3557472a977dcde942346ee4eb3f18258a08b11.png';
import imgImage1 from 'figma:asset/9f5cf9fac11ec5119371476df51897d46950cd82.png';
import imgImage2 from 'figma:asset/fd689d90a78e7bebdf4f8ad29c6a60d952122795.png';
import imgProfile from 'figma:asset/44e9cf78ca73cfb14b0623d979b1d369f9eaee1f.png';

// Top Navigation Bar
function TopNavigationBar({ onBack, onSearch }: { onBack: () => void; onSearch: () => void }) {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(23,34,16,0.8)] relative shrink-0 w-full z-[3]">
      <div aria-hidden="true" className="absolute border-[rgba(123,244,37,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[17px] pt-[16px] px-[16px] relative w-full">
          <button onClick={onBack} className="relative shrink-0 size-[40px] hover:opacity-80 transition-opacity">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
              <div className="relative shrink-0 size-[16px]">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                  <path d={svgPaths.p300a1100} fill="#F1F5F9" />
                </svg>
              </div>
            </div>
          </button>
          <div className="flex-[1_0_0] min-h-px min-w-px relative">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative w-full">
              <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[23px] justify-center leading-[0] not-italic relative shrink-0 text-[#f1f5f9] text-[18px] text-center tracking-[-0.45px]">
                <p className="leading-[22.5px]">달변가의 서재</p>
              </div>
            </div>
          </div>
          <button onClick={onSearch} className="relative shrink-0 w-[40px] hover:opacity-80 transition-opacity">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-end relative w-full">
              <div className="content-stretch flex items-center justify-center relative shrink-0">
                <div className="relative shrink-0 size-[18px]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p8a35e00} fill="#F1F5F9" />
                  </svg>
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

// Expanded Hero Card
function ExpandedHeroCard({ onClick }: { onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="bg-[rgba(123,244,37,0.05)] relative rounded-[12px] shrink-0 w-[400px] hover:bg-[rgba(123,244,37,0.08)] transition-colors"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] w-full">
        <div className="h-[256px] relative shrink-0 w-full">
          <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none rounded-t-[12px]">
            <img alt="" className="absolute h-[139.06%] left-0 max-w-none top-[-19.53%] w-full object-cover" src={imgBackground} />
          </div>
          <div className="absolute inset-0">
            <div className="absolute bg-gradient-to-t from-[rgba(23,34,16,0.95)] via-[rgba(23,34,16,0.7)] inset-0 to-[rgba(23,34,16,0)]" />
            <div className="absolute bottom-[16px] left-[16px] right-[16px] flex flex-col gap-[8px]">
              <div className="relative w-fit">
                <div className="bg-[#7bf425] content-stretch flex items-start px-[8px] py-[4px] rounded-[4px]">
                  <div className="flex flex-col font-['Plus_Jakarta_Sans',sans-serif] font-bold h-[15px] justify-center leading-[15px] not-italic relative shrink-0 text-[#172210] text-[10px] tracking-[0.5px] uppercase">
                    <p>Recommended Style</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0">
                <div className="flex flex-col font-['Pretendard',sans-serif] font-medium h-[32px] justify-center leading-[32px] not-italic relative shrink-0 text-[24px] text-white">
                  <p>철벽 정치인</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0">
                <div className="flex flex-col font-['Pretendard',sans-serif] font-medium h-[20px] justify-center leading-[20px] not-italic relative shrink-0 text-[14px] text-[rgba(123,244,37,0.9)]">
                  <p>빈틈없는 방어와 역공</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="relative shrink-0 w-full">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start p-[20px] relative w-full">
            <div className="relative shrink-0 w-full">
              <div aria-hidden="true" className="absolute border-[rgba(123,244,37,0.4)] border-l-2 border-solid inset-0 pointer-events-none" />
              <div className="content-stretch flex flex-col gap-[4px] items-start pl-[26px] relative w-full">
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
                    <div className="flex flex-col font-['Pretendard',sans-serif] font-medium justify-center leading-[28px] not-italic relative shrink-0 text-[#cbd5e1] text-[18px] w-full">
                      <p className="mb-0">"질문의 의도가 무엇입니까?"</p>
                      <p>본질을 흐리지 마십시오.</p>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
                    <div className="flex flex-col font-['Pretendard',sans-serif] font-medium justify-center leading-[16px] not-italic relative shrink-0 text-[#64748b] text-[12px] w-full">
                      <p>— 명언 섹션</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-[rgba(123,244,37,0.1)] relative rounded-[8px] shrink-0 w-full">
              <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
              <div className="content-stretch flex flex-col gap-[8px] items-start p-[17px] relative w-full">
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative w-full">
                    <div className="h-[11.667px] relative shrink-0 w-[8.75px]">
                      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.75 11.6667">
                        <path d={svgPaths.p1645fa00} fill="#7BF425" />
                      </svg>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0">
                      <div className="flex flex-col font-['Plus_Jakarta_Sans',sans-serif] font-bold h-[20px] justify-center leading-[20px] relative shrink-0 text-[#7bf425] text-[14px] tracking-[-0.35px]">
                        <p>Tips</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="relative shrink-0 w-full">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
                    <div className="flex flex-col font-['Pretendard',sans-serif] font-medium justify-center leading-[21px] not-italic relative shrink-0 text-[#e2e8f0] text-[14px] w-full">
                      <p>상대방의 전제를 부정하고 프레임을 전환하세요. 논점 이탈을 지적하는 것이 핵심입니다.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                alert('철벽정치인과 대화 시작하기');
              }}
              className="bg-[#1ed760] relative rounded-[8px] shrink-0 w-full hover:bg-[#1bc754] transition-colors"
            >
              <div className="content-stretch flex items-center justify-center px-[16px] py-[14px] relative w-full">
                <div className="flex flex-col font-['Pretendard',sans-serif] font-semibold h-[22px] justify-center leading-[22px] not-italic relative shrink-0 text-[#0a0d0c] text-[16px]">
                  <p>철벽정치인과 입담 대화하기</p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.2)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" />
    </button>
  );
}

// Style Item Component
function StyleItem({ 
  image, 
  title, 
  description,
  onClick 
}: { 
  image: string; 
  title: string; 
  description: string;
  onClick: () => void;
}) {
  return (
    <button 
      onClick={onClick}
      className="bg-[rgba(123,244,37,0.05)] relative rounded-[8px] shrink-0 w-full hover:bg-[rgba(123,244,37,0.08)] transition-colors"
    >
      <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.1)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[13px] relative w-full">
          <div className="relative rounded-[4px] shrink-0 size-[48px]">
            <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none rounded-[4px]">
              <img alt="" className="absolute left-0 max-w-none size-full top-0" src={image} />
            </div>
          </div>
          <div className="flex-[1_0_0] min-h-px min-w-px relative">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f1f5f9] text-[14px] w-full">
                  <p className="leading-[20px]">{title}</p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-full">
                  <p className="leading-[16px]">{description}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="h-[12px] relative shrink-0 w-[7.4px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.4 12">
              <path d={svgPaths.p28c84800} fill="#94A3B8" />
            </svg>
          </div>
        </div>
      </div>
    </button>
  );
}

// Collapsed Styles List Section
function SectionCollapsedStylesList({ onStyleClick }: { onStyleClick: (style: string) => void }) {
  const styles = [
    { id: 'announcer', image: imgImage, title: '날카로운 아나운서', description: '정확한 딕션과 팩트 중심 공격' },
    { id: 'comedian', image: imgImage1, title: '위트 있는 코미디언', description: '풍자와 해학으로 분위기 주도' },
    { id: 'philosopher', image: imgImage2, title: '심오한 철학자', description: '본질을 꿰뚫는 질문의 힘' }
  ];

  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[16px] items-start px-[24px] py-[8px] relative w-full">
        <div className="relative shrink-0 w-full">
          <div className="content-stretch flex flex-col items-start px-[4px] relative w-full">
            <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f1f5f9] text-[18px] w-full">
              <p className="leading-[28px]">다른 스타일 탐색</p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
          {styles.map((style) => (
            <StyleItem
              key={style.id}
              image={style.image}
              title={style.title}
              description={style.description}
              onClick={() => onStyleClick(style.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Orator's Advice Section
function OratorsAdviceSection() {
  return (
    <div className="bg-[rgba(123,244,37,0.05)] content-stretch flex flex-col gap-[15.25px] items-start pb-[22px] pt-[33px] px-[22px] relative rounded-[12px] shrink-0 w-[400px]">
      <div aria-hidden="true" className="absolute border-2 border-[rgba(123,244,37,0.3)] border-dashed inset-0 pointer-events-none rounded-[12px]" />
      <div className="relative shrink-0 w-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative w-full">
          <div className="relative rounded-[9999px] shrink-0 size-[48px]">
            <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-[4px] relative rounded-[inherit] size-full">
              <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[9999px] w-full">
                <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none rounded-[9999px]">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgProfile} />
                </div>
              </div>
            </div>
            <div aria-hidden="true" className="absolute border-2 border-[#7bf425] border-solid inset-0 pointer-events-none rounded-[9999px]" />
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <div className="flex flex-col font-['Pretendard',sans-serif] font-medium h-[20px] justify-center leading-[20px] not-italic relative shrink-0 text-[#7bf425] text-[14px]">
                <p>달변가의 조언</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <div className="flex flex-col font-['Plus_Jakarta_Sans',sans-serif] font-normal h-[16px] justify-center leading-[16px] relative shrink-0 text-[#94a3b8] text-[12px]">
                <p>논리 앵커 (Logic Anchor)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative shrink-0 w-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
          <div className="flex flex-col font-['Pretendard',sans-serif] font-medium justify-center leading-[22.75px] not-italic relative shrink-0 text-[#e2e8f0] text-[14px] w-full">
            <p>"상대의 감정에 휘말리지 마세요. 무례함은 당신의 잘못이 아닙니다. 여유 있는 태도가 가장 강력한 반박입니다."</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Bottom Navigation
function BottomNavigation({ activeTab, onTabChange }: { activeTab: string; onTabChange: (tab: string) => void }) {
  return (
    <div className="h-[80px] relative shrink-0 w-full z-[1]">
      <div className="grid grid-cols-5 gap-0 px-[24px] relative size-full">
        <button 
          onClick={() => onTabChange('home')}
          className="content-stretch flex flex-col gap-[4px] items-center justify-center hover:opacity-80 transition-opacity"
        >
          <div className="relative shrink-0 size-[24px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.p42a6600} stroke={activeTab === 'home' ? '#1ED760' : 'white'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
          <div className={`flex flex-col font-['Pretendard:Regular',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-center ${activeTab === 'home' ? 'text-[#1ed760]' : 'text-white opacity-50'}`}>
            <p className="leading-[15px]">홈</p>
          </div>
        </button>
        
        <button 
          onClick={() => onTabChange('library')}
          className="content-stretch flex flex-col gap-[4px] items-center justify-center hover:opacity-80 transition-opacity"
        >
          <div className="relative shrink-0 size-[24px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.p9177460} stroke={activeTab === 'library' ? '#1ED760' : 'white'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
          <div className={`flex flex-col font-['Pretendard:Regular',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-center ${activeTab === 'library' ? 'text-[#1ed760]' : 'text-white opacity-50'}`}>
            <p className="leading-[15px]">서재</p>
          </div>
        </button>
        
        <div className="relative flex items-center justify-center">
          <div className="absolute content-stretch flex flex-col items-center left-1/2 -translate-x-1/2 top-[-24.44px]">
            <button className="bg-[#1ed760] content-stretch flex items-center justify-center relative rounded-[10448.955px] shrink-0 size-[66.88px] hover:bg-[#1bc754] transition-colors">
              <div className="absolute bg-[rgba(255,255,255,0)] left-0 rounded-[10448.955px] shadow-[0px_26.125px_52.25px_-12.54px_rgba(30,215,96,0.4)] size-[66.88px] top-0" />
              <div className="bg-[#17cf54] content-stretch flex items-center justify-center relative rounded-[10448.955px] shrink-0 size-[58.52px]">
                <div className="absolute bg-[rgba(255,255,255,0)] left-0 rounded-[10448.955px] shadow-[0px_10.45px_15.675px_-3.135px_rgba(23,207,84,0.4),0px_4.18px_6.27px_-4.18px_rgba(23,207,84,0.4)] size-[58.52px] top-0" />
                <div className="h-[26.125px] relative shrink-0 w-[20.9px]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.9 26.125">
                    <path d={svgPaths.p17359280} fill="white" />
                  </svg>
                </div>
              </div>
            </button>
          </div>
        </div>
        
        <button 
          onClick={() => onTabChange('history')}
          className="content-stretch flex flex-col gap-[4px] items-center justify-center hover:opacity-80 transition-opacity"
        >
          <div className="relative shrink-0 size-[24px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.pb12b480} stroke={activeTab === 'history' ? '#1ED760' : 'white'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
          <div className={`flex flex-col font-['Pretendard:Regular',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-center ${activeTab === 'history' ? 'text-[#1ed760]' : 'text-white opacity-50'}`}>
            <p className="leading-[15px]">기록</p>
          </div>
        </button>
        
        <button 
          onClick={() => onTabChange('settings')}
          className="content-stretch flex flex-col gap-[4px] items-center justify-center hover:opacity-80 transition-opacity"
        >
          <div className="relative shrink-0 size-[24px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.p1b1900c0} stroke={activeTab === 'settings' ? '#1ED760' : 'white'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              <path d={svgPaths.p22be0800} stroke={activeTab === 'settings' ? '#1ED760' : 'white'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
          <div className={`flex flex-col font-['Pretendard:Regular',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-center ${activeTab === 'settings' ? 'text-[#1ed760]' : 'text-white opacity-50'}`}>
            <p className="leading-[15px]">설정</p>
          </div>
        </button>
      </div>
    </div>
  );
}

export default function LibraryPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('library');

  const handleBack = () => {
    navigate('/');
  };

  const handleSearch = () => {
    alert('검색 기능');
  };

  const handleHeroClick = () => {
    // Navigate to detailed view for this style
    alert('철벽 정치인 스타일 상세 보기');
  };

  const handleStyleClick = (styleId: string) => {
    alert(`${styleId} 스타일 상세 보기`);
  };

  const handleTabChange = (tab: string) => {
    if (tab === 'home') {
      navigate('/');
    } else {
      setActiveTab(tab);
    }
  };

  return (
    <div className="size-full flex items-start justify-center bg-[#000] overflow-auto">
      <div className="bg-[#172210] content-stretch flex flex-col isolate items-start relative w-full max-w-[448px] min-h-screen" style={{ transform: 'scale(0.8)', transformOrigin: 'top center' }}>
        <TopNavigationBar onBack={handleBack} onSearch={handleSearch} />
        
        <div className="content-stretch flex flex-col gap-[16px] items-center overflow-clip pb-[140px] pt-[16px] relative shrink-0 w-full z-[2]">
          <ExpandedHeroCard onClick={handleHeroClick} />
          <SectionCollapsedStylesList onStyleClick={handleStyleClick} />
          <OratorsAdviceSection />
        </div>
        
        <div className="fixed bg-[#0a0d0c] bottom-0 content-stretch flex flex-col items-start left-0 max-w-[448px] pt-px right-0 z-[5]">
          <div aria-hidden="true" className="absolute border-[#1d2320] border-solid border-t inset-0 pointer-events-none" />
          <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />
        </div>
      </div>
    </div>
  );
}