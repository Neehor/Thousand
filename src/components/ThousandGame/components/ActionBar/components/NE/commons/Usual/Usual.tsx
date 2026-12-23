import {GameButton} from "../../../commons/GameButton";
import type {StateType} from "../../NE.tsx";
import {textUsual} from "./textUsual.ts";

type UsualPropsType = {
    setStateNE: (arg: StateType) => void,
}

export function Usual(prop: UsualPropsType) {
    const {setStateNE} = prop;
    return (
        <div style={{display: "flex", justifyContent: "space-between", gap:"2rem"}}>
            <img src={`./NE/PALA.png`} alt="NE" style={{height: "90vh", width: "auto"}}/>
            <div>
                <p>{textUsual.text}</p>
                <GameButton title={"Go Back"} onClick={() => setStateNE("start")}/>
            </div>
        </div>
    )
}