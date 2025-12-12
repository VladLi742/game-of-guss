import { Link } from "react-router";

import type { Round } from "~/api/roundsSlice";
import { useMemo } from "react";

export interface roundCardProps {
    round: Round,
    nowTime: string,
}

const DATE_OPTIONS: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
};

export function whatsStatus(round: Round, nowTime: string) {
    const startTime = new Date(round.startTime).toISOString();
    const endTime = new Date(round.endTime).toISOString();

    if (startTime <= nowTime && nowTime < endTime) return 'active';
    if (startTime >= nowTime)return 'cooldown';
    if (nowTime >= endTime)return 'ended';
}

export default function RoundCard({ round, nowTime }: roundCardProps) {
    const status = useMemo(() => {
        switch (whatsStatus(round, nowTime)) {
            case "active": return "Активен";
            case "cooldown": return "Cooldown";
            case "ended": return "Завершен";
            default: break;
        }
    }, []);

    const startTimeVisible = new Date(new Date(round.startTime).toISOString()).toLocaleDateString('ru-EU', DATE_OPTIONS);
    const endTimeVisible = new Date(new Date(round.endTime).toISOString()).toLocaleDateString('ru-EU', DATE_OPTIONS);

    return (
        <li>
            <Link className="grid grid-rows-6 border rounded px-3 py-1" to={`/rounds/${round?.id}`}>
                <div className="row-span-2">
                    <span className="font-medium">Round ID: </span>
                    <span>{round.id}</span>
                </div>
                <div className="row-span-1">
                    <span className="font-medium">Start: </span>
                    <span>{startTimeVisible}</span>
                </div>
                <div className="row-span-1">
                    <span className="font-medium">End: </span>
                    <span>{endTimeVisible}</span>
                </div>
                <div className="row-span-2 row-start-6">
                    <span className="font-medium">Статус: </span>
                    <span>{status}</span>
                </div>
            </Link>
        </li>
    );
}
