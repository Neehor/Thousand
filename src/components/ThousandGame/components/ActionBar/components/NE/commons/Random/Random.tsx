import {GameButton} from "../../../commons/GameButton";
import type {StateType} from "../../NE.tsx";
import {textRandom} from "./textRandom.ts";
import {TextArea} from "../TextArea";
import {useState} from "react";

type RandomPropsType = {
    setStateNE: (arg: StateType) => void,
}

const randomMassive:number[] = []

function getRandom(){
    if (randomMassive.length === 24) {
        console.log("sda")
        randomMassive.length = 0
        return getRandom()
    }
    const result = Math.floor(Math.random() * 24);
    if(randomMassive.includes(result)) {
        return getRandom()
    }
    else {
        randomMassive.push(result)
        return result
    }
}



export function Random(prop: RandomPropsType) {
    const {setStateNE} = prop;
    // const [random,setRandom] = useState(getRandom());
    const [random, setRandom] = useState<number>(() => getRandom());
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
