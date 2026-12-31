import {GameButton} from "../../../commons/GameButton";
import type {StateType} from "../../NE.tsx";
import {textRandom} from "./textRandom.ts";
import {TextArea} from "../TextArea";
import {useState} from "react";

type RandomPropsType = {
    setStateNE: (arg: StateType) => void,
}

function getRandom(){
    return Math.floor(Math.random() * 24)
}

export function Random(prop: RandomPropsType) {
    const {setStateNE} = prop;
    const [random,setRandom] = useState(getRandom());
    return (
        <div style={{display: "flex", justifyContent: "space-between", gap:"2rem"}}>
            <img src={`./NE/${random}.png`} alt="NE" style={{height: "90vh", width: "auto"}}/>
            <div>
                <TextArea text={textRandom[random]} />
                <div style={{display: "flex", gap:"2rem"}}>
                    <GameButton title={"Go Back"} onClick={() => setStateNE("start")}/>
                    <GameButton title={"Random again"} onClick={() => setRandom(getRandom())} style={{background:"green"}}/>
                </div>
            </div>
        </div>
    )
}
