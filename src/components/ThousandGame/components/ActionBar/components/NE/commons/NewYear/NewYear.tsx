import {GameButton} from "../../../commons/GameButton";
import type {StateType} from "../../NE.tsx";
import {textNewYear} from "./textNewYear.ts";

type NewYearPropsType = {
    setStateNE: (arg:StateType) => void,
}

export function NewYear(prop:NewYearPropsType) {
    const {setStateNE} = prop;
    return (
        <div style={{display: "flex", justifyContent: "space-between", gap:"2rem"}} >
            <img src={`./NE/NE.png`} alt="NE" style={{ height: "90vh", width: "auto" }} />
            <div>
                <p>{textNewYear.text}</p>
                <GameButton title={"Go Back"} onClick={() =>setStateNE("start")}/>
            </div>
        </div>
    )
}