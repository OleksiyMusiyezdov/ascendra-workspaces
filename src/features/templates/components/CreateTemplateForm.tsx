import Button from "@/components/ui/Button";

export default function CreateTemplateForm() {
    return (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="mb-6 text-xl font-semibold ">Create Template</h2>

            <div className="grid grid-cols-2 gap-6">
                <input
                    placeholder="Name"
                    className="rounded-lg border border-slate-200 px-4 py-2"
                />

                <input
                    placeholder="Base Image"
                    className="rounded-lg border border-slate-200 px-4 py-2"
                />

                <input
                    placeholder="CPU"
                    type="number"
                    className="rounded-lg border border-slate-200 px-4 py-2"
                />

                <input
                    placeholder="Memory"
                    type="number"
                    className="rounded-lg border border-slate-200 px-4 py-2"
                />

                <input
                    placeholder="Disk"
                    type="number"
                    className="rounded-lg border border-slate-200 px-4 py-2"
                />
            </div>

            <div className="mt-6">
                <Button>Create Template</Button>
            </div>
        </div>
    );
}
