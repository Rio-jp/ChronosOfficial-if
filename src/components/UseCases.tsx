"use client";

import Image from "next/image";
import { Plus } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Downloads } from "./Hero";

export default function UseCases() {
    const { t, language } = useLanguage();
    return <>
        <section id="use-cases" className="block-section wrap">
            <div>
                <div className="eyebrow">03 &nbsp; / &nbsp; Use cases</div>
                <h2>{t.useCases.title}</h2>
            </div>
            <div>
                {t.useCases.items.map(({ title, desc }, i) =>
                    <details key={i} open={i === 0}>
                        <summary><span>0{i + 1}</span>{title.replace(/^\d+\s*/, "")}<Plus size={20} /></summary>
                        <p>{desc}</p>
                    </details>
                )}
            </div>
        </section>
        <section className="closing">
            <Image src="/ChronosOfficial-if/chronos.svg" width={66} height={66} alt="" />
            <h2>{language === "ja" ? "Chronos を始める" : "Get started with Chronos"}</h2>
            <p>Windows 10 / 11 &nbsp; · &nbsp; x64 &nbsp; · &nbsp; {language === "ja" ? "無料" : "Free"}</p>
            <Downloads />
            <small>{t.hero.portableNote}</small>
        </section>
    </>;
}
