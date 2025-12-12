import { useMemo } from "react";
import { useSelector } from "react-redux";

import { useCreateRoundMutation, useGetRoundsQuery } from "~/api/roundsSlice";
import { selectIsAdminRole } from "~/features/user/loginSlice";

import RoundCard from "./RoundCard";
import Header from "./Header";

function CreateRoundButton() {
    const [createRound] = useCreateRoundMutation();

    const handleCreateRound = () => {
        createRound();
    };

    return (
        <button type="button" onClick={handleCreateRound}>
            Создать раунд
        </button>
    );
}

export default function Rounds() {
    const { data, error, isLoading } = useGetRoundsQuery();
    const isAdminRole = useSelector(selectIsAdminRole)

    const nowTime = useMemo(() => (
        new Date().toISOString()
    ), []);

    return (
      <section className="grid grid-rows-1 gap-4">
          <Header>Список РАУНДОВ</Header>
          <main>
              {isAdminRole && <CreateRoundButton />}
              {!(error || isLoading || !data.data.length) && (
                  <ul className="grid gap-4 m-4 max-w-lg m-auto">
                      {data.data.map((item, index) => (
                          <RoundCard key={item.id} round={item} nowTime={nowTime} />
                      ))}
                  </ul>
              )}
          </main>
      </section>
  );
}
