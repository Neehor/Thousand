import {GameButton} from "../../../ActionBar/components/commons/GameButton";
import type {contextPlayerDataType} from "../../../InitialGameStore/components/PlayersDataStore/types.ts";
import type {contextGameDataType} from "../../../InitialGameStore/components/GameDataStore/types.ts";
import {LeftBar} from "./component/LeftBar";
import {RightBar} from "./component/RightBar";
import styles from "./StartScreenVM.module.css"

type StartScreenVMPropsType = {
    playersDataState: contextPlayerDataType;
    changeBorder: () => void;
    gameDataState: contextGameDataType;
    startGame: () => void;
    darkTheme: boolean;
    setDarkTheme: () => void;
}

export function StartScreenVM(prop: StartScreenVMPropsType) {
    const {playersDataState, changeBorder, setDarkTheme, darkTheme, gameDataState, startGame} = prop;
    return (
        <>
            <div className={styles.gameDeskMiddle}>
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
                    if (startGame) startGame();
                }}
            />
        </>
    )
}