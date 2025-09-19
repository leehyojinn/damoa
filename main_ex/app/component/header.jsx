'use client';

import Link from "next/link";
import QuickMenu from "./quickmenu";
import {useState} from "react";
import { usePathname } from "next/navigation";

const navItems = [
    {
        name: "사진",
        href: "/"
    }, {
        name: "자료실",
        href: "/"
    }, {
        name: "견적의뢰",
        href: "/"
    }, {
        name: "플래너 요청",
        href: "/"
    }, {
        name: "editor",
        href: "/editor"
    }
];

const authButtons = [
    {
        name: "로그인",
        href: "/"
    }, {
        name: "회원가입",
        href: "/"
    }
];

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    return (
        <header
            className="max-w-[1400px] mx-auto px-4 bg-white border-b-2 flex items-center justify-between w-full relative sm:px-6 lg:px-0 py-4 ">
            {/* Logo & Title */}
            <Link href="/">
                <div className="flex items-center flex-1 space-x-2 flex-shrink-0">
                    <img
                        className="max-w-[180px] h-auto"
                        src="../bi-logo-wide-blue.svg"
                        alt="logo"/>
                </div>
            </Link>

            {/* Desktop Navigation */}
            <nav
                className="hidden md:flex items-center space-x-6 lg:space-x-8 flex-1 justify-end">
                {
                    navItems.map((item) => (
                        <Link key={item.name} href={item.href}>
                            <div
                                className="text-gray-700 text-center hover:text-blue-500 cursor-pointer whitespace-nowrap">
                                {item.name}
                            </div>
                        </Link>
                    ))
                }

                <div className="flex space-x-4 ml-6">
                    {
                        authButtons.map((btn) => (
                            <Link key={btn.name} href={btn.href}>
                                <button
                                    className="px-5 py-2 bg-blue-600 text-white rounded font-semibold hover:bg-blue-700 transition whitespace-nowrap">
                                    {btn.name}
                                </button>
                            </Link>
                        ))
                    }
                </div>
            </nav>

            {/* Mobile Hamburger Button */}
            <button
                className="md:hidden flex items-center ml-auto justify-center w-10 h-10 rounded-md bg-gray-100 hover:bg-gray-200 transition"
                aria-label="메뉴 열기"
                onClick={() => setMobileMenuOpen(true)}>
                <svg
                    className="w-6 h-6 text-gray-700"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round">
                    <line x1="3" y1="6" x2="21" y2="6"/>
                    <line x1="3" y1="12" x2="21" y2="12"/>
                    <line x1="3" y1="18" x2="21" y2="18"/>
                </svg>
            </button>

            {/* Mobile Slide-in Menu */}
            <div
                className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out
            ${mobileMenuOpen
                    ? "translate-x-0"
                    : "translate-x-full"}
        `}>
                {/* 닫기 버튼 */}
                <div className="flex justify-end p-4 border-b border-gray-200">
                    <button
                        aria-label="메뉴 닫기"
                        className="text-gray-700 hover:text-gray-900 transition"
                        onClick={() => setMobileMenuOpen(false)}>
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            viewBox="0 0 24 24"
                            strokeLinecap="round"
                            strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"/>
                            <line x1="6" y1="6" x2="18" y2="18"/>
                        </svg>
                    </button>
                </div>

                {/* 메뉴 항목 */}
                <nav className="flex flex-col gap-4 px-6 py-8">
                    {
                        navItems.map((item) => (
                            <Link key={item.name} href={item.href}>
                                <div
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-gray-700 hover:text-blue-600 font-medium">
                                    {item.name}
                                </div>
                            </Link>
                        ))
                    }
                    <div className="flex flex-col gap-3 mt-6">
                        {
                            authButtons.map((btn) => (
                                <Link key={btn.name} href={btn.href}>
                                    <button
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="w-full px-4 py-2 bg-blue-600 text-white rounded font-semibold hover:bg-blue-700 transition">
                                        {btn.name}
                                    </button>
                                </Link>
                            ))
                        }
                    </div>
                </nav>
            </div>

            {/* 퀵메뉴 */}
            {pathname === "/editor" ? null : <QuickMenu/>}
        </header>
    );
}
