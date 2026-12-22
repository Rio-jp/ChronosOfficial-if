"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { bindHero } from "./heroMotion";

export const release = "https://github.com/Rio-jp/ChronosOfficial-if/releases/latest/download/";

export function Downloads({ secondary }: { secondary?: "features" | "why" }) {
    const { t, language } = useLanguage();
    return <div className="downloads">
        <div className="action-row">
            <a className="install" href={release + "Chronos-Setup.exe"} title={t.hero.download}>
                <svg width="16" height="16" viewBox="0 0 17 17" fill="currentColor" aria-hidden>
                    <path d="M0 0h8v8H0zM9 0h8v8H9zM0 9h8v8H0zM9 9h8v8H9z" />
                </svg>
                {language === "ja" ? "Windows 版を入手" : "Get for Windows"}
            </a>
            {secondary && <a href={"#" + secondary}>
                {secondary === "features" ? t.nav.features : t.nav.screenshots}<ArrowUpRight size={16} />
            </a>}
        </div>
        <a className="portable" href={release + "Chronos-Portable.zip"} title={t.hero.portableNote}>
            {language === "ja" ? "インストール不要の ZIP 版" : "Portable version (ZIP)"} ↓
        </a>
    </div>;
}

export default function Hero() {
    const { t, language } = useLanguage();
    const section = useRef<HTMLElement>(null);
    const ja = language === "ja";
    useEffect(() => bindHero(section.current!), []);
    return <section className="hero animated" ref={section}>
        <div className="hero-stage">
            <canvas aria-hidden="true" />
            <div className="wrap hero-inner">
                <div className="intro">
                    <div className="eyebrow">Local-first &nbsp; / &nbsp; Project management</div>
                    <h1>Chronos</h1>
                    <h2>{ja ? <>これまでの実績も、<br />これからの計画も。</> : <>See what’s done.<br />Plan what’s next.</>}</h2>
                    <p>{ja ? <>チームの進捗が見える、<br />社内で使えるプロジェクト管理アプリ。</> : <>Track projects together.<br />Keep your data on your own network.</>}</p>
                    <Downloads secondary="why" />
                </div>
                <div className="timeline">
                    {["Past", "Present", "Future"].map((time, i) => <div key={time}>
                        <span>0{i + 1} &nbsp; {time}</span>
                        {(ja ? ["実績を振り返る", "進捗をつかむ", "予定を立てる"] : ["Review work", "Track progress", "Plan ahead"])[i]}
                    </div>)}
                </div>
            </div>
            <div className="message">
                <div className="eyebrow">Local-first &nbsp; / &nbsp; Project management</div>
                <h2>{ja ? <>チームの時間を、<span>ひとつに。</span></> : <>One team. <span>One timeline.</span></>}</h2>
                <p>{ja ? <>予定も実績も、ひとつのガントチャートに。<br />データは社内に置いたまま、チームで共有。</> : <>Compare plans and actuals on one Gantt chart.<br />Share it on your local network.</>}</p>
                <Downloads secondary="features" />
            </div>
            <div className="product">
                <Image src="/ChronosOfficial-if/screenshot-gantt.png" alt={t.showcase.items[0].title} width={1600} height={860} priority />
            </div>
            <button className="cue" aria-label={ja ? "次の画面へ" : "Next view"}><ArrowDown size={18} /></button>
        </div>
    </section>;
}
