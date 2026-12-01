import type {PropsWithChildren} from "react";
import {PlayersDataStore} from "./components/PlayersDataStore";
import {StageDataStore} from "./components/StageDataStore";
import {GameDataStore} from "./components/GameDataStore";

export function InitialGameStore({children}: PropsWithChildren) {
    return (
        <GameDataStore>
            <PlayersDataStore>
                <StageDataStore>
                    {children}
                </StageDataStore>
            </PlayersDataStore>
        </GameDataStore>
    )
}
