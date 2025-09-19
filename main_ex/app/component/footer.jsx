
export default function Footer() {
    return (
        <footer className="w-full">
            <div className="bg-blue-500">
                <div
                    className="max-w-[1400px] mx-auto px-4 py-10 sm:px-8 flex flex-col md:flex-row md:justify-between md:items-start text-white">
                    {/* 로고 & 설명 */}
                    <div className="mb-8 md:mb-0 md:w-1/3">
                        <div className="flex items-center space-x-2 mb-2">
                            <img className="w-1/3 mb-5 " src="../bi-logo-wide-blue.svg" alt="logo" />
                        </div>
                        <div className="text-sm text-white/90 mt-2">
                            환자를 위한 공간, 의료진을 위한 공간을<br/>
                            함께 고민하는 병원 인테리어 전문 플랫폼
                        </div>
                    </div>
                    {/* 서비스 */}
                    <div className="flex flex-wrap gap-3 md:gap-4 md:justify-end md:flex-1">
                        <div className="flex-1 mb-8 md:mb-0 md:w-1/6">
                            <div className="font-bold text-white mb-2">서비스</div>
                            <ul className="space-y-1 text-white/90 text-sm">
                                <li>플래너 요청</li>
                                <li>견적제안 요청</li>
                                <li>이용약관</li>
                                <li>개인정보처리방침</li>
                            </ul>
                        </div>
                        {/* 고객센터 */}
                        <div className="flex-1 mb-8 md:mb-0 md:w-1/6">
                            <div className="font-bold text-white mb-2">고객센터</div>
                            <div className="text-sm text-white/90">
                                평일 09:00 ~ 18:00<br/>
                                점심 12:00 ~ 13:00<br/>
                                (주말/공휴일 휴무)
                            </div>
                        </div>
                        {/* 커뮤니티 바로가기 */}
                        <div className="w-100 md:w-1/6 text-center">
                            <div className="font-bold text-white mb-2">커뮤니티 바로가기</div>
                            <div className="flex justify-center space-x-4">
                                <a
                                    href="#"
                                    aria-label="Twitter"
                                    className="text-white hover:text-blue-200 text-center">
                                        트위터
                                </a>
                                <a
                                    href="#"
                                    aria-label="Youtube"
                                    className="text-white hover:text-blue-200 text-center">
                                        유튜브
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* 하단 검정 배경 라인 */}
            <div className="bg-neutral-900 py-4">
                <div className="max-w-[1400px] mx-auto px-4 text-center text-xs text-white/80">
                    © 2025 병원인테리어 다모아. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
