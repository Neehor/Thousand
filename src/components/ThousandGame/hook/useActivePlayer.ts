import { usePlayersDataStateContext } from "../components/InitialGameStore/components/PlayersDataStore";
import type { Player, PlayerKey } from "../components/InitialGameStore/components/PlayersDataStore/types";

export function useActivePlayer(playerKey?: PlayerKey): Player {
    const { playersDataState } = usePlayersDataStateContext();

    const player = playersDataState[playerKey ?? playersDataState.activePlayer];

    if (!player) {
        throw new Error("Player does not exist");
    }

    return player;
}