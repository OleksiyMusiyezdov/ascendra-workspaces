export type VMStatus = "running" | "stopped" | "starting" | "stopping" | "error";

export interface VM {
    id: string;
    name: string;
    ownerId: string;
    templateId: string;
    status: VMStatus;
    cpuUsagePercent: number;
    memoryUsagePercent: number;
    diskUsagePercent: number;
}
