import { apiClient } from "@/api/client";
import type { VM } from "@/types/vm";

export function getMyMachines() {
    return apiClient<VM[]>( "/api/my-vms" );
}