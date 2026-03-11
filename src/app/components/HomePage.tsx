import { useState } from 'react';
import { useNavigate } from 'react-router';
import svgPaths from '../../imports/svg-b8t03szcqy';

// SVG Components
function MenuSvg() {
  return (
    <div className="relative shrink-0 size-[24px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g>
          <path d="M4 6H20M4 12H20M4 18H20" stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function CheckSvg() {
  return (
    <div className="relative shrink-0 size-[12px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g>
          <path d={svgPaths.p16063f00} stroke="#1ED760" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function ImageUploadSvg() {
  return (
    <div className="relative shrink-0 size-[20px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g>
          <path d={svgPaths.p34dd7180} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          <path d={svgPaths.p30f2c000} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function ThunderSvg() {
  return (
    <div className="relative shrink-0 size-[20px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g>
          <path clipRule="evenodd" d={svgPaths.p384c1080} fill="black" fillRule="evenodd" />
        </g>
      </svg>
    </div>
  );
}

function CheckIconSvg() {
  return (
    <div className="absolute left-[8px] size-[16px] top-[8px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g>
          <path clipRule="evenodd" d={svgPaths.p1d6d0f80} fill="#1ED760" fillRule="evenodd" />
        </g>
      </svg>
    </div>
  );
}

function CheckIconGraySvg() {
  return (
    <div className="absolute left-[8px] size-[16px] top-[8px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g>
          <path clipRule="evenodd" d={svgPaths.p1d6d0f80} fill="#585858" fillRule="evenodd" />
        </g>
      </svg>
    </div>
  );
}

// Header Component
function Header({ onMenuClick }: { onMenuClick: () => void }) {
  return (
    <div className="relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#1d2320] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[17px] pl-[24px] pr-[24.02px] pt-[16px] relative w-full">
          <button onClick={onMenuClick} className="relative shrink-0 hover:opacity-80 transition-opacity">
            <MenuSvg />
          </button>
          <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#1ed760] text-[20px] tracking-[-0.5px] w-[104.83px]">
            <p className="leading-[28px]">사이다 반박기</p>
          </div>
          <div className="shrink-0 size-[28px]" />
        </div>
      </div>
    </div>
  );
}

// Hero Section
function HeroSection() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[4px] items-start pb-[32px] pt-[40px] px-[24px] relative w-full">
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
          <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[rgba(23,207,84,0.8)] text-[14px] text-center tracking-[-0.35px] w-[169.45px]">
            <p className="leading-[20px]">참으면 병 되고, 말면 갑분 싸?</p>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
          <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#1ed760] text-[14px] text-center">
            <p className="leading-[20px]">AI가 시원하게 논리로 반박 폭격해드립니다</p>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-center pb-[0.75px] pt-[12px] relative shrink-0 w-full">
          <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[75px] justify-center leading-[35px] not-italic relative shrink-0 text-[#f1f5f2] text-[32px] text-center w-[210px]">
            <p className="mb-0">상대방의 망언을</p>
            <p>입력하세요</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Input Section
function InputSection({
  text,
  onTextChange,
  onImageUpload,
  onCommunityClick,
  onGenerate,
}: {
  text: string;
  onTextChange: (value: string) => void;
  onImageUpload: () => void;
  onCommunityClick: () => void;
  onGenerate: () => void;
}) {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[8px] items-start px-[24px] relative w-full">
        <div className="content-stretch flex items-start justify-end relative shrink-0 w-full">
          <button 
            onClick={onCommunityClick}
            className="bg-[rgba(30,215,96,0.1)] content-stretch flex gap-[8px] items-center px-[12px] py-[6px] relative rounded-[9999px] shrink-0 hover:bg-[rgba(30,215,96,0.15)] transition-colors"
          >
            <CheckSvg />
            <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1ed760] text-[10px] text-center whitespace-nowrap">
              <p className="leading-[15px]">다른 사람들은 어떤 고민을 할까? 🔥</p>
            </div>
          </button>
        </div>
        
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
          <div className="bg-[#121614] h-[119px] relative rounded-[16px] shrink-0 w-full">
            <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
              <div className="content-stretch flex items-start justify-center p-[17px] relative size-full">
                <textarea
                  value={text}
                  onChange={(e) => onTextChange(e.target.value)}
                  maxLength={500}
                  placeholder="여기에 무례한 말이나 당황스러운 말을 입력해보세요..."
                  className="flex-1 min-h-full min-w-full bg-transparent border-none outline-none resize-none font-['Pretendard:Regular',sans-serif] text-[14px] text-white placeholder:text-[#4b5563]"
                />
              </div>
            </div>
            <div aria-hidden="true" className="absolute border border-[#1d2320] border-solid inset-0 pointer-events-none rounded-[16px]" />
          </div>
          <div className="absolute bottom-[16px] content-stretch flex flex-col items-start right-[16px]">
            <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[12px]">
              <p className="leading-[16px]">{text.length} / 500</p>
            </div>
          </div>
        </div>

        <div className="content-stretch flex flex-col gap-[16px] items-start pt-[16px] relative shrink-0 w-full">
          <button 
            onClick={onGenerate}
            disabled={!text.trim()}
            className="bg-[#1ed760] content-stretch flex gap-[8px] items-center justify-center px-[20px] py-[17px] relative rounded-[16px] w-full hover:bg-[#1bc754] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(30,215,96,0.2),0px_4px_6px_-4px_rgba(30,215,96,0.2)]" />
            <ThunderSvg />
            <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-black text-center whitespace-nowrap">
              <p className="leading-[24px]">반박문 생성하기</p>
            </div>
          </button>
          
          <button 
            onClick={onImageUpload}
            className="bg-[#121614] content-stretch flex gap-[8px] items-center justify-center px-[20px] py-[17px] relative rounded-[16px] w-full hover:bg-[#1a1f1d] transition-colors"
          >
            <div aria-hidden="true" className="absolute border border-[#1d2320] border-solid inset-0 pointer-events-none rounded-[16px]" />
            <ImageUploadSvg />
            <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
              <p className="leading-[24px]">이미지 업로드</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

// Mode Card Component
function ModeCard({
  mode,
  selected,
  onClick,
  icon,
  title,
  description,
  badge
}: {
  mode: string;
  selected: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative rounded-[16px] shrink-0 w-full transition-all ${
        selected 
          ? 'bg-[rgba(30,215,96,0.05)] border border-[#17cf54]' 
          : 'bg-[#121614] border border-[#1d2320] hover:border-[#2d3330]'
      }`}
    >
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center p-[13px] relative w-full">
          <div className="h-[48px] relative shrink-0 w-[40px]">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8px] relative size-full">
              <div className={`content-stretch flex items-center justify-center relative rounded-[12px] shrink-0 size-[40px] ${
                selected ? 'bg-[rgba(30,215,96,0.2)]' : 'bg-[#1f2937]'
              }`}>
                {icon}
              </div>
            </div>
          </div>
          <div className="h-[20.5px] relative shrink-0 mt-[-1px]">
            <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[17px] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-center text-white">
              <p className="leading-[16.5px]">{title}</p>
            </div>
          </div>
          <div className="flex flex-col font-['Pretendard:Regular',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[9px] text-center mt-[4px]">
            <p className="leading-[11.25px]">{description}</p>
          </div>
          {badge && (
            <div className={`absolute right-[3.61px] rounded-[8099.189px] top-[-3.48px] ${
              selected ? 'bg-[#1ed760]' : 'bg-[rgba(30,215,96,0.5)]'
            }`}>
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center px-[4.86px] py-[1.62px] relative">
                <div className={`flex flex-col font-['Pretendard:Extra_Bold',sans-serif] h-[9.72px] justify-center leading-[0] not-italic relative shrink-0 text-[6.48px] text-center whitespace-nowrap ${
                  selected ? 'text-white' : 'text-black'
                }`}>
                  <p className="leading-[9.72px]">{badge}</p>
                </div>
              </div>
            </div>
          )}
          {selected ? <CheckIconSvg /> : <CheckIconGraySvg />}
        </div>
      </div>
    </button>
  );
}

// Mode Selection Component
function ModeSelection({ selectedModes, onModeChange }: { selectedModes: string[]; onModeChange: (mode: string) => void }) {
  const modes = [
    { 
      id: 'scholar', 
      icon: (isSelected: boolean) => <div className="relative shrink-0 size-[18.333px]"><svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 18.3333"><path d={svgPaths.p3ca8ed80} fill={isSelected ? '#17CF54' : '#1ED760'} /></svg></div>,
      title: '선비 모드', 
      description: '우아하게 돌려까기',
      badge: 'ELEGANT'
    },
    { 
      id: 'fact', 
      icon: (isSelected: boolean) => <div className="relative shrink-0 size-[20px]"><svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20"><path d={svgPaths.pbf685c0} stroke="#1ED760" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" /></svg></div>,
      title: '팩폭 모드', 
      description: '뼈 때리는 팩트 공격',
      badge: 'HOT'
    },
    { 
      id: 'logic', 
      icon: (isSelected: boolean) => <div className="relative shrink-0 size-[20px]"><svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20"><path d={svgPaths.pc6398c0} stroke="#1ED760" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" /></svg></div>,
      title: '논리정연', 
      description: '숨 막히는 논리 전개',
      badge: 'LOGIC'
    },
    { 
      id: 'crazy', 
      icon: (isSelected: boolean) => <div className="relative shrink-0 size-[20px]"><svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20"><path d={svgPaths.p2ed4aaa0} fill="#17CF54" /></svg></div>,
      title: '병맛 모드', 
      description: '무지성 반격',
      badge: 'CRAZY'
    },
    { 
      id: 'blunt', 
      icon: (isSelected: boolean) => <div className="relative shrink-0 size-[20px]"><svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20"><path d={svgPaths.p1c817500} stroke="#1ED760" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" /></svg></div>,
      title: 'T발 C야?', 
      description: '차가운 팩트 폭격',
      badge: 'SHARP'
    }
  ];

  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[16px] items-start px-[24px] relative w-full">
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full">
          <div className="bg-[#1ed760] rounded-[9999px] shrink-0 size-[8px]" />
          <div className="flex flex-col font-['Pretendard:Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-white">
            <p className="leading-[20px]">반박 모드 선택</p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-[8px] w-full">
          {modes.slice(0, 3).map((mode) => (
            <ModeCard
              key={mode.id}
              mode={mode.id}
              selected={selectedModes.includes(mode.id)}
              onClick={() => onModeChange(mode.id)}
              icon={mode.icon(selectedModes.includes(mode.id))}
              title={mode.title}
              description={mode.description}
              badge={mode.badge}
            />
          ))}
        </div>
        
        <div className="grid grid-cols-3 gap-[8px] w-full">
          {modes.slice(3).map((mode) => (
            <ModeCard
              key={mode.id}
              mode={mode.id}
              selected={selectedModes.includes(mode.id)}
              onClick={() => onModeChange(mode.id)}
              icon={mode.icon(selectedModes.includes(mode.id))}
              title={mode.title}
              description={mode.description}
              badge={mode.badge}
            />
          ))}
          {/* Empty cells to maintain grid */}
          <div />
          <div />
        </div>
      </div>
    </div>
  );
}

// Bottom Navigation
function BottomNavigation({ activeTab, onTabChange }: { activeTab: string; onTabChange: (tab: string) => void }) {
  return (
    <div className="absolute bg-[#0a0d0c] bottom-[-0.25px] content-stretch flex flex-col items-start left-0 max-w-[448px] pt-px right-0">
      <div aria-hidden="true" className="absolute border-[#1d2320] border-solid border-t inset-0 pointer-events-none" />
      <div className="h-[80px] relative shrink-0 w-full">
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
    </div>
  );
}

// Main App Component
export default function HomePage() {
  const navigate = useNavigate();
  const [inputText, setInputText] = useState('');
  const [selectedModes, setSelectedModes] = useState(['scholar']);
  const [activeTab, setActiveTab] = useState('home');

  const handleModeToggle = (mode: string) => {
    setSelectedModes(prev => {
      if (prev.includes(mode)) {
        // 최소 1개는 선택되어야 함
        return prev.length > 1 ? prev.filter(m => m !== mode) : prev;
      } else {
        return [...prev, mode];
      }
    });
  };

  const handleGenerate = () => {
    if (inputText.trim()) {
      navigate('/result', { state: { text: inputText, modes: selectedModes } });
    }
  };

  const handleImageUpload = () => {
    alert('이미지 업로드 기능');
  };

  const handleMenuClick = () => {
    alert('메뉴 열기');
  };

  const handleTabChange = (tab: string) => {
    if (tab === 'library') {
      navigate('/library');
    } else {
      setActiveTab(tab);
    }
  };

  const handleCommunityClick = () => {
    navigate('/community');
  };

  return (
    <div className="size-full flex items-start justify-center bg-[#000] overflow-auto">
      <div className="bg-[#0a0d0c] content-stretch flex flex-col items-start relative w-full max-w-[448px] min-h-screen" style={{ transform: 'scale(0.8)', transformOrigin: 'top center' }}>
        <div className="content-stretch flex flex-col items-start max-w-[448px] min-h-[884px] pb-[127.5px] relative shrink-0 w-full">
          <Header onMenuClick={handleMenuClick} />
          <HeroSection />
          <InputSection 
            text={inputText}
            onTextChange={setInputText}
            onImageUpload={handleImageUpload}
            onCommunityClick={handleCommunityClick}
            onGenerate={handleGenerate}
          />
          <div className="content-stretch flex flex-col items-start pt-[30px] relative shrink-0 w-full">
            <ModeSelection 
              selectedModes={selectedModes}
              onModeChange={handleModeToggle}
            />
          </div>
          <BottomNavigation 
            activeTab={activeTab}
            onTabChange={handleTabChange}
          />
        </div>
      </div>
    </div>
  );
}