interface Props {
    title: string;
    description: string;
}

export default function EmptyState({ title, description }: Props) {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
            <h2 className="text-lg font-semibold">{title}</h2>

            <p className="mt-2 text-slate-500">{description}</p>
        </div>
    );
}
