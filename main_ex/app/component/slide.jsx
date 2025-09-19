import "@splidejs/react-splide/css";
import {Splide, SplideSlide} from "@splidejs/react-splide";

export default function MainSlide() {
    return (
        <div className="max-w-[1400px] mx-auto 2xl:px-0 xl:px-0 sm:px-6 lg:px-8">
            <Splide
                options={{
                    type: "loop",
                    perPage: 1,
                    autoplay: true,
                    interval: 4000,
                    pauseOnHover: true,
                    arrows: true,
                    pagination: true,
                    gap: "1rem"
                }}
                aria-label="메인 슬라이드">
                {/* 첫번째 슬라이드 */}
                <SplideSlide>
                    <div
                        className="bg-blue-100 flex flex-col items-center justify-center  p-6 sm:p-8 text-center h-56 sm:h-72 md:h-96">
                        <p className="text-base sm:text-lg md:text-xl font-semibold mb-4 text-gray-800">
                            병원인테리어, 원하는 조건으로 쉽게
                        </p>
                        <p
                            className="text-xs sm:text-sm md:text-base mb-8 text-gray-600 max-w-xl leading-relaxed whitespace-pre-line">
                            개원부터 리모델링까지, 의료시설 전문 인테리어 업체와
                            <br/>
                            신뢰할 수 있는 매칭 서비스를 제공합니다
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <button
                                className="px-6 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition min-w-[120px]">
                                플래너 신청
                            </button>
                            <button
                                className="px-6 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition min-w-[120px]">
                                견적의뢰
                            </button>
                        </div>
                    </div>
                </SplideSlide>

                {/* 두번째 슬라이드 */}
                <SplideSlide>
                    <div
                        className="bg-blue-100 flex flex-col items-center justify-center  p-6 sm:p-8 text-center h-56 sm:h-72 md:h-96">
                        <p className="text-base sm:text-lg md:text-xl font-semibold mb-4 text-gray-800">
                            병원 인테리어 견적 잘 모르시겠다면,
                        </p>
                        <p
                            className="text-xs sm:text-sm md:text-base mb-8 text-gray-600 max-w-xl leading-relaxed">
                            병원인테리어 다모아가 도와 드립니다.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <button
                                className="px-5 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition whitespace-nowrap min-w-[140px]">
                                개원 준비 체크리스트
                            </button>
                            <button
                                className="px-5 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition whitespace-nowrap min-w-[140px]">
                                현장 체크 리스트
                            </button>
                            <button
                                className="px-5 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition whitespace-nowrap min-w-[140px]">
                                평면도 설계 툴
                            </button>
                        </div>
                    </div>
                </SplideSlide>
            </Splide>
        </div>
    );
}
