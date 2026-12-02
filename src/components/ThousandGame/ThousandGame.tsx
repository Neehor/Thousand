import {ActionBar} from "./components/ActionBar";
import {GameBoardVM} from "./components/GameBoardVM";
import {GameLog} from "./components/GameLog";
import {RedZoneBar} from "./components/RedZoneBar";
import {PlayerPanel} from "./components/PlayerPanel";
import {InitialGameStore} from "./components/InitialGameStore";
import {DevPanel} from "./components/DevPanel";
import {RulesModal} from "./components/RulesModal";
import styles from "./ThousandGame.module.css";
import {useRef, useState} from "react";

export function ThousandGame() {
    const portalDevLog = useRef(null);
    const [startedDisplay, setStartedDisplay] = useState<boolean>(true);

    return (
        <div className={styles.thousand}>
            <InitialGameStore>
                {!startedDisplay &&
                    <>
                        <div className={styles.topPanel}>
                            <PlayerPanel/>
                            <GameLog/>
                        </div>
                        <div className={styles.supportWrapper}>
                            <div ref={portalDevLog}></div>
                            <RedZoneBar/>
                            <RulesModal/>
                        </div>
                        <GameBoardVM/>
                        <ActionBar/>
                        <DevPanel element={portalDevLog}/>
                    </>
                }
                {startedDisplay && <GameBoardVM startGame={setStartedDisplay}/>}
            </InitialGameStore>
        </div>
    )
}
