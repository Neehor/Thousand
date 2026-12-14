import {useStageDataStateContext} from "../InitialGameStore/components/StageDataStore";
import {usePlayersDataStateContext} from "../InitialGameStore/components/PlayersDataStore";
import styles from "./GameBoardVM.module.css"
import {useGameDataStateContext} from "../InitialGameStore/components/GameDataStore";
import {GameButton} from "../ActionBar/components/commons/GameButton";
// import {PlayerPanel} from "../PlayerPanel";
import {RightBar} from "./component/RightBar";
import {useState} from "react";
import {WinDiceVM} from "./component/WinDiceVM";
import {DiceVM} from "./component/DiceVM";
import {LeftBar} from "./component/LeftBar";
import {useActivePlayer} from "../../hook/useActivePlayer.ts";

type GameBoardVMProps = {
    startGame: () => void;
    startedDisplay: number;
    darkTheme: boolean;
    setDarkTheme: () => void;
}

const borders = ["none","gradient","double","glow"];

type BorderType = string;

export function GameBoardVM(props: GameBoardVMProps) {
    const {startGame,startedDisplay,darkTheme,setDarkTheme} = props;
    const stageDataState = useStageDataStateContext();
    const playersDataState = usePlayersDataStateContext();
    const gameDataState = useGameDataStateContext();
    const [activeBorder, setActiveBorder] = useState<BorderType>("none");
    const activePlayer = useActivePlayer();

    const changeBorder = () => {
        setActiveBorder(prev => {
            const currentIndex = borders.indexOf(prev);
            const nextIndex = (currentIndex + 1) % borders.length;

            return borders[nextIndex];
        });
    };


    return (
        <div
            className={`${startedDisplay !== 144 ? styles.gameDeskStart : styles.gameDesk} ${styles[activeBorder]}`}
            style={{ height: `${startedDisplay}px` }}
        >
            {startedDisplay === 144 && <>
            {stageDataState.stageDataState.stageState === "start" && (
                <div className={styles.startView}>
                    {gameDataState.gameDataState.language === "en" ? "Thousand Game" : "ТЫСЯЧА"}
                </div>
            )}
            {stageDataState.stageDataState.stageState === "win" && (
                <div>{gameDataState.gameDataState.language === "en" ?
                    `It was a great game that ended in ${gameDataState.gameDataState.turnNumber} turns!
                    The ${activePlayer.name} achieved
                    an amazing victory! Do you want a rematch?` : `Это была отличная игра, завершившаяся за ${gameDataState.gameDataState.turnNumber} ходов!
                      Невероятная победа за игроком ${activePlayer.name}!
                      Хотите сыграть ещё раз?`}
                </div>
            )}
            {(stageDataState.stageDataState.stageState === "pass" || stageDataState.stageDataState.stageState === "inGame")
                && (<>

                        {stageDataState.stageDataState.droppedDice.map((number, index) => (
                            // <img
                            //     src={`dices/bx-dice-${number}.svg`}
                            //     key={index + 210}
                            //     alt={`Dice ${number}`}
                            // />))
                            <DiceVM key={index + 210} number={number}/> ))
                        }
                        {stageDataState.stageDataState.gameCombination.map((number, index) => (
                            // <img
                            //     src={`dices/bx-dice-${number}-win.svg`}
                            //     key={index + 105}
                            //     alt={`Dice ${number}`}
                            // />))
                            <WinDiceVM key={index + 105} number={number} color={activePlayer.color}/> ))
                        }
                    </>
                )}
            </>}
            {startedDisplay !== 144 && <>
                <div className={styles.startView}>
                    {gameDataState.gameDataState.language === "en" ? "Thousand Game" : "ТЫСЯЧА"}
                </div>
                {startedDisplay === 364 && <> <div className={styles.gameDeskMidle }>

                <div>
                    <LeftBar contextPlayerData={playersDataState}/>
                </div>

                <div>
                    <RightBar changeBorder={changeBorder} setDarkTheme={setDarkTheme} darkTheme={darkTheme}/>
                </div>

                </div>
                <GameButton
                    title={gameDataState.gameDataState.language === "en" ? "Start Game" : "Начать игру"}
                    onClick={() => {
                       if(startGame) startGame();
                    }}
                />
                </>}
            </>}
        </div>
    )
}
