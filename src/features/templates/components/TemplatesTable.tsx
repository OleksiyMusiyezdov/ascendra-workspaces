import Button from "@/components/ui/Button.tsx";
import { templates } from "@/mocks/data/templates";

export default function TemplatesTable() {
    return (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full">
                <thead className="border-b border-slate-200 bg-slate-50">
                    <tr>
                        <th className="px-6 py-4 text-left">Name</th>

                        <th className="px-6 py-4 text-left">CPU</th>

                        <th className="px-6 py-4 text-left">Memory</th>

                        <th className="px-6 py-4 text-left">Disk</th>

                        <th className="px-6 py-4 text-left">Base Image</th>

                        <th className="px-6 py-4 text-left">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {templates.map((template) => (
                        <tr
                            key={template.id}
                            className=" border-b border-slate-100 hover:bg-slate-50"
                        >
                            <td className="px-6 py-5 font-medium">{template.name}</td>

                            <td className="px-6 py-5">{template.vCpu}</td>

                            <td className="px-6 py-5">
                                {template.memoryGb}
                                GB
                            </td>

                            <td className="px-6 py-5">
                                {template.diskSizeGb}
                                GB
                            </td>

                            <td className="px-6 py-5 text-slate-600">{template.baseImage}</td>

                            <td className="px-6 py-5">
                                <Button
                                    variant="outline"
                                    onClick={() => {
                                        alert("Edit template is not implemented yet.");
                                    }}
                                >
                                    Edit
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
