"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function KeyMetrics() {
    const { t } = useLanguage();
    return <dl className="metrics wrap">
        {Object.values(t.metrics).map(({ label, value }) =>
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        )}
    </dl>;
}
