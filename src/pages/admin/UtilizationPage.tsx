import CpuUtilizationChart from "@/components/charts/CpuUtilizationChart";
import MemoryUtilizationChart from "@/components/charts/MemoryUtilizationChart";
import VmDistributionChart from "@/components/charts/VmDistributionChart";

export default function UtilizationPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold">Utilization</h1>

            <p className="mt-2 text-slate-500">Monitor infrastructure utilization.</p>

            <div className="mt-8 grid gap-6">
                <CpuUtilizationChart />

                <MemoryUtilizationChart />

                <VmDistributionChart />
            </div>
        </div>
    );
}
