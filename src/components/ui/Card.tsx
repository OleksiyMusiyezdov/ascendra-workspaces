import type { ReactNode } from "react";

interface Props {
    children: ReactNode;
    className?: string;
}

export function Card({ children, className = "" }: Props) {
    return (
        <div className={`rounded-xl border border-slate-200 bg-white p-6 shadow-sm ${className} `}>
            {children}
        </div>
    );
}

export function CardHeader({ children }: Props) {
    return <div className="mb-4">{children}</div>;
}

export function CardContent({ children }: Props) {
    return <div>{children}</div>;
}
