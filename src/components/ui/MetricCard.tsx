import type { ReactNode } from "react";

interface Props {
    title: string;
    value: string | number;
    icon?: ReactNode;
}

export default function MetricCard({ title, value, icon }: Props) {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">{title}</p>
                {icon}
            </div>

            <h2 className="text-3xl font-bold text-slate-900">{value}</h2>
        </div>
    );
}
