import {useStageDataStateContext} from "../InitialGameStore/components/StageDataStore";
import {usePlayersDataStateContext} from "../InitialGameStore/components/PlayersDataStore";
import styles from "./GameBoardVM.module.css"
import {useGameDataStateContext} from "../InitialGameStore/components/GameDataStore";
import {useState} from "react";
import {WinDiceVM} from "./component/WinDiceVM";
import {DiceVM} from "./component/DiceVM";
import {useActivePlayer} from "../../hook/useActivePlayer.ts";
import {StartScreenVM} from "./component/StartScreenVM";
import {DiceNE} from "../ActionBar/components/NE/commons/DiceNE";

type GameBoardVMProps = {
    startGame: () => void;
    startedDisplay: number;
    darkTheme: boolean;
    setDarkTheme: () => void;
    handleOpenGift: () => void;
}

const borders: BorderType[] = ["none", "gradient", "double", "glow"];
type BorderType = "none" | "gradient" | "double" | "glow";

export function GameBoardVM(props: GameBoardVMProps) {
    const {startGame, startedDisplay, darkTheme, setDarkTheme, handleOpenGift} = props;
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
            style={{height: `${startedDisplay}px`}}
        >
            {startedDisplay === 144 && <>
                {stageDataState.stageDataState.stageState === "start" && (
                    <div className={styles.startView}>
                        {gameDataState.gameDataState.language === "en" ? "Thousand Game" : "ТЫСЯЧА"}
                    </div>
                )}
                {stageDataState.stageDataState.stageState === "win" && (
                    <div>{gameDataState.gameDataState.language === "en" ?
                        `It was a great game that ended in ${playersDataState.playersDataState.activePlayer === "firstPlayer" ? gameDataState.gameDataState.turnNumber + 1 : gameDataState.gameDataState.turnNumber} turns!
                    The ${activePlayer.name} achieved
                    an amazing victory! Do you want a rematch?` : `Это была отличная игра, завершившаяся за ${playersDataState.playersDataState.activePlayer === "firstPlayer" ? gameDataState.gameDataState.turnNumber + 1 : gameDataState.gameDataState.turnNumber} ходов!
                      Невероятная победа за игроком ${activePlayer.name}!
                      Хотите сыграть ещё раз?`}
                    </div>
                )}
                {stageDataState.stageDataState.stageState === "NE" && <>
                    {stageDataState.stageDataState.gameCombination.map((number, index) => (
                        <DiceNE key={index + 105} number={number} color={activePlayer.color} index={index}
                                contextStageData={stageDataState}/>))}
                </>}
                {stageDataState.stageDataState.stageState === "gift" && <>
                    <button
                        onClick={handleOpenGift}
                        style={{
                            background: "transparent",
                            border: "none",
                            padding: 0,
                            boxShadow: "none",
                        }}>
                        <img
                            src={`${import.meta.env.BASE_URL}christmas-gift.svg`}
                            alt="Christmas Gift"
                            width={100}
                            height={100}
                        />
                    </button>
                </>}
                {(stageDataState.stageDataState.stageState === "pass" || stageDataState.stageDataState.stageState === "inGame")
                    && (<>

                            {stageDataState.stageDataState.droppedDice.map((number, index) => (
                                // <img
                                //     src={`dices/bx-dice-${number}.svg`}
                                //     key={index + 210}
                                //     alt={`Dice ${number}`}
                                // />))
                                <DiceVM key={index + 210} number={number}/>))
                            }
                            {stageDataState.stageDataState.gameCombination.map((number, index) => (
                                // <img
                                //     src={`dices/bx-dice-${number}-win.svg`}
                                //     key={index + 105}
                                //     alt={`Dice ${number}`}
                                // />))
                                <WinDiceVM key={index + 105} number={number} color={activePlayer.color}/>))
                            }
                        </>
                    )}
            </>}
            {startedDisplay !== 144 && <>
                <div className={styles.startView}>
                    {gameDataState.gameDataState.language === "en" ? "Thousand Game" : "ТЫСЯЧА"}
                </div>
                {startedDisplay === 364 &&
                    <StartScreenVM playersDataState={playersDataState}
                                   changeBorder={changeBorder}
                                   setDarkTheme={setDarkTheme}
                                   darkTheme={darkTheme}
                                   gameDataState={gameDataState}
                                   startGame={startGame}
                    />}
            </>}
        </div>
    )
}
