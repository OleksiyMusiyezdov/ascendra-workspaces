import AdminLayout from "@/layouts/AdminLayout";
import DeveloperLayout from "@/layouts/DeveloperLayout";
import InventoryPage from "@/pages/admin/InventoryPage";
import OverviewPage from "@/pages/admin/OverviewPage";
import TemplatesPage from "@/pages/admin/TemplatesPage";
import UtilizationPage from "@/pages/admin/UtilizationPage";
import MachineDetailsPage from "@/pages/developer/MachineDetailsPage";
import MyMachinesPage from "@/pages/developer/MyMachinesPage";
import { createBrowserRouter, Navigate } from "react-router-dom";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Navigate to="/developer/machines" replace />
    },
    {
        path: "/developer",
        element: <DeveloperLayout />,
        children: [
            {
                path: "machines",
                element: <MyMachinesPage />
            },
            {
                path: "machines/:id",
                element: <MachineDetailsPage />
            }
        ]
    },
    {
        path: "/admin",
        element: <AdminLayout />,
        children: [
            {
                path: "overview",
                element: <OverviewPage />
            },
            {
                path: "inventory",
                element: <InventoryPage />
            },
            {
                path: "utilization",
                element: <UtilizationPage />
            },
            {
                path: "templates",
                element: <TemplatesPage />
            }
        ]
    }
]);
