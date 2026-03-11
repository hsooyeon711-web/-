import { useState } from 'react';
import { useNavigate } from 'react-router';
import svgPaths from '../../imports/svg-7yo86bt4e1';

// Top Header
function MainHeader({ onBack, onSearch }: { onBack: () => void; onSearch: () => void }) {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(15,23,42,0.8)] relative shrink-0 w-full z-[2]">
      <div aria-hidden="true" className="absolute border-[#1e293b] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[17px] pl-[16px] pr-[16.02px] pt-[16px] relative w-full">
          <button onClick={onBack} className="relative shrink-0 hover:opacity-80 transition-opacity">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[8px] relative">
              <div className="relative shrink-0 size-[24px]">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <path d="M15 19L8 12L15 5" stroke="#CBD5E1" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </button>
          <div className="relative shrink-0">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
              <div className="flex flex-col font-['Pretendard',sans-serif] font-bold h-[28px] justify-center leading-[28px] not-italic relative shrink-0 text-[#f1f5f9] text-[18px]">
                <p>발언 대처 리스트</p>
              </div>
            </div>
          </div>
          <button onClick={onSearch} className="relative shrink-0 hover:opacity-80 transition-opacity">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[8px] relative">
              <div className="relative shrink-0 size-[24px]">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <path d={svgPaths.p35e5b580} stroke="#8B5CF6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

// Counter Response Card
function CounterResponseCard({ 
  remark, 
  response,
  onViewDetails 
}: { 
  remark: string; 
  response: string;
  onViewDetails: () => void;
}) {
  return (
    <div className="bg-[#1e293b] relative rounded-[16px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#1e293b] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col gap-[24px] items-start p-[21px] relative w-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0_0.5px_0] rounded-[16px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" />
        
        {/* Remark Section */}
        <div className="relative shrink-0 w-full">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative w-full">
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <div className="flex flex-col font-['Pretendard',sans-serif] font-bold justify-center leading-[16px] not-italic relative shrink-0 text-[#8b5cf6] text-[12px] tracking-[1.2px] uppercase w-full">
                <p>Remark (망언)</p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <div className="flex flex-col font-['Pretendard',sans-serif] font-semibold justify-center leading-[32.5px] not-italic relative shrink-0 text-[20px] text-white w-full">
                <p>"{remark}"</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Counter Response Result Section */}
        <div className="bg-[rgba(15,23,42,0.5)] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute border-[#475569] border-l-4 border-solid inset-0 pointer-events-none rounded-[8px]" />
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start pb-[8px] pl-[20px] pr-[16px] pt-[16px] relative w-full">
            <div className="relative shrink-0 w-full">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
                <div className="flex flex-col font-['Pretendard',sans-serif] font-medium justify-center leading-[16px] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-full">
                  <p>반박결과 보기</p>
                </div>
              </div>
            </div>
            <div className="relative shrink-0 w-full">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
                <div className="flex flex-col font-['Pretendard',sans-serif] font-normal justify-center leading-[22px] not-italic relative shrink-0 text-[#e2e8f0] text-[16px] w-full">
                  <p>"{response}"</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Action Button */}
        <div className="relative shrink-0 w-full">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-end relative w-full">
            <button 
              onClick={onViewDetails}
              className="bg-[#8b5cf6] content-stretch flex gap-[8px] items-center px-[16px] py-[8px] relative rounded-[9999px] shrink-0 hover:bg-[#7c3aed] transition-colors"
            >
              <div className="flex flex-col font-['Pretendard',sans-serif] font-medium h-[20px] justify-center leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-white">
                <p>다른 반박스타일 보기</p>
              </div>
              <div className="relative shrink-0 size-[16px]">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                  <path d={svgPaths.p43eff00} stroke="white" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                </svg>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main Content Area
function MainContentArea({ onCardClick }: { onCardClick: (remark: string) => void }) {
  const cards = [
    {
      remark: "나중에는 다 너 잘되라고 하는 소리야.",
      response: "제 앞길은 제가 알아서 할 테니, 본인 앞길부터 잘 챙기세요."
    },
    {
      remark: "너 원래 성격이 그래?",
      response: "네, 참지 않는 성격이라 지금 이렇게 말씀드리는 거예요."
    },
    {
      remark: "요즘 애들은 참 끈기가 없어.",
      response: "끈기가 없는 게 아니라, 무의미한 일에 에너지를 낭비하지 않는 거예요."
    }
  ];

  return (
    <div className="relative shrink-0 w-full z-[1]">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start pb-[96px] pt-[16px] px-[16px] relative w-full">
          {cards.map((card, index) => (
            <CounterResponseCard
              key={index}
              remark={card.remark}
              response={card.response}
              onViewDetails={() => onCardClick(card.remark)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Bottom Navigation
function BottomNavigation({ activeTab, onTabChange }: { activeTab: string; onTabChange: (tab: string) => void }) {
  return (
    <div className="absolute backdrop-blur-[8px] bg-[rgba(15,23,42,0.95)] bottom-0 content-stretch flex items-center justify-between left-0 pb-[12px] pt-[13px] px-[24px] right-0 z-[3]">
      <div aria-hidden="true" className="absolute border-[#1e293b] border-solid border-t inset-0 pointer-events-none" />
      
      <button 
        onClick={() => onTabChange('home')}
        className="relative shrink-0 hover:opacity-80 transition-opacity"
      >
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-center relative">
          <div className="relative shrink-0 size-[24px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.p42a6600} stroke={activeTab === 'home' ? '#8B5CF6' : '#64748B'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
          <div className={`flex flex-col font-['Pretendard',sans-serif] font-normal h-[15px] justify-center leading-[15px] not-italic relative shrink-0 text-[10px] text-center ${activeTab === 'home' ? 'text-[#8b5cf6]' : 'text-[#64748b]'}`}>
            <p>홈</p>
          </div>
        </div>
      </button>
      
      <button 
        onClick={() => onTabChange('library')}
        className="relative shrink-0 hover:opacity-80 transition-opacity"
      >
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-center relative">
          <div className="relative shrink-0 size-[24px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.p33e13680} stroke={activeTab === 'library' ? '#8B5CF6' : '#64748B'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
          <div className={`flex flex-col font-['Pretendard',sans-serif] font-normal h-[15px] justify-center leading-[15px] not-italic relative shrink-0 text-[10px] text-center ${activeTab === 'library' ? 'text-[#8b5cf6]' : 'text-[#64748b]'}`}>
            <p>서재</p>
          </div>
        </div>
      </button>
      
      <button 
        onClick={() => onTabChange('history')}
        className="relative shrink-0 hover:opacity-80 transition-opacity"
      >
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-center relative">
          <div className="relative shrink-0 size-[24px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.pb12b480} stroke={activeTab === 'history' ? '#8B5CF6' : '#64748B'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
          <div className={`flex flex-col font-['Pretendard',sans-serif] font-normal h-[15px] justify-center leading-[15px] not-italic relative shrink-0 text-[10px] text-center ${activeTab === 'history' ? 'text-[#8b5cf6]' : 'text-[#64748b]'}`}>
            <p>기록</p>
          </div>
        </div>
      </button>
      
      <button 
        onClick={() => onTabChange('settings')}
        className="relative shrink-0 hover:opacity-80 transition-opacity"
      >
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-center relative">
          <div className="relative shrink-0 size-[24px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.p1b1900c0} stroke={activeTab === 'settings' ? '#8B5CF6' : '#64748B'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              <path d={svgPaths.p22be0800} stroke={activeTab === 'settings' ? '#8B5CF6' : '#64748B'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
          <div className={`flex flex-col font-['Pretendard',sans-serif] font-normal h-[15px] justify-center leading-[15px] not-italic relative shrink-0 text-[10px] text-center ${activeTab === 'settings' ? 'text-[#8b5cf6]' : 'text-[#64748b]'}`}>
            <p>설정</p>
          </div>
        </div>
      </button>
    </div>
  );
}

export default function CommunityListPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('library');

  const handleBack = () => {
    navigate('/');
  };

  const handleSearch = () => {
    alert('검색 기능');
  };

  const handleCardClick = (remark: string) => {
    alert(`"${remark}" 상세 보기`);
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
      <div className="bg-[#0f172a] content-stretch flex flex-col isolate items-start relative w-full max-w-[448px] min-h-screen" style={{ transform: 'scale(0.8)', transformOrigin: 'top center' }}>
        <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />
        <MainHeader onBack={handleBack} onSearch={handleSearch} />
        <MainContentArea onCardClick={handleCardClick} />
      </div>
    </div>
  );
}