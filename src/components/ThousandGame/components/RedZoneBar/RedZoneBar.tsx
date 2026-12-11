// import {usePlayersDataStateContext} from "../InitialGameStore/components/PlayersDataStore";
import {IconRedZone} from "./components/IconRedZone";
import styles from "./RedZoneBar.module.css"
import {useGameDataStateContext} from "../InitialGameStore/components/GameDataStore";
import {useActivePlayer} from "../../hook/useActivePlayer.ts";

export function RedZoneBar() {
    const gameDataState = useGameDataStateContext();
    const activePlayer = useActivePlayer();
    const countRedZone = activePlayer.countRedZone;

    return (
        <div className={styles.redZoneBar}>
            {countRedZone !== 0 && (
                <div style={{display: "flex", justifyContent: "center"}}>
                    <IconRedZone darkTheme={gameDataState.gameDataState.darkTheme}/>
                    <IconRedZone darkTheme={gameDataState.gameDataState.darkTheme} showDice={!(countRedZone > 2)}/>
                    <IconRedZone darkTheme={gameDataState.gameDataState.darkTheme} showDice={!(countRedZone > 1)}/>
                </div>
            )}
        </div>
    )
}