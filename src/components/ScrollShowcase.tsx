"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const images = ["gantt", "home", "tickets", "summary"];

export default function ScrollShowcase() {
    const { t, language } = useLanguage();
    const [selected, select] = useState(0);
    const dialog = useRef<HTMLDialogElement>(null);
    const ja = language === "ja";
    const { title, desc } = t.showcase.items[selected];
    const url = "/ChronosOfficial-if/screenshot-" + images[selected] + ".png";

    return <section id="why" className="block-section wrap">
        <div className="eyebrow">02 &nbsp; / &nbsp; Product tour</div>
        <h2>{ja ? "Chronos の画面" : "Explore Chronos"}</h2>
        <div className="switcher" role="group" aria-label={t.nav.screenshots}>
            {t.showcase.items.map((item, i) =>
                <button key={i} aria-pressed={selected === i} onClick={() => select(i)}>{item.title}</button>)}
        </div>
        <p aria-live="polite">{desc}</p>
        <button className="gallery" onClick={() => dialog.current?.showModal()}
            aria-label={ja ? title + "を拡大" : "Enlarge " + title}>
            <Image key={url} src={url} alt={title} width={1600} height={860} />
            <Expand size={20} />
        </button>
        <dialog ref={dialog} aria-label={title} onClick={e => {
            if (e.target === dialog.current) dialog.current.close();
        }}>
            <button onClick={() => dialog.current?.close()} aria-label={ja ? "閉じる" : "Close"}><X /></button>
            <div><Image src={url} alt={title} width={1600} height={860} /></div>
        </dialog>
    </section>;
}
