import { useState } from "react";
import svgPaths from "../../imports/svg-ft4j3i7xmr";
import imgShareBackground from "figma:asset/4eec619755101bd6c0c1291a8881e9b773ebd52b.png";
import Toast from "./Toast";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  text: string;
  mode: string;
}

export default function ShareModal({ isOpen, onClose, text, mode }: ShareModalProps) {
  const [showSocialButtons, setShowSocialButtons] = useState(false);
  const [showToast, setShowToast] = useState(false);

  if (!isOpen) return null;

  const modeLabels: Record<string, string> = {
    'scholar': '선비',
    'fact': '팩폭',
    'logic': '논리정연',
    'crazy': '병맛',
    'blunt': 'T발C'
  };

  const handleImageSave = () => {
    setShowToast(true);
  };

  const handleShare = () => {
    setShowSocialButtons(!showSocialButtons);
  };

  const handleKakao = () => {
    alert('카카오톡으로 공유');
    setShowSocialButtons(false);
  };

  const handleInsta = () => {
    alert('인스타그램으로 공유');
    setShowSocialButtons(false);
  };

  const handleLink = () => {
    navigator.clipboard.writeText(text);
    setShowToast(true);
    setShowSocialButtons(false);
  };

  const handleMore = () => {
    alert('더 보기');
    setShowSocialButtons(false);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setShowSocialButtons(false);
      onClose();
    }
  };

  const handleCloseClick = () => {
    setShowSocialButtons(false);
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-[100] backdrop-blur-[2px] bg-[rgba(0,0,0,0.6)] content-stretch flex items-center justify-center p-[24px]"
      onClick={handleBackdropClick}
    >
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start max-w-[384px] min-h-px min-w-px relative" style={{ transform: 'scale(0.8)', transformOrigin: 'center' }}>
        <div className="bg-[rgba(15,23,42,0.4)] relative shrink-0 w-full rounded-[24px]">
          <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] w-full">
            {/* Card Header/Image Area */}
            <div className="relative shrink-0 w-full">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-t-[24px] w-full">
                <div className="h-[255px] relative shrink-0 w-full">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-t-[24px]">
                    <img alt="" className="absolute h-[133.33%] left-0 max-w-none top-[-16.67%] w-full" src={imgShareBackground} />
                  </div>
                </div>
                <div className="absolute bg-gradient-to-t from-[#141811] inset-0 to-[rgba(20,24,17,0)] via-1/2 via-[rgba(20,24,17,0)]" />
                <div className="absolute bg-[#7bf425] content-stretch flex items-center left-[16px] px-[12px] py-[4px] rounded-[9999px] top-[16px]">
                  <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#172210] text-[12px] tracking-[-0.3px] uppercase">
                    <p className="leading-[16px]">{modeLabels[mode] || mode} 모드</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card Content */}
            <div className="h-[369px] relative shrink-0 w-full">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
                <div className="absolute bg-[#141811] content-stretch flex flex-col items-start left-0 pb-[24px] px-[20px] right-0 top-[-32px]">
                  {/* Main Quote Section */}
                  <div className="content-stretch flex flex-col gap-[7.25px] items-start py-[24px] relative shrink-0 w-full">
                    <div className="h-[18px] relative shrink-0 w-[25.5px]">
                      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.5 18">
                        <path d={svgPaths.p1c110f00} fill="#7BF425" fillOpacity="0.4" />
                      </svg>
                    </div>
                    <div className="content-stretch flex flex-col items-start pb-[0.75px] relative shrink-0 w-full">
                      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[32px] not-italic relative shrink-0 text-[#f1f5f9] text-[21px] text-center tracking-[-0.5px] w-full">
                        <p>"{text}"</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="content-stretch flex gap-[12px] items-center justify-center relative shrink-0 w-full">
                    <button 
                      onClick={handleImageSave}
                      className="bg-[#7bf425] content-stretch flex h-[48px] items-center justify-center px-[12px] relative rounded-[12px] shadow-[0px_4px_12px_0px_rgba(123,244,37,0.2)] shrink-0 w-[143px] hover:bg-[#6fe41f] transition-colors"
                    >
                      <div className="content-stretch flex flex-col items-start pr-[4px] relative shrink-0">
                        <div className="relative shrink-0 size-[12px]">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
                            <path d={svgPaths.p38806900} fill="#172210" />
                          </svg>
                        </div>
                      </div>
                      <div className="content-stretch flex flex-col items-center overflow-clip relative shrink-0">
                        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#172210] text-[14px] text-center w-[72.5px]">
                          <p className="leading-[20px]">이미지 저장</p>
                        </div>
                      </div>
                    </button>
                    
                    <button 
                      onClick={handleShare}
                      className="bg-[#1e293b] content-stretch flex h-[48px] items-center justify-center px-[13px] py-px relative rounded-[12px] shrink-0 w-[145px] hover:bg-[#2d3b52] transition-colors"
                    >
                      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none rounded-[12px]" />
                      <div className="relative shrink-0">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pr-[4px] relative">
                          <div className="h-[15px] relative shrink-0 w-[13.5px]">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.5 15">
                              <path d={svgPaths.p2a676800} fill="#E2E8F0" />
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#e2e8f0] text-[14px] text-center w-[56px]">
                        <p className="leading-[20px]">공유하기</p>
                      </div>
                    </button>
                  </div>

                  {/* Social Share Icons */}
                  {showSocialButtons && (
                    <div className="content-stretch flex gap-[24px] h-[99px] items-start justify-center pt-[32px] relative shrink-0 w-full animate-in fade-in duration-200">
                      <button 
                        onClick={handleKakao}
                        className="content-stretch flex flex-col gap-[8px] items-center relative self-stretch shrink-0 hover:opacity-80 transition-opacity"
                      >
                        <div className="relative shrink-0 size-[44px]">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
                            <rect fill="#1E293B" height="44" rx="22" width="44" />
                            <path d={svgPaths.p10287a40} fill="#CBD5E1" />
                          </svg>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0">
                          <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[10px] tracking-[1px] uppercase w-[40.17px]">
                            <p className="leading-[15px]">Kakao</p>
                          </div>
                        </div>
                      </button>

                      <button 
                        onClick={handleInsta}
                        className="content-stretch flex flex-col gap-[8px] items-center relative self-stretch shrink-0 hover:opacity-80 transition-opacity"
                      >
                        <div className="h-[42px] relative shrink-0 w-[44px]">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 42">
                            <rect fill="#1E293B" height="42" rx="21" width="44" />
                            <path d={svgPaths.p354ee480} fill="#CBD5E1" />
                          </svg>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0">
                          <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[10px] tracking-[1px] uppercase w-[32.92px]">
                            <p className="leading-[15px]">Insta</p>
                          </div>
                        </div>
                      </button>

                      <button 
                        onClick={handleLink}
                        className="content-stretch flex flex-col gap-[8px] items-center relative self-stretch shrink-0 hover:opacity-80 transition-opacity"
                      >
                        <div className="relative shrink-0 size-[44px]">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
                            <rect fill="#1E293B" height="44" rx="22" width="44" />
                            <path d={svgPaths.p1cabdc00} fill="#CBD5E1" />
                          </svg>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0">
                          <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[10px] tracking-[1px] uppercase w-[26px]">
                            <p className="leading-[15px]">Link</p>
                          </div>
                        </div>
                      </button>

                      <button 
                        onClick={handleMore}
                        className="content-stretch flex flex-col gap-[8px] items-center relative self-stretch shrink-0 hover:opacity-80 transition-opacity"
                      >
                        <div className="relative shrink-0 size-[44px]">
                          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
                            <rect fill="#1E293B" height="44" rx="22" width="44" />
                            <path d={svgPaths.p21e5d900} fill="#CBD5E1" />
                          </svg>
                        </div>
                        <div className="content-stretch flex flex-col items-start relative shrink-0">
                          <div className="flex flex-col font-['Pretendard:Medium',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[10px] tracking-[1px] uppercase w-[33.88px]">
                            <p className="leading-[15px]">More</p>
                          </div>
                        </div>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]" />
        </div>

        {/* Close Button */}
        <button 
          onClick={handleCloseClick}
          className="-translate-x-1/2 absolute backdrop-blur-[6px] bg-[rgba(255,255,255,0.1)] bottom-[-64px] content-stretch flex items-center justify-center left-1/2 p-px rounded-[9999px] size-[48px] hover:bg-[rgba(255,255,255,0.15)] transition-colors"
        >
          <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[9999px]" />
          <div className="relative shrink-0 size-[14px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
              <path d={svgPaths.p15494480} fill="white" />
            </svg>
          </div>
        </button>
      </div>
      {showToast && <Toast 
        message="이미지가 내 갤러리에 저장되었습니다" 
        isVisible={showToast} 
        onClose={() => setShowToast(false)} 
      />}
    </div>
  );
}