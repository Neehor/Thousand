import {useEffect, useState} from "react";
import type {
    PlayerKey, PlayersDataStateType
} from "../InitialGameStore/components/PlayersDataStore/types.ts";
import {usePlayersDataStateContext} from "../InitialGameStore/components/PlayersDataStore";
import styles from "./GameLog.module.css"
import {playersName} from "../../constants.ts";
import {useGameDataStateContext} from "../InitialGameStore/components/GameDataStore";


const gameLogs: string[] = []


export function GameLog() {
    const checkContextPlayer = usePlayersDataStateContext();
    const gameDataState = useGameDataStateContext();
    const [previousTurnInfo, setPreviousTurnInfo] = useState<PlayersDataStateType>(checkContextPlayer.playersDataState);

    useEffect(() => {
        const checkedPlayer = previousTurnInfo.activePlayer
        const anotherPlayers: PlayerKey[] = [];
        for (const namePlayer of playersName) {
            if (checkContextPlayer.playersDataState[namePlayer] && previousTurnInfo[namePlayer]) {
                if (namePlayer !== checkedPlayer && checkContextPlayer.playersDataState[namePlayer].score !== 0) {
                    if (checkContextPlayer.playersDataState[namePlayer].score !== previousTurnInfo[namePlayer].score) {
                        anotherPlayers.push(namePlayer);
                    }
                }
            }
        }

        if (checkedPlayer === "firstPlayer") {
            gameDataState.setGameDataState({turnNumber:gameDataState.gameDataState.turnNumber + 1});
        }

        const lastTurnCP = checkContextPlayer.playersDataState[checkedPlayer];
        const previousTurnCP = previousTurnInfo[checkedPlayer];

        if (!lastTurnCP || !previousTurnCP) return;

        // if (anotherPlayer) anotherPlayer = checkContextPlayer.playersDataState.activePlayer;
        // const lastTurnCP = checkContextPlayer.playersDataState[checkedPlayer];
        // const previousTurnCP = previousTurnInfo[checkedPlayer];
        // const lastTurnAP = checkContextPlayer.playersDataState[anotherPlayer];
        // const previousTurnAP = previousTurnInfo[anotherPlayer];

        // Determine why the player lost points. One of the following applies:
        // The player failed on the final attempt to exit Red zone or

        //  1. The player exceeded 1000 points (over the score limit).
        if (previousTurnCP.score > lastTurnCP.score &&
            !(anotherPlayers.length) &&
            !(previousTurnCP.countRedZone === 3 && (lastTurnCP.countRedZone === 1 || lastTurnCP.countRedZone === 0))
        ) {
            gameLogs.push(gameDataState.gameDataState.language === "en" ? `${previousTurnCP.name} was rolling over 1000` : `${previousTurnCP.name} набрал больше 1000 очков`)
        }

        // message about failed attempts to exit from red zone
        if (lastTurnCP.score < previousTurnCP.score &&
            previousTurnCP.countRedZone === 3) {
            gameLogs.push(gameDataState.gameDataState.language === "en" ? `${lastTurnCP.name} failed attempts to exit Red zone` : `${lastTurnCP.name} не смог выйти из красной зоны`);
        }

        // 2. The player was overtaking
        if (previousTurnCP.score > lastTurnCP.score) {
            gameLogs.push(gameDataState.gameDataState.language === "en" ? `${previousTurnCP.name} fell by 50 points` : `${previousTurnCP.name} потерял 50 очков`)
        }

        /* messages about red zones */
        if (previousTurnCP.countRedZone !== lastTurnCP.countRedZone) {
            if (lastTurnCP.countRedZone === 0) {
                gameLogs.push(gameDataState.gameDataState.language === "en" ? `${previousTurnCP.name} left the Red Zone` : `${previousTurnCP.name} покинул красную зону`);
            }

            if (previousTurnCP.countRedZone === 0) {
                gameLogs.push(gameDataState.gameDataState.language === "en" ? `${previousTurnCP.name} enter to Red Zone and needs to roll a ${lastTurnCP.boundaryPoints} to get out` : `${previousTurnCP.name} попал в красную зону и должен выбросить ${lastTurnCP.boundaryPoints}, чтобы выйти из неё`)
            }
        }

        /* re-entered in red zone */
        if (
            previousTurnCP.boundaryPoints > 0 &&
            lastTurnCP.boundaryPoints > 0 &&
            previousTurnCP.boundaryPoints !== lastTurnCP.boundaryPoints
        ) {
            gameLogs.push(gameDataState.gameDataState.language === "en" ? `${previousTurnCP.name} re-entered the Red Zone and needs to roll a ${lastTurnCP.boundaryPoints} to get out` : `${previousTurnCP.name} снова попал в красную зону и должен выбросить ${lastTurnCP.boundaryPoints} , чтобы выйти из неё`);
        }

        /* messages to enter the game when players get > 65 points */
        if (previousTurnCP.score === 0 && lastTurnCP.score > 0) {
            gameLogs.push(gameDataState.gameDataState.language === "en" ? `${previousTurnCP.name} enter to the game` : `${previousTurnCP.name} присоединился к игре`);
        }

        /* message about new game of current players */
        if (previousTurnCP.score > 0 && lastTurnCP.score === 0) {
            gameLogs.length = 0;
            gameLogs.push(gameDataState.gameDataState.language === "en" ? `Start new game!` : `Начата новая игра!`)
        }

        /* check the scores of overtaken players, if any */
        if (anotherPlayers.length) {
            for (const anotherPlayer of anotherPlayers) {
                if (!checkContextPlayer.playersDataState[anotherPlayer] || !previousTurnInfo[anotherPlayer]) return;
                const lastTurnAP = checkContextPlayer.playersDataState[anotherPlayer];
                const previousTurnAP = previousTurnInfo[anotherPlayer];

                if (previousTurnAP.score > lastTurnAP.score) {
                    gameLogs.push(gameDataState.gameDataState.language === "en" ? `${previousTurnAP.name} was overtaken by ${previousTurnCP.name}` : `${previousTurnAP.name} был обогнан игроком ${previousTurnCP.name}`);
                }

                // The player was overtaking
                if (previousTurnAP.score > lastTurnAP.score) {
                    gameLogs.push(gameDataState.gameDataState.language === "en" ? `${previousTurnAP.name} fell by 50 points` : `${previousTurnAP.name} потерял 50 очков`)
                }

                /* messages about red zones */
                if (previousTurnAP.countRedZone !== lastTurnAP.countRedZone) {
                    if (lastTurnAP.countRedZone === 0) {
                        gameLogs.push(gameDataState.gameDataState.language === "en" ? `${previousTurnAP.name} left the Red Zone` : `${previousTurnAP.name} покинул красную зону`);
                    }

                    if (previousTurnAP.countRedZone === 0) {
                        gameLogs.push(gameDataState.gameDataState.language === "en" ? `${previousTurnAP.name} enter to Red Zone and needs to roll a ${lastTurnAP.boundaryPoints} to get out` : `${previousTurnAP.name} попал в красную зону и должен выбросить ${lastTurnAP.boundaryPoints}, чтобы выйти из неё`)
                    }
                }

                /* re-entered in red zone */
                if (
                    previousTurnAP.boundaryPoints > 0 &&
                    lastTurnAP.boundaryPoints > 0 &&
                    previousTurnAP.boundaryPoints !== lastTurnAP.boundaryPoints
                ) {
                    gameLogs.push(gameDataState.gameDataState.language === "en" ? `${previousTurnAP.name} re-entered the Red Zone and needs to roll a ${lastTurnAP.boundaryPoints} to get out` : `${previousTurnAP.name} снова попал в красную зону и должен выбросить ${lastTurnAP.boundaryPoints}, чтобы выйти из неё`);
                }
            }
        }

        // // Determine why the player lost points. One of the following applies:
        // // The player failed on the final attempt to exit Red zone or
        //
        // //  1. The player exceeded 1000 points (over the score limit).
        // if (previousTurnCP.score > lastTurnCP.score &&
        //     !(previousTurnAP.score > lastTurnAP.score) &&
        //     !(previousTurnCP.countRedZone === 3 && (lastTurnCP.countRedZone === 1 || lastTurnCP.countRedZone === 0))
        // ) {
        //     gameLogs.push(`${previousTurnCP.name} was rolling over 1000`)
        // }
        //
        // // message about failed attempts to exit from red zone
        // if (lastTurnCP.score < previousTurnCP.score &&
        //     previousTurnCP.countRedZone === 3) {
        //     gameLogs.push(`${lastTurnCP.name} failed attempts to exit Red zone`);
        // }
        //
        // // 2. The player was overtaking
        // if (previousTurnAP.score > lastTurnAP.score) {
        //     gameLogs.push(`${previousTurnAP.name} was overtaken by ${previousTurnCP.name}`);
        // }
        //
        // if (previousTurnCP.score > lastTurnCP.score) {
        //     gameLogs.push(`${previousTurnCP.name} fell by 50 points`)
        // }
        //
        // if (previousTurnAP.score > lastTurnAP.score) {
        //     gameLogs.push(`${previousTurnAP.name} fell by 50 points`)
        // }
        //
        //
        // /* messages about red zones */
        // if (previousTurnCP.countRedZone !== lastTurnCP.countRedZone) {
        //     if (lastTurnCP.countRedZone === 0) {
        //         gameLogs.push(`${previousTurnCP.name} left the Red Zone`);
        //     }
        //
        //     if (previousTurnCP.countRedZone === 0) {
        //         gameLogs.push(`${previousTurnCP.name} enter to Red Zone and needs to roll a ${lastTurnCP.boundaryPoints} to get out`)
        //     }
        // }
        //
        // if (previousTurnAP.countRedZone !== lastTurnAP.countRedZone) {
        //     if (lastTurnAP.countRedZone === 0) {
        //         gameLogs.push(`${previousTurnAP.name} left the Red Zone`);
        //     }
        //
        //     if (previousTurnAP.countRedZone === 0) {
        //         gameLogs.push(`${previousTurnAP.name} enter to Red Zone and needs to roll a ${lastTurnAP.boundaryPoints} to get out`)
        //     }
        // }
        //
        //
        // /* re-entered in red zone */
        // if (
        //     previousTurnCP.boundaryPoints > 0 &&
        //     lastTurnCP.boundaryPoints > 0 &&
        //     previousTurnCP.boundaryPoints !== lastTurnCP.boundaryPoints
        // ) {
        //     gameLogs.push(`${previousTurnCP.name} re-entered the Red Zone and needs to roll a ${lastTurnCP.boundaryPoints} to get out`);
        // }
        //
        // if (
        //     previousTurnAP.boundaryPoints > 0 &&
        //     lastTurnAP.boundaryPoints > 0 &&
        //     previousTurnAP.boundaryPoints !== lastTurnAP.boundaryPoints
        // ) {
        //     gameLogs.push(`${previousTurnAP.name} re-entered the Red Zone and needs to roll a ${lastTurnAP.boundaryPoints} to get out`);
        // }
        //
        //
        // /* messages to enter the game when players get > 65 points */
        // if (previousTurnCP.score === 0 && lastTurnCP.score > 0) {
        //     gameLogs.push(`${previousTurnCP.name} enter to the game`);
        // }
        //
        // /* message about new game of current players */
        // if (previousTurnCP.score > 0 && lastTurnCP.score === 0) {
        //     gameLogs.length = 0;
        //     gameLogs.push(`Start new game!`)
        // }
        setPreviousTurnInfo(checkContextPlayer.playersDataState);
    }, [checkContextPlayer])


    return (
        <div className={styles.gameLog}>
            <h2 className={styles.title} style={gameDataState.gameDataState.darkTheme ? {
                color: "var(--bg-gameBoard)"
            } : undefined}>{gameDataState.gameDataState.language === "en" ? "Game Log" : "ИСТОРИЯ ИГРЫ"}</h2>
            <div
                className={styles.containerLog}
                style={gameDataState.gameDataState.darkTheme ? {
                    border: "2px solid var(--bg-gameBoard)"
                } : undefined}
            >
                <ul className={styles.list}>
                    {gameLogs.map((log, index) => (<li key={index} style={gameDataState.gameDataState.darkTheme ? {
                        color: "var(--bg-gameBoard)"
                    } : undefined}>{log}</li>))}
                </ul>
            </div>
        </div>
    )
}