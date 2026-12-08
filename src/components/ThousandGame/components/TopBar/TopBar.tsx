import {PlayerPanel} from "../PlayerPanel";
import {GameLog} from "../GameLog";
import {usePlayersDataStateContext} from "../InitialGameStore/components/PlayersDataStore";
import styles from "./TopBar.module.css"

export function TopBar() {
    const playersDataState = usePlayersDataStateContext();

    return (
        <div className={styles.topPanel} style={{
            "--active-player-color": playersDataState.playersDataState[playersDataState.playersDataState.activePlayer].color
        } as React.CSSProperties}>
            <PlayerPanel/>
            <GameLog/>
        </div>
    )
}