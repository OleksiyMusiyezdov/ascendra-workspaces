import MachineTable from "@/features/machines/components/MachineTable";

export default function MyMachinesPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold">My Machines</h1>

            <p className="mt-2 text-slate-500">Manage your development environments.</p>

            <MachineTable />
        </div>
    );
}
