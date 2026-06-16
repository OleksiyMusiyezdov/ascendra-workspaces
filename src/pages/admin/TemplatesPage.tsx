import CreateTemplateForm from "@/features/templates/components/CreateTemplateForm";
import TemplatesTable from "@/features/templates/components/TemplatesTable";

export default function TemplatesPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold">Templates</h1>

            <p className="mt-2 text-slate-500">Manage VM templates.</p>

            <div className="mt-8">
                <TemplatesTable />
            </div>

            <CreateTemplateForm />
        </div>
    );
}
