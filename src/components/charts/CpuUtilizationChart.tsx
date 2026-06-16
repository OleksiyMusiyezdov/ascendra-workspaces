import { utilizationData } from "@/mocks/data/fleet";
import {
    CartesianGrid,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from "recharts";

export default function CpuUtilizationChart() {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="mb-6 text-lg font-semibold">CPU Utilization</h2>

            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={utilizationData}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="time" />

                    <YAxis />

                    <Tooltip />

                    <Line type="monotone" dataKey="cpu" stroke="#0f172a" strokeWidth={3} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}
