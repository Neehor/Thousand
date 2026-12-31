import {useState} from "react";
import {NewYear} from "./commons/NewYear";
import {Usual} from "./commons/Usual";
import {Random} from "./commons/Random";
import {GameButton} from "../commons/GameButton";
import styles from "./NE.module.css"
import {BackImage} from "./commons/BackImage";

const state = ["start", "NewYear", "Random", "Usual"] as const;
export type StateType = typeof state[number];

export function NE() {
    const [stateNE, setStateNE] = useState<StateType>(state[0]);
    return (
            <>
            {stateNE === "start" && (<BackImage>
                <h1>Who would you like to be today?</h1>
                <div className={styles.buttonSwitch}>
                <GameButton title={"NewYear"} onClick={() =>setStateNE("NewYear")}/>
                <GameButton title={"Random"} onClick={() =>setStateNE("Random")} style={{background:"green"}}/>
                <GameButton title={"Usual"} onClick={() =>setStateNE("Usual")} style={{background:"red"}}/>
                </div>
                </BackImage>
            )}
            {stateNE === "NewYear" && (<NewYear setStateNE={setStateNE}/>)}
            {stateNE === "Random" && (<Random setStateNE={setStateNE}/>)}
            {stateNE === "Usual" && (<Usual setStateNE={setStateNE}/>)}
            </>
    )
}
