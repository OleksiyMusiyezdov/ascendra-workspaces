import MetricCard from "@/components/ui/MetricCard.tsx";

export default function OverviewPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold">Overview</h1>

            <p className="mt-2 text-slate-500">Monitor infrastructure health and utilization.</p>

            <div className="mt-8 grid grid-cols-3 gap-6">
                <MetricCard title="Total VMs" value="128" />

                <MetricCard title="Running VMs" value="87" />

                <MetricCard title="Users" value="34" />

                <MetricCard title="CPU Usage" value="64%" />

                <MetricCard title="Memory Usage" value="58%" />

                <MetricCard title="Monthly Cost" value="$2,430" />
            </div>
        </div>
    );
}
