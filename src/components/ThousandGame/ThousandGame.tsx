import {ActionBar} from "./components/ActionBar";
import {GameBoardVM} from "./components/GameBoardVM";
// import {GameLog} from "./components/GameLog";
import {RedZoneBar} from "./components/RedZoneBar";
// import {PlayerPanel} from "./components/PlayerPanel";
import {InitialGameStore} from "./components/InitialGameStore";
import {DevPanel} from "./components/DevPanel";
import {RulesModal} from "./components/RulesModal";
import styles from "./ThousandGame.module.css";
import {useEffect, useRef, useState} from "react";
import {TopBar} from "./components/TopBar";
import {NE} from "./components/ActionBar/components/NE";


export function ThousandGame() {
    const portalDevLog = useRef(null);
    const [startedDisplay, setStartedDisplay] = useState(364);
    const [startGame, setStartGame] = useState(false);
    const [darkTheme, setDarkTheme] = useState(true);
    const [openGift, setOpenGift] = useState(false);

    function handleDarkTheme() {
        setDarkTheme(prevState => !prevState);
    }

    function handleStartedGame() {
        setStartGame(true);
    }

    function handleOpenGift() {
        setOpenGift(true);
    }

    useEffect(() => {
        if (!startGame || startedDisplay <= 144) return;

        const timer = setTimeout(() => {
            setStartedDisplay(prevState => prevState - 2);
        }, 10);

        return () => clearTimeout(timer);
    }, [startGame, startedDisplay]);

    const paddingBottom = 16 + (364 - startedDisplay) * (58 / 220);

    return (<>
        { !openGift && <div
            className={`${styles.thousand} ${startedDisplay !== 364 ?  !darkTheme? styles.thousandBackground : styles.thousandBackgroundDark : "" }`}
            style={startedDisplay !== 144 ? {
                display: "flex",
                justifyContent: "flex-end",
                paddingBottom: `${paddingBottom}px`
            } : undefined}
        >
            <InitialGameStore>
                {startedDisplay === 144 &&
                    <>
                        <TopBar/>
                        <div className={styles.supportWrapper}>
                            <div ref={portalDevLog}></div>
                            <RedZoneBar/>
                            <RulesModal/>
                        </div>
                    </>
                }
                <GameBoardVM startGame={handleStartedGame} darkTheme={darkTheme} setDarkTheme={handleDarkTheme} startedDisplay={startedDisplay} handleOpenGift={handleOpenGift}/>
                {startedDisplay === 144 &&
                    <>
                        <ActionBar/>
                        <DevPanel element={portalDevLog}/>
                    </>
                }
            </InitialGameStore>
        </div>}
            { openGift &&
                <NE/>
            }
        </>
    )
}
