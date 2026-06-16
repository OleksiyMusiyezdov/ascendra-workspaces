import InventoryTable from "@/features/machines/components/InventoryTable";

export default function InventoryPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold">Inventory</h1>

            <p className="mt-2 text-slate-500">Manage all virtual machines in the fleet.</p>

            <InventoryTable />
        </div>
    );
}
