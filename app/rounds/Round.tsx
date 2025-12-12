import Header from "~/rounds/Header";
import { useEffect, useMemo, useState } from "react";

import { whatsStatus } from "~/rounds/RoundCard";
import { useGetRoundDetailsQuery } from "~/api/roundsSlice";


function getRemainingTime(endTime: string) {
    const now = new Date();
    const end = new Date(endTime);

    if (end <= now) return "00:00";

    const diffMs = end - now;

    const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    const diffSeconds = Math.floor((diffMs % (1000 * 60)) / 1000);

    const minutes = diffMinutes.toString().padStart(2, '0');
    const seconds = diffSeconds.toString().padStart(2, '0');

    return `${minutes}:${seconds}`;
}

function ActiveRound({ data }) {
    const [timeLeft, setTimeLeft] = useState(getRemainingTime(data.round.endTime));

    useEffect(() => {
        const intervalId = setInterval(() => {
            setTimeLeft(getRemainingTime(data.round.endTime));
        }, 1000);

        return () => {
            clearInterval(intervalId);
        };
    }, []);


    return (
        <>
            <span>Раунд активен!</span>
            <span>До конца осталось: {timeLeft}</span>
            <span>Мои очки - {data.myStats.score}</span>
        </>
    );
}

interface RoundProps {
    id: string;
}

export default function Round({ id }: RoundProps) {
    const { data } = useGetRoundDetailsQuery(id);

    const nowTime = useMemo(() => (
        new Date().toISOString()
    ), []);

    console.log('Round.data', data)


    const cooldownContent = useMemo(() => {
        return (
            <>
                <span>Cooldown</span>
                <span>До начала раунда {}</span>
            </>
        )
    }, [])

    const endedContent = useMemo(() => {
        return (
            <>
                <div className="grid grid-cols-2">
                    <div>
                        <span>Всего</span>
                        <span>{}</span>
                    </div>
                    <div>
                        <span>Победитель - {}</span>
                        <span>{}</span>
                    </div>
                    <div>
                        <span>Мои очки</span>
                        <span>{}</span>
                    </div>
                </div>
            </>
        )
    }, [])

    const content = useMemo(() => {
        if (!data) return null;
        switch (whatsStatus(data.round, nowTime)) {
            case "active": return <ActiveRound data={data} />;
            case "cooldown": return cooldownContent;
            case "ended": return endedContent;
            default: break;
        }
    }, [data?.round])

    return (
        <>
            <Header>Раунды</Header>
            <main className="grid">
                {content}
            </main>
        </>
    );
}
