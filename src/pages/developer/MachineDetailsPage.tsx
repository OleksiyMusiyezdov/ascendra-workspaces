import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";

import LoadingState from "@/components/ui/LoadingState";

import { useMyMachines } from "@/features/machines/hooks/useMyMachines";
import { useParams } from "react-router-dom";

const badgeVariant = {
    running: "success",
    stopped: "secondary",
    starting: "warning",
    stopping: "warning",
    error: "destructive"
} as const;

export default function MachineDetailsPage() {
    const { id } = useParams();

    const { data, isLoading, error } = useMyMachines();

    if (isLoading) {
        return <LoadingState />;
    }

    if (error) {
        return <ErrorState message="Failed to load machine." />;
    }

    const vm = data?.find((vm) => vm.id === id);

    if (!vm) {
        return (
            <EmptyState
                title="Machine not found"
                description="The requested virtual machine does not exist."
            />
        );
    }

    return (
        <div>
            <h1 className="text-3xl font-bold">Machine Details</h1>

            <div className="mt-8 rounded-xl border border-slate-200 bg-white p-8">
                <div className="grid grid-cols-2 gap-y-8">
                    <div>
                        <p className="text-sm text-slate-500">Name</p>
                        <p className="mt-2 text-lg font-semibold">{vm.name}</p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Status</p>

                        <div className="mt-2">
                            <Badge variant={badgeVariant[vm.status]}>{vm.status}</Badge>
                        </div>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">CPU Usage</p>

                        <p className="mt-2 text-lg font-semibold">{vm.cpuUsagePercent}%</p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Memory Usage</p>

                        <p className="mt-2 text-lg font-semibold">{vm.memoryUsagePercent}%</p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Disk Usage</p>

                        <p className="mt-2 text-lg font-semibold">{vm.diskUsagePercent}%</p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">Template ID</p>

                        <p className="mt-2 text-lg font-semibold">{vm.templateId}</p>
                    </div>
                </div>

                <div className="mt-10 flex gap-3">
                    <Button>Open IDE</Button>

                    <Button variant="outline">Restart</Button>

                    <Button variant="danger">Stop</Button>
                </div>
            </div>
        </div>
    );
}
