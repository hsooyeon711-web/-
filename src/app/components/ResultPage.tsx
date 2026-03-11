import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import svgPaths from '../../imports/svg-5nwy6w0ggz';
import originalSvgPaths from '../../imports/svg-b8t03szcqy';
import ShareModal from './ShareModal';

interface LocationState {
  text: string;
  modes: string[];
}

// Header Component
function ResultHeader({ onBack }: { onBack: () => void }) {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(23,34,16,0.8)] content-stretch flex flex-col items-start pb-px relative shrink-0 w-full z-[4]">
      <div aria-hidden="true" className="absolute border-[rgba(123,244,37,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <div className="max-w-[672px] relative shrink-0 w-full">
        <div className="flex flex-row items-center max-w-[inherit] size-full">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between max-w-[inherit] pl-[16px] pr-[16.01px] py-[16px] relative w-full">
            <button onClick={onBack} className="content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[9999px] shrink-0 hover:opacity-80 transition-opacity">
              <div className="relative shrink-0 size-[16px]">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                  <path d={svgPaths.p300a1100} fill="#F1F5F9" />
                </svg>
              </div>
            </button>
            <div className="content-stretch flex flex-col items-start relative shrink-0">
              <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#f1f5f9] text-[18px] tracking-[-0.45px] w-[128.36px]">
                <p className="leading-[28px]">사이다 반격 결과</p>
              </div>
            </div>
            <div className="h-[36px] shrink-0 w-[34px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Inputted Nonsense Section
function InputtedNonsenseSection({ text }: { text: string }) {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <div className="relative shrink-0 w-full">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[4px] relative w-full">
            <div className="relative shrink-0 size-[11.667px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 11.6667">
                <path d={svgPaths.p308a4a00} fill="#7BF425" />
              </svg>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0">
              <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[14px] tracking-[0.7px] uppercase w-[94.5px]">
                <p className="leading-[20px]">내가 들은 망언</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-[rgba(15,23,42,0.4)] relative rounded-bl-[16px] rounded-br-[16px] rounded-tr-[16px] shrink-0 w-full">
        <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.2)] border-solid inset-0 pointer-events-none rounded-bl-[16px] rounded-br-[16px] rounded-tr-[16px]" />
        <div className="content-stretch flex flex-col items-start p-[25px] relative w-full">
          <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0_10px_0] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
          <div className="relative shrink-0 w-full">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
              <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[29.25px] not-italic relative shrink-0 text-[#e2e8f0] text-[20px] w-full">
                <p>"{text}"</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Response Card Component
function ResponseCard({ 
  mode,
  modeLabel,
  text, 
  tip, 
  isExpanded, 
  onToggle,
  isFirst,
  onShareClick
}: { 
  mode: string;
  modeLabel?: string;
  text: string; 
  tip?: string; 
  isExpanded: boolean;
  onToggle: () => void;
  isFirst: boolean;
  onShareClick: (text: string, mode: string) => void;
}) {
  const defaultModeLabels: Record<string, string> = {
    'scholar': '선비 모드',
    'fact': '팩폭 모드',
    'logic': '논리정연',
    'crazy': '병맛 모드',
    'blunt': 'T발C 모드'
  };
  
  const displayLabel = modeLabel || defaultModeLabels[mode];

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    alert('복사되었습니다!');
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    onShareClick(text, mode);
  };

  if (isFirst && isExpanded) {
    return (
      <div className="backdrop-blur-[5px] bg-[rgba(255,255,255,0.03)] relative rounded-[12px] shrink-0 w-full">
        <div className="overflow-clip relative rounded-[inherit] min-h-[336px]">
          <div className="absolute content-stretch flex items-start left-[22px] right-[22px] top-[28px]">
            <div className="bg-[#7bf425] content-stretch flex flex-col items-start px-[10px] py-[2px] relative rounded-[9999px] shrink-0">
              <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#172210] text-[12px]">
                <p className="leading-[16px]">{displayLabel}</p>
              </div>
            </div>
          </div>
          
          <div className="absolute content-stretch flex flex-col items-start left-[22px] right-[22px] top-[59px]">
            <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[26px] not-italic relative shrink-0 text-[#cbd5e1] text-[18px] w-full">
              <p>"{text}"</p>
            </div>
          </div>
          
          {tip && (
            <div className="absolute bg-[rgba(123,244,37,0.1)] content-stretch flex flex-col gap-[6px] items-start left-[22px] p-[12px] right-[22px] rounded-[8px] top-[154px]">
              <div className="content-stretch flex gap-[4px] h-[15px] items-center relative shrink-0 w-full">
                <div className="h-[12.833px] relative shrink-0 w-[13.125px]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.125 12.8333">
                    <path d={svgPaths.p26d563c0} fill="#7BF425" />
                  </svg>
                </div>
                <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#7bf425] text-[12px]">
                  <p className="leading-[20px]">반박 팁</p>
                </div>
              </div>
              <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#7bf425] text-[12px] w-full">
                <p className="leading-[20px]">{tip}</p>
              </div>
            </div>
          )}
          
          <div className="absolute content-stretch flex items-start justify-end left-[22px] right-[22px] top-[226px]">
            <div className="content-stretch flex gap-[16px] items-start justify-end pt-[4px] relative shrink-0 w-full">
              <button 
                onClick={handleCopy}
                className="content-stretch flex gap-[4px] items-center relative shrink-0 hover:opacity-80 transition-opacity"
              >
                <div className="h-[12px] relative shrink-0 w-[10.2px]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.75 15">
                    <path d={svgPaths.p3a0c5400} fill="#94A3B8" />
                  </svg>
                </div>
                <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] text-center w-[24px]">
                  <p className="leading-[16px]">복사</p>
                </div>
              </button>
              <button 
                onClick={handleShare}
                className="content-stretch flex gap-[4px] items-center relative shrink-0 hover:opacity-80 transition-opacity"
              >
                <div className="h-[13px] relative shrink-0 w-[11.9px]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.75 15">
                    <circle cx="11.25" cy="2.5" r="1.875" fill="#94A3B8" />
                    <circle cx="2.5" cy="7.5" r="1.875" fill="#94A3B8" />
                    <circle cx="11.25" cy="12.5" r="1.875" fill="#94A3B8" />
                    <path d="M4.125 6.5L9.625 3.5M4.125 8.5L9.625 11.5" stroke="#94A3B8" strokeWidth="1.25" />
                  </svg>
                </div>
                <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] text-center w-[24px]">
                  <p className="leading-[16px]">공유</p>
                </div>
              </button>
            </div>
          </div>
          
          <button className="absolute bg-[#7bf425] content-stretch flex gap-[8px] h-[56px] items-center justify-center left-[25px] py-[16px] right-[17px] rounded-[8px] top-[263px] hover:bg-[#6fe41f] transition-colors">
            <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[8px] shadow-[0px_10px_15px_-3px_rgba(123,244,37,0.2),0px_4px_6px_-4px_rgba(123,244,37,0.2)]" />
            <div className="content-stretch flex flex-col items-center relative shrink-0">
              <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#172210] text-[16px] text-center">
                <p className="leading-[24px]">이 스타일로 시작하기</p>
              </div>
            </div>
            <div className="relative shrink-0 size-[16.667px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                <path d={svgPaths.p9b76400} fill="#172210" />
              </svg>
            </div>
          </button>
        </div>
        <div aria-hidden="true" className="absolute border-2 border-[rgba(123,244,37,0.3)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      </div>
    );
  }

  return (
    <button
      onClick={onToggle}
      className="bg-[rgba(30,41,59,0.2)] relative rounded-[12px] shrink-0 w-full hover:bg-[rgba(30,41,59,0.3)] transition-colors"
    >
      <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.1)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[17px] relative w-full">
          <div className="relative shrink-0">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
              <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[14px]">
                <p className="leading-[20px]">{displayLabel}</p>
              </div>
            </div>
          </div>
          <div className="h-[7.4px] relative shrink-0 w-[12px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 7.4">
              <path d={isExpanded ? svgPaths.p2295e100 : svgPaths.p1adfde00} fill="#64748B" />
            </svg>
          </div>
        </div>
      </div>
    </button>
  );
}

// Expanded Response Content
function ExpandedResponseContent({ mode, text, onShareClick }: { mode: string; text: string; onShareClick: (text: string, mode: string) => void }) {
  const modeLabels: Record<string, string> = {
    'scholar': '선비 모드',
    'fact': '팩폭 모드',
    'logic': '논리정연',
    'crazy': '병맛 모드',
    'blunt': 'T발C 모드'
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    alert('복사되었습니다!');
  };

  const handleShare = () => {
    onShareClick(text, mode);
  };

  return (
    <div className="h-[158px] relative shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[5px] items-start pb-[41px] pt-[11px] px-[20px] relative size-full">
        <div className="bg-[rgba(30,41,59,0.3)] h-[18px] relative rounded-[12px] shrink-0">
          <div className="overflow-clip relative rounded-[inherit] size-full">
            <div className="absolute bg-[rgba(239,68,68,0.1)] content-stretch flex h-[17px] items-start left-px px-[8px] py-[1.5px] rounded-[4px] top-px">
              <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#ef4444] text-[12px] tracking-[0.6px] uppercase">
                <p className="leading-[16px]">{modeLabels[mode]}</p>
              </div>
            </div>
          </div>
          <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.1)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
        </div>
        
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
          <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#f1f5f9] text-[18px] w-full">
            <p className="leading-[29.25px]">"{text}"</p>
          </div>
        </div>
        
        <div className="content-stretch flex gap-[16px] items-start justify-end pt-[4px] relative shrink-0 w-full">
          <button onClick={handleCopy} className="content-stretch flex gap-[4px] items-center relative shrink-0 hover:opacity-80 transition-opacity">
            <div className="h-[15px] relative shrink-0 w-[12.75px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.75 15">
                <path d={svgPaths.p3a0c5400} fill="#94A3B8" />
              </svg>
            </div>
            <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] text-center w-[24px]">
              <p className="leading-[16px]">복사</p>
            </div>
          </button>
          <button onClick={handleShare} className="content-stretch flex gap-[4px] items-center relative shrink-0 hover:opacity-80 transition-opacity">
            <div className="h-[13px] relative shrink-0 w-[11.9px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.75 15">
                <circle cx="11.25" cy="2.5" r="1.875" fill="#94A3B8" />
                <circle cx="2.5" cy="7.5" r="1.875" fill="#94A3B8" />
                <circle cx="11.25" cy="12.5" r="1.875" fill="#94A3B8" />
                <path d="M4.125 6.5L9.625 3.5M4.125 8.5L9.625 11.5" stroke="#94A3B8" strokeWidth="1.25" />
              </svg>
            </div>
            <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] text-center w-[24px]">
              <p className="leading-[16px]">공유</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

// Logic Anchor Section
function LogicAnchorSection() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start pt-[17px] relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[rgba(123,244,37,0.1)] border-solid border-t inset-0 pointer-events-none" />
      <div className="relative shrink-0 w-full">
        <div className="flex flex-row items-center size-full">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center px-[4px] relative w-full">
            <div className="h-[16.667px] relative shrink-0 w-[12.5px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.5 16.6667">
                <path d={svgPaths.p13f13580} fill="#7BF425" />
              </svg>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0">
              <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] tracking-[0.7px]">
                <p className="leading-[20px]">Logic Anchor (대화 팁)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-[rgba(15,23,42,0.4)] relative rounded-[16px] shrink-0 w-full">
        <div aria-hidden="true" className="absolute border border-[rgba(123,244,37,0.1)] border-solid inset-0 pointer-events-none rounded-[16px]" />
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[21px] relative w-full">
          <div className="relative shrink-0 w-full">
            <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative w-full">
              <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[14px] w-full">
                <p className="leading-[22.75px]">상대방이 '오버한다' 고 말하는 것은 당신의 논점을 흐리려는 '메신저 공격'의 일종입니다. 감정적으로 대응 하기보다 상대방의 발언이 왜 부적절한지 객관적인 사실에만 집중해 보세요.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Bottom Navigation
function ResultBottomNav({ activeTab, onTabChange }: { activeTab: string; onTabChange: (tab: string) => void }) {
  return (
    <div className="h-[80px] relative shrink-0 w-full z-[1]">
      <div className="grid grid-cols-5 gap-0 px-[24px] relative size-full">
        <button 
          onClick={() => onTabChange('home')}
          className="content-stretch flex flex-col gap-[4px] items-center justify-center hover:opacity-80 transition-opacity"
        >
          <div className="relative shrink-0 size-[24px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={originalSvgPaths.p42a6600} stroke={activeTab === 'home' ? '#1ED760' : 'white'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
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
              <path d={originalSvgPaths.p9177460} stroke={activeTab === 'library' ? '#1ED760' : 'white'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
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
              <path d={originalSvgPaths.pb12b480} stroke={activeTab === 'history' ? '#1ED760' : 'white'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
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
              <path d={originalSvgPaths.p1b1900c0} stroke={activeTab === 'settings' ? '#1ED760' : 'white'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              <path d={originalSvgPaths.p22be0800} stroke={activeTab === 'settings' ? '#1ED760' : 'white'} strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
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

export default function ResultPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState;
  const [activeTab, setActiveTab] = useState('home');
  const [expandedCard, setExpandedCard] = useState<number>(0);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [shareModalData, setShareModalData] = useState({ text: '', mode: '' });

  const handleBack = () => {
    navigate('/');
  };

  const handleTabChange = (tab: string) => {
    if (tab === 'home') {
      navigate('/');
    } else if (tab === 'library') {
      navigate('/library');
    } else {
      setActiveTab(tab);
    }
  };

  // Default example data if no state is passed
  const defaultText = "너무 오버하는거 아니야? 그냥 가만히 있어";
  const defaultModes = ['scholar', 'crazy', 'fact'];
  
  const inputText = state?.text || defaultText;
  const selectedModes = state?.modes || defaultModes;

  // Mock responses based on selected modes
  const responses = [
    {
      mode: 'scholar',
      modeLabel: '선비 + 병맛 모드',
      text: '귀하의 무례함이 하늘을 찌르니, 어쩔티비 저쩔냉장고? 논리의 부재를 갓 아래 숨기기엔 님의 지성이 너무나 투명하시옵니다.',
      tip: '상대의 논리 없음은 무지성으로 맞받아치는 것이 상책입니다.'
    },
    {
      mode: 'fact',
      modeLabel: '팩폭 모드',
      text: '근거 없는 주장은 소음일 뿐입니다. 논리가 부족하면 차라리 침묵이 더 설득력이 있을 것 같네요.',
      tip: undefined
    },
    {
      mode: 'logic',
      modeLabel: '논리정연',
      text: '감정 표현을 억압하라는 것은 논리적 근거가 없는 요구입니다. 정당한 의견 제시를 과장으로 치부하는 것이야말로 대화를 회피하는 행위입니다.',
      tip: undefined
    },
    {
      mode: 'blunt',
      modeLabel: 'T발C 모드',
      text: 'T발 C야? 오버? 그건 니 생각이고, 난 적정량 표현했거든? 눈치 없이 남 감정 깎아내리지 말고 좀 배우세요.',
      tip: undefined
    }
  ];

  return (
    <div className="size-full flex items-start justify-center bg-[#000] overflow-auto">
      <div className="bg-[#172210] content-stretch flex flex-col isolate items-start relative w-full max-w-[448px] min-h-screen" style={{ transform: 'scale(0.8)', transformOrigin: 'top center' }}>
        <ResultHeader onBack={handleBack} />
        
        <div className="h-auto max-w-[672px] relative shrink-0 w-full z-[3] flex-1 overflow-auto">
          <div className="content-stretch flex flex-col gap-[32px] items-start max-w-[inherit] pb-[140px] pt-[16px] px-[16px] relative size-full">
            <InputtedNonsenseSection text={inputText} />
            
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
              <div className="relative shrink-0 w-full">
                <div className="flex flex-row items-center size-full">
                  <div className="content-stretch flex gap-[8px] items-center px-[4px] relative w-full">
                    <div className="relative shrink-0 size-[12.833px]">
                      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8333 12.8333">
                        <path d={svgPaths.p6da9c80} fill="#7BF425" />
                      </svg>
                    </div>
                    <div className="content-stretch flex flex-col items-start relative shrink-0">
                      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[14px] tracking-[0.7px] uppercase">
                        <p className="leading-[20px]">AI 시원한 반격 제안</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="content-stretch flex flex-col gap-[13px] items-start relative shrink-0 w-full">
                {responses.map((response, index) => (
                  <div key={index} className="w-full">
                    <ResponseCard
                      mode={response.mode}
                      modeLabel={response.modeLabel}
                      text={response.text}
                      tip={response.tip}
                      isExpanded={expandedCard === index}
                      onToggle={() => setExpandedCard(expandedCard === index ? -1 : index)}
                      isFirst={index === 0}
                      onShareClick={(text, mode) => {
                        setShareModalData({ text, mode });
                        setShareModalOpen(true);
                      }}
                    />
                    {expandedCard === index && index !== 0 && (
                      <ExpandedResponseContent 
                        mode={response.mode} 
                        text={response.text} 
                        onShareClick={(text, mode) => {
                          setShareModalData({ text, mode });
                          setShareModalOpen(true);
                        }}
                      />
                    )}
                  </div>
                ))}
              </div>
              
              <LogicAnchorSection />
            </div>
          </div>
        </div>
        
        <div className="fixed bg-[#0a0d0c] bottom-0 content-stretch flex flex-col items-start left-0 max-w-[448px] pt-px right-0 z-[5]">
          <div aria-hidden="true" className="absolute border-[#1d2320] border-solid border-t inset-0 pointer-events-none" />
          <ResultBottomNav activeTab={activeTab} onTabChange={handleTabChange} />
        </div>
      </div>
      <ShareModal
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        text={shareModalData.text}
        mode={shareModalData.mode}
      />
    </div>
  );
}
