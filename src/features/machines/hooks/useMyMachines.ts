import { useQuery } from "@tanstack/react-query";
import { getMyMachines } from "../api/getMyMachines";

export function useMyMachines() {
    return useQuery({
        queryKey: ["my-machines"],
        queryFn: getMyMachines
    });
}