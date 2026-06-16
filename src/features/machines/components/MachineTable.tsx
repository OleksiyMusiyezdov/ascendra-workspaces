import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState.tsx";
import ErrorState from "@/components/ui/ErrorState.tsx";
import LoadingState from "@/components/ui/LoadingState.tsx";
import type { VMStatus } from "@/types/vm";
import { Link } from "react-router-dom";
import { useMyMachines } from "../hooks/useMyMachines";
import MachineActions from "./MachineActions";

const badgeVariant: Record<VMStatus, "success" | "secondary" | "warning" | "destructive"> = {
    running: "success",
    stopped: "secondary",
    starting: "warning",
    stopping: "warning",
    error: "destructive"
};

export default function MachineTable() {
    const { data, isLoading, error } = useMyMachines();

    if (isLoading) return <LoadingState />;

    if (error) return <ErrorState message="Failed to load machines." />;

    if (!data?.length) {
        return (
            <EmptyState
                title="No machines"
                description="You don't have any virtual machines yet."
            />
        );
    }

    return (
        <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full">
                <thead className=" border-b border-slate-200 bg-slate-50">
                    <tr>
                        <th className=" px-6 py-4 text-left text-sm font-semibold">VM</th>

                        <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>

                        <th className="px-6 py-4 text-left text-sm font-semibold">CPU</th>

                        <th className="px-6 py-4 text-left text-sm font-semibold">RAM</th>

                        <th className="px-6 py-4 text-left text-sm font-semibold">Disk</th>

                        <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {data?.map((vm) => (
                        <tr key={vm.id} className="border-b border-slate-100 hover:bg-slate-50">
                            <td className="px-6 py-5 font-medium">
                                <Link
                                    to={`/developer/machines/${vm.id}`}
                                    className="hover:underline"
                                >
                                    {vm.name}
                                </Link>
                            </td>

                            <td className="px-6 py-5">
                                <Badge variant={badgeVariant[vm.status]}>{vm.status}</Badge>
                            </td>

                            <td className="px-6 py-5 text-slate-600">{vm.cpuUsagePercent}%</td>

                            <td className="px-6 py-5 text-slate-600">{vm.memoryUsagePercent}%</td>

                            <td className="px-6 py-5 text-slate-600">{vm.diskUsagePercent}%</td>

                            <td className="px-6 py-5">
                                <MachineActions status={vm.status} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
