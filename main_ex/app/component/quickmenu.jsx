"use client";

import { useState } from "react";

const quickMenuTexts = {
    header: "퀵메뉴",
    description: "무료 도면 가능\n도면을 직접 수정 하세요\n병원 인테리어 다모아",
    links: [
        {
            id: "designTool",
            label: "설계툴",
            href: "#"
        }, {
            id: "checklist",
            label: "현장 체크 리스트",
            href: "#"
        }, {
            id: "openingChecklist",
            label: "개원 준비 체크 리스트",
            href: "#"
        }, {
            id: "estimateRequest",
            label: "견적 의뢰",
            href: "#"
        }
    ],
    toggleOpenTitle: "퀵메뉴 열기",
    toggleCloseTitle: "숨기기"
};

export default function QuickMenu() {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div>
        {/* 퀵메뉴 패널 */}
        <div className={`fixed top-16 left-0 z-50 flex flex-col bg-white border border-gray-300 shadow-lg rounded-r-lg transition-transform duration-300 ${
            isOpen ? 'translate-x-0' : '-translate-x-full'
        } w-60 sm:w-72 select-none`}>
            {/* 헤더 */}
            <div className="flex items-center justify-between bg-gray-100 px-4 py-2 border-b border-gray-300 text-gray-700 font-semibold text-lg">
            <span>{quickMenuTexts.header}</span>
            <button
                onClick={() => setIsOpen(false)}
                title={quickMenuTexts.toggleCloseTitle}
                className="text-gray-600 hover:text-gray-900 transition"
                aria-label={quickMenuTexts.toggleCloseTitle}
            >
                <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
                >
                <polyline points="9 18 15 12 9 6" />
                </svg>
            </button>
            </div>

            {/* 설명 */}
            <div className="p-4 text-gray-700 whitespace-pre-line text-sm">
            {quickMenuTexts.description}
            </div>

            {/* 링크 목록 */}
            <nav className="flex flex-col space-y-2 px-4 pb-4">
            {quickMenuTexts.links.map((link) => (
                <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-medium text-sm"
                >
                {/* FontAwesome list-alt icon substitute */}
                <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>{link.label}</span>
                </a>
            ))}
            </nav>
        </div>

        {/* 퀵메뉴 토글 버튼 */}
        {!isOpen && (
            <button
            onClick={() => setIsOpen(true)}
            title={quickMenuTexts.toggleOpenTitle}
            aria-label={quickMenuTexts.toggleOpenTitle}
            className="fixed top-20 left-0 z-40 flex items-center gap-1 bg-blue-600 text-white px-3 py-2 rounded-r-lg shadow-lg cursor-pointer hover:bg-blue-700 transition select-none"
            >
            <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <polyline points="15 18 9 12 15 6" />
            </svg>
            <span>{quickMenuTexts.header}</span>
            </button>
        )}
        </div>
    );
}
