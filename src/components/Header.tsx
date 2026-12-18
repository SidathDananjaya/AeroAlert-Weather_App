"use client";

import Image from "next/image";
import Link from "next/link";
import logo from "../images/aeroalert_logo.png";
import SearchBar from "./SearchBar";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
    return (
        <header className="sticky top-0 z-40 mx-auto w-full max-w-6xl px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8">
            <div className="glass flex flex-wrap items-center gap-x-3 gap-y-3 rounded-2xl px-3 py-2.5 sm:px-4">
                <Link
                    href="/"
                    className="flex items-center gap-2.5 rounded-xl pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                    <Image src={logo} alt="" width={36} height={36} priority className="h-8 w-8 sm:h-9 sm:w-9" />
                    <span className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                        Aero<span className="text-gradient">Alert</span>
                    </span>
                </Link>

                {/* Full-width second row on phones, inline on tablets and up */}
                <div className="order-last w-full md:order-none md:ml-auto md:w-auto md:min-w-[20rem] md:max-w-md md:flex-1">
                    <SearchBar />
                </div>

                <div className="ml-auto flex items-center md:ml-0">
                    <ThemeToggle />
                </div>
            </div>
        </header>
    );
}
