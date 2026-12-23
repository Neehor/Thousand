import {ThrowDice} from "./components/ThrowDice";
import {StagePoints} from "./components/StagePoints";
import {SaveScore} from "./components/SaveScore";
import {PassTheTurn} from "./components/PassTheTurn";
import {Rematch} from "./components/Rematch";
import {usePlayersDataStateContext} from "../InitialGameStore/components/PlayersDataStore";
import {useStageDataStateContext} from "../InitialGameStore/components/StageDataStore";
import styles from "./ActionBar.module.css";
import {useGameDataStateContext} from "../InitialGameStore/components/GameDataStore";
import {CodeCheck} from "./components/NE/commons/CodeCheck";

export function ActionBar() {
    const stageDataState = useStageDataStateContext();
    const playersDataState = usePlayersDataStateContext();
    const gameDataState = useGameDataStateContext();

    return (
        <div className={styles.container}>
            {(() => {
                switch (stageDataState.stageDataState.stageState) {
                    case "start":
                        return (
                            <ThrowDice
                                contextStageData={stageDataState}
                                contextGameData={gameDataState.gameDataState}
                            />
                        )
                    case "inGame":
                        return (
                            <>
                                <ThrowDice
                                    contextStageData={stageDataState}
                                    contextGameData={gameDataState.gameDataState}
                                />
                                <StagePoints
                                    points={stageDataState.stageDataState.stagePoints}
                                    contextGameData={gameDataState.gameDataState}
                                />
                                <SaveScore
                                    availableDiceAmount={stageDataState.stageDataState.availableDice}
                                    points={stageDataState.stageDataState.stagePoints}
                                    setStageDataState={stageDataState.setStageDataState}
                                    contextPlayerData={playersDataState}
                                    contextGameData={gameDataState.gameDataState}
                                />
                            </>
                        )
                    case "pass":
                        return (
                            <div className={styles.passView}>
                                <PassTheTurn
                                    points={stageDataState.stageDataState.stagePoints}
                                    setStageDataState={stageDataState.setStageDataState}
                                    contextPlayerData={playersDataState}
                                    contextGameData={gameDataState.gameDataState}
                                />
                                <StagePoints
                                    points={stageDataState.stageDataState.stagePoints}
                                    contextGameData={gameDataState.gameDataState}
                                />
                            </div>
                        )
                    case "win":
                        return (
                            <Rematch
                                setStageDataState={stageDataState.setStageDataState}
                                contextPlayerData={playersDataState}
                                contextGameData={gameDataState}
                            />
                        )
                    case "NE":
                        return (
                            <CodeCheck
                                contextStageData={stageDataState}
                                contextGameData={gameDataState.gameDataState}
                            />
                        )
                }
            })()}
        </div>
    )
}