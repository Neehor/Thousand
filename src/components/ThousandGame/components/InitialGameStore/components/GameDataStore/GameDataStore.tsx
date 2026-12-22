import {createContext, type PropsWithChildren, useState} from "react";
import type {contextGameDataType, GameDataStateType} from "./types.ts";


export const GameDataStateContext = createContext<contextGameDataType | null>(null)
export const initGameDataState: GameDataStateType = {
    language: "en",
    darkTheme:true,
    turnNumber:-1
}

export function GameDataStore({children}:PropsWithChildren) {
    const [gameDataState, setGameDataState] = useState(initGameDataState);

    function handleSetGameDataState(newState:Partial<GameDataStateType>) {
        if(newState.language)  document.documentElement.lang = newState.language;

        setGameDataState((prevState) => {
            return {...prevState, ...newState}
        });
    }

    const contextObject = {
        gameDataState: gameDataState,
        setGameDataState: handleSetGameDataState
    }


    return (
        <GameDataStateContext value={contextObject}>
            {children}
        </GameDataStateContext>
    )
}