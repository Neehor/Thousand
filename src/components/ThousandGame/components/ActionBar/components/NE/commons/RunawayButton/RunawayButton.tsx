import { useState, useRef } from "react";
import styles from "./RunawayButton.module.css";
import {useGameDataStateContext} from "../../../../../InitialGameStore/components/GameDataStore";
import {GameButton} from "../../../commons/GameButton";
import {useStageDataStateContext} from "../../../../../InitialGameStore/components/StageDataStore";

let counter = 0;

export function RunawayButton() {
    const containerRef = useRef<HTMLDivElement>(null);
    const contextGameData = useGameDataStateContext()
    const contextStage = useStageDataStateContext()



    const [position, setPosition] = useState<{
        top: number;
        left: number;
    } | null>(null);

    const moveButton = () => {
        const container = containerRef.current;

        if (!container) return;

        const button = container.querySelector("button");

        if (!button) return;

        const maxTop = container.clientHeight - button.offsetHeight;
        const maxLeft = container.clientWidth - button.offsetWidth;

        setPosition({
            top: Math.random() * maxTop,
            left: Math.random() * maxLeft,
        });
        ++counter
    };

    return (<div style={{ position: "relative" }}>
        <div className={styles.screen} ref={containerRef}>

            <button
                className={styles.button}
                style={position ? {
                    top: position.top,
                    left: position.left,
                } : undefined}
                onMouseEnter={moveButton}
            >
                {contextGameData.gameDataState.language === "en"? "SAVE SCORE" : "СОХРАНИТЬ СЧЁТ"}
            </button>
        </div>
        {counter>3 && <GameButton
            title={"check lovely treasure"}
            onClick={() => {contextStage.setStageDataState({droppedDice:[],gameCombination:[1,1,1,1,1],stageState:'NE'})}}
        />}
        </div>
    );
}
