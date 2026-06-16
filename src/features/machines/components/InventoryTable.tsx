import Badge from "@/components/ui/Badge";
import { users } from "@/mocks/data/users";
import { vms } from "@/mocks/data/vms";
import type { VMStatus } from "@/types/vm";

const badgeVariant: Record<VMStatus, "success" | "warning" | "secondary" | "destructive"> = {
    running: "success",
    stopped: "secondary",
    starting: "warning",
    stopping: "warning",
    error: "destructive"
};

export default function InventoryTable() {
    return (
        <div className="mt-8 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full">
                <thead className=" border-b border-slate-200  bg-slate-50">
                    <tr>
                        <th className=" px-6 py-4 text-left text-sm font-semibold">VM</th>

                        <th className=" px-6 py-4 text-left text-sm font-semibold">Owner</th>

                        <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>

                        <th className="px-6 py-4 text-left text-sm font-semibold">CPU</th>

                        <th className="px-6 py-4 text-left text-sm font-semibold">RAM</th>

                        <th className="px-6 py-4 text-left text-sm font-semibold">Disk</th>
                    </tr>
                </thead>

                <tbody>
                    {vms.map((vm) => {
                        const owner = users.find((user) => user.id === vm.ownerId);

                        return (
                            <tr key={vm.id} className="border-b border-slate-100 hover:bg-slate-50">
                                <td className="px-6 py-5 font-medium">{vm.name}</td>

                                <td className="px-6 py-5 text-slate-600">
                                    {owner?.name ?? "Unknown"}
                                </td>

                                <td className="px-6 py-5">
                                    <Badge variant={badgeVariant[vm.status]}>{vm.status}</Badge>
                                </td>

                                <td className="px-6 py-5 text-slate-600">{vm.cpuUsagePercent}%</td>

                                <td className="px-6 py-5 text-slate-600">
                                    {vm.memoryUsagePercent}%
                                </td>

                                <td className="px-6 py-5 text-slate-600">{vm.diskUsagePercent}%</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
