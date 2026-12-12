import {createContext, type PropsWithChildren, useState} from "react";
import type {
    contextPlayerDataType,
    PlayersDataStateType,
    Player,
    overtakenPlayerStateType
} from "./types.ts";
import {colorDice, playersName, START_ZONE} from "../../../../constants.ts";

/* init players context*/
export const PlayersDataStateContext = createContext<contextPlayerDataType | null>(null);
export const initPlayersDataState: PlayersDataStateType = {
    firstPlayer: {name: "player1", score: 0, boundaryPoints: START_ZONE, countRedZone: 0,color:colorDice[0]},
    secondPlayer: {name: "player2", score: 0, boundaryPoints: START_ZONE, countRedZone: 0,color:colorDice[1]},
    activePlayer: "firstPlayer"
}

export function PlayersDataStore({children}: PropsWithChildren) {
    const [playersDataState, setPlayersDataState] = useState(initPlayersDataState)

    function handlePlayersDataState(activePlayerState?: Partial<Player> | undefined,
                                    overtakenPlayerState?: overtakenPlayerStateType[] | undefined,
                                    setActivePlayer?: boolean | undefined) {
        setPlayersDataState((prevState) => {
            const newState = {...prevState}
            // const inActivePlayer = (prevState.activePlayer === "firstPlayer") ? "secondPlayer" : "firstPlayer";

            const activePlayer = prevState.activePlayer

            if (activePlayerState) {
                const player = newState[activePlayer];

                if (player) {
                    newState[activePlayer] = {
                        ...player,
                        ...activePlayerState
                    };
                }
            }


            if (overtakenPlayerState) {
                for (let overtaken of overtakenPlayerState) {
                    const player = newState[overtaken.namePlayer];

                    if (!player) continue;
                    newState[overtaken.namePlayer] = {
                        ...player,
                        ...overtaken.overtakenPlayerState
                    };
                }
            }



            // if (inActivePlayerState) {
            //     newState[inActivePlayer] = {
            //         ...newState[inActivePlayer],
            //         ...inActivePlayerState
            //     }
            // }
            // if (setActivePlayer) newState.activePlayer = inActivePlayer
            if (setActivePlayer) {
                const index = playersName.findIndex((value) => playersDataState.activePlayer === value)
                if (playersDataState[playersName[index + 1]] && index !== 5) newState.activePlayer = playersName[index + 1];
                else newState.activePlayer = playersName[0]
            }
            return newState;
        })
    }

    function addPlayerToPlayersDataState() {
        let id: number
        const newPlayer = playersName.find((value, index) => {
            id = index;
            return !playersDataState[value]
        })
        if (newPlayer) setPlayersDataState(prevState => ({
            ...prevState,
            [newPlayer]: {name: `player${id+1}`, score: 0, boundaryPoints: START_ZONE, countRedZone: 0,color:colorDice[id]},
        }))
    }

    function rematchButtonPlayersDataState(){
        setPlayersDataState((prevState) => {
            const newState = {...prevState}
            newState.activePlayer = "firstPlayer"
            const restartPlayer = initPlayersDataState.firstPlayer
            for (const playerName of playersName){
                const player = prevState[playerName];

                if (player) {
                    newState[playerName] = {
                        ...restartPlayer,
                        name: player.name,
                        color: player.color
                    };
                }
            }
            return newState
        })
    }

    const contextPlayerData = {
        playersDataState: playersDataState,
        setPlayersDataState: handlePlayersDataState,
        addPlayerToPlayersDataState: addPlayerToPlayersDataState,
        rematchButtonPlayersDataState: rematchButtonPlayersDataState
    }


    return (
        <PlayersDataStateContext value={contextPlayerData}>
            {children}
        </PlayersDataStateContext>
    )
}
