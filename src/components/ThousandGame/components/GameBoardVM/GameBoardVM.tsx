import {useStageDataStateContext} from "../InitialGameStore/components/StageDataStore";
import {usePlayersDataStateContext} from "../InitialGameStore/components/PlayersDataStore";
import styles from "./GameBoardVM.module.css"
import {useGameDataStateContext} from "../InitialGameStore/components/GameDataStore";
import {GameButton} from "../ActionBar/components/commons/GameButton";
import {PlayerPanel} from "../PlayerPanel";
import {RulesModal} from "../RulesModal";
import {RightBar} from "./component/RightBar";

type GameBoardVMProps = {
    startGame?: () => void;
    startedDisplay?: number;
}

export function GameBoardVM(props?: GameBoardVMProps) {
    const {startGame,startedDisplay} = props;
    const stageDataState = useStageDataStateContext();
    const playersDataState = usePlayersDataStateContext();
    const gameDataState = useGameDataStateContext();


    return (
        <div className={startGame? styles.gameDeskStart : styles.gameDesk } style={{height:`${startedDisplay}px`}}>
            {!startGame && <>
            {stageDataState.stageDataState.stageState === "start" && (
                <div className={styles.startView}>
                    {gameDataState.gameDataState.language === "en" ? "Thousand Game" : "ТЫСЯЧА"}
                </div>
            )}
            {stageDataState.stageDataState.stageState === "win" && (
                <div>{gameDataState.gameDataState.language === "en" ?
                    `It was a great game!
                    The ${playersDataState.playersDataState[playersDataState.playersDataState.activePlayer].name} achieved
                    an amazing victory! Do you want a rematch?` : `Отличная игра!
                      Невероятная победа за игроком ${playersDataState.playersDataState[playersDataState.playersDataState.activePlayer].name}!
                      Хотите сыграть ещё раз?`}
                </div>
            )}
            {(stageDataState.stageDataState.stageState === "pass" || stageDataState.stageDataState.stageState === "inGame")
                && (<>

                        {stageDataState.stageDataState.droppedDice.map((number, index) => (
                            <img
                                src={`dices/bx-dice-${number}.svg`}
                                key={index + 210}
                                alt={`Dice ${number}`}
                            />))
                        }
                        {stageDataState.stageDataState.gameCombination.map((number, index) => (
                            <img
                                src={`dices/bx-dice-${number}-win.svg`}
                                key={index + 105}
                                alt={`Dice ${number}`}
                            />))
                        }
                    </>
                )}
            </>}
            {startGame && <>
                <div className={styles.startView}>
                    {gameDataState.gameDataState.language === "en" ? "Thousand Game" : "ТЫСЯЧА"}
                </div>
                {startedDisplay === 364 && <> <div className={styles.gameDeskMidle }>

                <div>
                    <PlayerPanel/>
                </div>

                <div>
                    <RightBar/>
                </div>

                </div>
                <GameButton
                    title={gameDataState.gameDataState.language === "en" ? "Start Game" : "Начать игру"}
                    onClick={() => {
                        startGame(false)
                    }}
                />
                </>}
            </>}
        </div>
    )
}
