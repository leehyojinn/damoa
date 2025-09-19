"use client";

import React, { useState, useMemo } from "react";
import Header from "./component/header";
import Footer from "./component/footer";
import MainSlide from "./component/slide";

const place = [
  "서울",
  "경기",
  "인천",
  "대전",
  "대구",
  "부산",
  "울산",
  "광주",
  "세종",
  "강원",
  "충북",
  "충남",
  "전북",
  "전남",
  "경북",
  "경남",
  "제주",
];

const department = [
  "내과",
  "외과",
  "치과",
  "피부과",
  "성형외과",
  "이비인후과",
  "소아과",
  "신경과",
  "비뇨기과",
  "재활의학과",
  "가정의학과",
];

const specialty = [
  "병원 리모델링",
  "치과 인테리어",
  "소아과 인테리어",
  "피부과 인테리어",
  "성형외과 인테리어",
  "한의원 인테리어",
  "재활센터 인테리어",
  "응급실 인테리어",
  "검사실 인테리어",
];

const companyList = [
  {
    name: "디자인본어비",
    url: "www.dbornabe.com",
    description:
      "(주)디자인본어비는 국내(서울, 대구)사무소와 해외(인도네시아 자카르타)사무소를 둔 '디자인 및 혁신' 스튜디오입니다.",
    like: 1,
    view: 10,
    date: "20230810",
  },
  {
    name: "와플레이스",
    url: "waplace.co.kr",
    description:
      "병원인테리어 전문 와플레이스. 병원 인테리어 유지, 보수, 관리 모두 와플레이스가 해드립니다.",
    like: 1,
    view: 18,
    date: "20230901",
  },
  {
    name: "디자인에이드",
    url: "design-aid.co.kr",
    description:
      "현 장 명 : 제주 요양원 디자인 설계규모 : 약 500평현장 위치 : 제주도 제주시 연동설계 일정 : 2025년 05월 ~ 2025년 06월",
    like: 1,
    view: 8,
    date: "20230715",
  },
  {
    name: "엘레브인테리어",
    url: "blog.naver.com",
    description: "부산인테리어 상담문의 무료3D시안, 무료견적 가능합니다.",
    like: 1,
    view: 3,
    date: "20230805",
  },
  {
    name: "제주인디자인",
    url: "indesign.im",
    description:
      "제주병원인테리어, 치과, 미용실, 상업공간, 제주 인테리어, 인디자인 M.010-2696-3003",
    like: 1,
    view: 5,
    date: "20230820",
  },
  {
    name: "알씨컴퍼니",
    url: "blog.naver.com",
    description: "",
    like: 1,
    view: 2,
    date: "20230701",
  },
  {
    name: "디자인팩토리",
    url: "blog.naver.com",
    description: "",
    like: 1,
    view: 3,
    date: "20230625",
  },
  {
    name: "제주아라디자인",
    url: "",
    description: "",
    like: 1,
    view: 0,
    date: "20230615",
  },
];

export default function Page() {
  const [sort, setSort] = useState("latest");
  const [searchName, setSearchName] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);

  const [selectedPlace, setSelectedPlace] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState([]);
  const [selectedSpecialty, setSelectedSpecialty] = useState([]);

  function toggleSelection(arr, setArr, value) {
    if (arr.includes(value)) {
      setArr(arr.filter((v) => v !== value));
    } else {
      setArr([...arr, value]);
    }
  }

  const filteredList = useMemo(() => {
    let filtered = companyList.filter((c) =>
      c.name.toLowerCase().includes(searchName.toLowerCase().trim())
    );

    if (selectedPlace.length > 0) {
      filtered = filtered.filter((c) =>
        selectedPlace.some((p) => c.description.includes(p))
      );
    }
    if (selectedDepartment.length > 0) {
      filtered = filtered.filter((c) =>
        selectedDepartment.some((d) => c.description.includes(d))
      );
    }
    if (selectedSpecialty.length > 0) {
      filtered = filtered.filter((c) =>
        selectedSpecialty.some((s) => c.description.includes(s))
      );
    }

    switch (sort) {
      case "like":
        filtered = filtered.slice().sort((a, b) => b.like - a.like);
        break;
      case "view":
        filtered = filtered.slice().sort((a, b) => b.view - a.view);
        break;
      case "recommend":
        filtered = filtered
          .slice()
          .sort((a, b) => b.like + b.view - (a.like + a.view));
        break;
      case "latest":
      default:
        filtered = filtered
          .slice()
          .sort((a, b) => b.date.localeCompare(a.date));
        break;
    }
    return filtered;
  }, [
    searchName,
    sort,
    selectedPlace,
    selectedDepartment,
    selectedSpecialty,
    companyList,
  ]);

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  function filterItem(name, selectedArray, setSelected) {
    const selected = selectedArray.includes(name);
    return (
      <button
        key={name}
        onClick={() => toggleSelection(selectedArray, setSelected, name)}
        className={`py-1 px-3 rounded-full border text-sm cursor-pointer transition whitespace-nowrap select-none ${
          selected
            ? "bg-blue-600 text-white border-blue-600"
            : "bg-white text-gray-600 border-gray-300 hover:bg-blue-100"
        }`}
      >
        {name}
      </button>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow w-full max-w-[1400px]:px-0 mx-auto sm:px-6 px-4 py-10">
        <MainSlide />

        {/* 필터 영역 */}
        <section className="max-w-[1400px] mx-auto mt-10 space-y-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="flex flex-1 flex-col max-h-52 overflow-y-auto gap-2 border border-gray-200 rounded p-4 bg-white shadow-inner">
              <p className="w-full mb-3 font-semibold text-gray-700">지역별 검색</p>
              {place.map((d) => filterItem(d, selectedPlace, setSelectedPlace))}
            </div>
            <div className="flex flex-1 flex-col max-h-52 overflow-y-auto gap-2 border border-gray-200 rounded p-4 bg-white shadow-inner">
              <p className="mb-3 font-semibold text-gray-700">진료과별 검색</p>
              {department.map((d) =>
                filterItem(d, selectedDepartment, setSelectedDepartment)
              )}
            </div>
            <div className="flex flex-1 flex-col max-h-52 overflow-y-auto gap-2 border border-gray-200 rounded p-4 bg-white shadow-inner">
              <p className="w-full mb-3 font-semibold text-gray-700">전문영역별 검색</p>
              {specialty.map((d) =>
                filterItem(d, selectedSpecialty, setSelectedSpecialty)
              )}
            </div>
          </div>

        {/* 이름 검색 */}
        <div className="max-w-sm mx-auto mt-10 flex flex-col items-center">
          <label
            htmlFor="nameSearch"
            className="mb-2 text-gray-700 font-semibold"
          >
            이름 검색
          </label>
          <input
            id="nameSearch"
            type="text"
            placeholder="이름을 입력하세요"
            className="border border-gray-300 rounded-md p-2 w-full max-w-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
          />
        </div>

        {/* 정렬 및 총 개수 표시 */}
        <div  className="bg-gray-100 w-full py-8 px-6 sticky top-0 z-10">
          <div className="flex items-center justify-between max-w-3xl mx-auto mt-8">
            <p className="text-gray-700 font-semibold">총 {filteredList.length}개 업체</p>
            <div className="flex gap-3 flex-wrap">
              {[
                { id: "latest", label: "최신순" },
                { id: "recommend", label: "다모아 추천순" },
                { id: "like", label: "좋아요순" },
                { id: "view", label: "조회순" },
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setSort(btn.id)}
                  className={`px-4 py-1 rounded border transition whitespace-nowrap ${
                    sort === btn.id
                      ? "bg-blue-600 text-white"
                      : "bg-white text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* 업체 리스트 */}
          <div className="space-y-6 max-w-3xl mx-auto mt-6">
            {filteredList.slice(0, visibleCount).map((c, idx) => (
              <div
                key={c.name + idx}
                className="flex flex-col sm:flex-row items-start p-4 bg-white rounded-xl shadow border border-gray-100 hover:border-blue-300 transition"
              >
                {/* 업체 정보 */}
                <div className="flex-1">
                  <div className="flex items-center flex-wrap mb-1 gap-2">
                    <span className="font-bold text-blue-700">{c.name}</span>
                    {c.url && (
                      <a
                        href={`https://${c.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-green-700 underline"
                      >
                        {c.url}
                      </a>
                    )}
                  </div>
                  <div className="text-sm text-gray-600 leading-snug">
                    {c.description || "설명이 없습니다."}
                  </div>

                  {/* 좋아요/조회수 */}
                  <div className="flex gap-4 mt-2 text-xs text-gray-400 items-center">
                    <span>❤ {c.like}</span>
                    <span>👁️ {c.view}</span>
                  </div>
                </div>

                {/* 우측 썸네일(이미지 자리) */}
                <div className="mt-4 sm:mt-0 sm:ml-6 w-[60px] h-[60px] flex items-center justify-center bg-gray-100 rounded shadow-sm flex-shrink-0">
                  <span className="text-blue-300 text-lg font-bold select-none">
                    DamoA
                  </span>
                </div>
              </div>
            ))}
            {/* 더보기 버튼 */}
            {visibleCount < filteredList.length && (
              <button
                onClick={handleShowMore}
                className="block mx-auto mt-8 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
              >
                더보기
              </button>
            )}
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
  );
 }
