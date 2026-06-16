import Button from "@/components/ui/Button";

interface Props {
    status: string;
}

export default function MachineActions({ status }: Props) {
    if (status === "running") {
        return (
            <div className="flex gap-2">
                <Button>Open IDE</Button>

                <Button variant="outline">Restart</Button>

                <Button variant="danger">Stop</Button>
            </div>
        );
    }

    return <Button>Start</Button>;
}
