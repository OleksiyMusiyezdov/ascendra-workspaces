import { NavLink, Outlet } from "react-router-dom";

export default function DeveloperLayout() {
    return (
        <div className="min-h-screen bg-slate-50">
            <header className="border-b border-slate-200 bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
                    <h1 className="text-2xl font-bold">Ascendra Workspaces</h1>

                    <NavLink to="/developer/machines" className="font-medium">
                        My Machines
                    </NavLink>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-8 py-8">
                <Outlet />
            </main>
        </div>
    );
}
