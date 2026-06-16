import { http, HttpResponse, delay } from "msw";
import { vms } from "./data/vms";

export const handlers = [
    http.get(
        "/api/my-vms",
        async () => {
            await delay(700);
            return HttpResponse.json(vms);
        }
    )
];