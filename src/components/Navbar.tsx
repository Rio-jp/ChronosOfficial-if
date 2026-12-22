"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { release } from "./Hero";

export default function Navbar() {
    const { t, language, setLanguage } = useLanguage();
    return <header className="topbar">
        <div className="wrap">
            <Link href="/" className="wordmark">
                <Image src="/ChronosOfficial-if/chronos.svg" alt="" width={30} height={30} priority />Chronos
            </Link>
            <nav>
                <Link href="/#features">{t.nav.features}</Link>
                <Link href="/#why">{t.nav.screenshots}</Link>
                <Link href="/#use-cases">{t.nav.useCases}</Link>
            </nav>
            <div className="utilities">
                <button onClick={() => setLanguage(language === "ja" ? "en" : "ja")}>
                    {language === "ja" ? "English" : "日本語"}
                </button>
                <a href={release + "Chronos-Setup.exe"}>{t.nav.download} ↓</a>
            </div>
        </div>
    </header>;
}
