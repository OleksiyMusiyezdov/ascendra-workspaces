import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: false,
            refetchOnWindowFocus: false,
            staleTime: 60 * 1000
        }
    }
});

async function enableMocking() {
    if (import.meta.env.DEV) {
        const { worker } = await import("@/mocks/browser");

        await worker.start({
            onUnhandledRequest: "bypass",
            quiet: true
        });
    }
}

enableMocking().then(() => {
    ReactDOM.createRoot(document.getElementById("root")!).render(
        <QueryClientProvider client={queryClient}>
            <App />
        </QueryClientProvider>
    );
});
