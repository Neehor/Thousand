import {GameButton} from "../../../commons/GameButton";
import type {StateType} from "../../NE.tsx";
import {textRandom} from "./textRandom.ts";

type RandomPropsType = {
    setStateNE: (arg: StateType) => void,
}

export function Random(prop: RandomPropsType) {
    const {setStateNE} = prop;
    const random = Math.floor(Math.random() * 11);
    return (
        <div style={{display: "flex", justifyContent: "space-between", gap:"2rem"}}>
            <img src={`./NE/${random}.png`} alt="NE" style={{height: "90vh", width: "auto"}}/>
            <div>
                <p>{textRandom.text}</p>
                <p>{textRandom[`${random}`]}</p>
                <GameButton title={"Go Back"} onClick={() => setStateNE("start")}/>
            </div>
        </div>
    )
}