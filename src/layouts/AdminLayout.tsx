import { Activity, FileStack, LayoutDashboard, Server } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

const navItems = [
    {
        to: "/admin/overview",
        label: "Overview",
        icon: LayoutDashboard
    },
    {
        to: "/admin/inventory",
        label: "Inventory",
        icon: Server
    },
    {
        to: "/admin/utilization",
        label: "Utilization",
        icon: Activity
    },
    {
        to: "/admin/templates",
        label: "Templates",
        icon: FileStack
    }
];

export default function AdminLayout() {
    return (
        <div className="flex min-h-screen">
            <aside className="w-64 border-r border-slate-200 bg-white p-6">
                <h1 className="mb-8 text-2xl font-bold">Ascendra Admin</h1>

                <nav className="space-y-2">
                    {navItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-lg px-4 py-3 transition-colors
                                        ${
                                            isActive
                                                ? "bg-slate-900 text-white"
                                                : "hover:bg-slate-100"
                                        }
                                    `
                                }
                            >
                                <Icon size={18} />

                                {item.label}
                            </NavLink>
                        );
                    })}
                </nav>
            </aside>

            <main className="flex-1 bg-slate-50 p-8">
                <Outlet />
            </main>
        </div>
    );
}
