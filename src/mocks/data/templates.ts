import type { VMTemplate } from "@/types/template";

export const templates: VMTemplate[] = [
    {
        id: "1",
        name: "Frontend",
        description: "React development environment",
        baseImage: "ubuntu-22.04",
        vCpu: 4,
        memoryGb: 8,
        diskSizeGb: 100
    },
    {
        id: "2",
        name: "Backend",
        description: "Node.js backend environment",
        baseImage: "ubuntu-22.04",
        vCpu: 8,
        memoryGb: 16,
        diskSizeGb: 200
    },
    {
        id: "3",
        name: "Analytics",
        description: "Python analytics environment",
        baseImage: "ubuntu-22.04",
        vCpu: 16,
        memoryGb: 32,
        diskSizeGb: 500
    }
];
