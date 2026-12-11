import {PlayerPanel} from "../PlayerPanel";
import {GameLog} from "../GameLog";
import styles from "./TopBar.module.css"
import {useActivePlayer} from "../../hook/useActivePlayer.ts";

export function TopBar() {
    const activePlayer = useActivePlayer();

    return (
        <div className={styles.topPanel} style={{
            "--active-player-color": activePlayer.color
        } as React.CSSProperties}>
            <PlayerPanel/>
            <GameLog/>
        </div>
    )
}