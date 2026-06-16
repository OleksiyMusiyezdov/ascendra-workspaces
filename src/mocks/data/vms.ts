import type { VM } from "@/types/vm";

export const vms: VM[] = [
    {
        id: "1",
        name: "frontend-dev",
        ownerId: "1",
        templateId: "1",
        status: "running",
        cpuUsagePercent: 34,
        memoryUsagePercent: 58,
        diskUsagePercent: 67
    },
    {
        id: "2",
        name: "backend-dev",
        ownerId: "1",
        templateId: "2",
        status: "stopped",
        cpuUsagePercent: 0,
        memoryUsagePercent: 0,
        diskUsagePercent: 12
    },
    {
        id: "3",
        name: "analytics-dev",
        ownerId: "1",
        templateId: "3",
        status: "starting",
        cpuUsagePercent: 21,
        memoryUsagePercent: 34,
        diskUsagePercent: 48
    }
];
