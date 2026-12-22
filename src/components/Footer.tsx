"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="relative z-10 border-t border-white/10 bg-[#0a0b16] py-10">
            <div className="mx-auto max-w-7xl px-6">
                <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
                    <div className="flex items-center gap-2">
                        <Image src="/ChronosOfficial-if/chronos.svg" alt="" width={28} height={28} />
                        <span className="text-xl font-bold text-white">Chronos</span>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
                        <Link href="/privacy" className="hover:text-white">{t.footer.privacy}</Link>
                        <Link href="/terms" className="hover:text-white">{t.footer.terms}</Link>
                        <a href="https://x.com/rio_engineer" target="_blank" rel="noopener noreferrer" className="hover:text-white">{t.footer.contact}</a>
                    </div>
                    <div className="text-sm text-gray-400">
                        © {new Date().getFullYear()} {t.footer.rights}
                    </div>
                </div>
            </div>
        </footer>
    );
}
