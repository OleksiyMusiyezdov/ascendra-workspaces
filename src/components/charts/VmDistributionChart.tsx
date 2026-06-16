export default function VmDistributionChart() {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-6 ">
            <h2 className="mb-6 text-lg font-semibold">VM Distribution</h2>

            <div className="space-y-4">
                <div className="flex items-center justify-between ">
                    <span>Idle</span>

                    <span className="font-semibold">4</span>
                </div>

                <div className="flex items-center justify-between">
                    <span>Healthy</span>

                    <span className="font-semibold">18</span>
                </div>

                <div className="flex items-center justify-between">
                    <span>Hot</span>

                    <span className="font-semibold">6</span>
                </div>
            </div>
        </div>
    );
}
