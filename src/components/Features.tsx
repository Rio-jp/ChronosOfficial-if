"use client";

import { Users, CalendarCheck, Globe, Ticket, FileSpreadsheet, ChartGantt } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const icons = [ChartGantt, CalendarCheck, Ticket, Users, FileSpreadsheet, Globe];

export default function Features() {
    const { t } = useLanguage();
    return <section className="block-section wrap" id="features">
        <div className="eyebrow">01 &nbsp; / &nbsp; Features</div>
        <h2>{t.features.title}</h2>
        <p>{t.features.subtitle}</p>
        <div className="feature-grid">
            {t.features.items.map(({ title, desc }, i) => {
                const Icon = icons[i];
                return <article key={i}>
                    <Icon aria-hidden size={25} strokeWidth={1.6} />
                    <h3>{title}</h3>
                    <p>{desc}</p>
                    {i === 0 && <div className="mini-gantt" aria-hidden>
                        <i /><i /><i /><i />
                    </div>}
                </article>;
            })}
        </div>
    </section>;
}
