import {initStageDataState} from "../../../InitialGameStore/components/StageDataStore/StageDataStore";
import type {StageDataStateType} from "../../../InitialGameStore/components/StageDataStore/types";
import type {
    contextPlayerDataType, Player
} from "../../../InitialGameStore/components/PlayersDataStore/types";
import {SCORE_DEDUCTION_VALUE} from "../../../../constants.ts";
import {updateBoundaryPoints} from "../commons/updateBoundaryPoints.ts";
import {GameButton} from "../commons/GameButton";
import {useEffect, useRef} from "react";

type PassTheTurnPropsType = {
    points: number
    setStageDataState: (stageData: StageDataStateType) => void;
    contextPlayerData: contextPlayerDataType;
}

function checkEndScore(playerData: Player, points: number) {
    let result = {
        countRedZone: 0,
        score: points ? playerData.score - SCORE_DEDUCTION_VALUE : playerData.score
    }
    if (playerData.countRedZone !== 0) {
        if (playerData.countRedZone === 3) {
            result.countRedZone = 0;
            result.score = playerData.score - SCORE_DEDUCTION_VALUE;
            result = {...result, ...updateBoundaryPoints(result.score)}
        } else {
            result.countRedZone = ++playerData.countRedZone;
        }
    }
    return result;
}

export function PassTheTurn(props: PassTheTurnPropsType) {
    const {points, setStageDataState, contextPlayerData} = props;
    const activePlayerData = contextPlayerData.playersDataState[contextPlayerData.playersDataState.activePlayer]
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const onClickHandler = () => {
        contextPlayerData.setPlayersDataState({...checkEndScore(activePlayerData, points)}, undefined, true);
        setStageDataState(initStageDataState);
    }


    useEffect(() => {
        if (activePlayerData.name !== "AL") return;
        if (timeoutRef.current !== null) return;
        timeoutRef.current = setTimeout(() => {
            onClickHandler()
            timeoutRef.current = null;
        }, 2000);

        return () => {
            if (timeoutRef.current !== null) {
                clearTimeout(timeoutRef.current);
                timeoutRef.current = null;
            }
        };
    }, []);

    // if(contextPlayerData.playersDataState[contextPlayerData.playersDataState.activePlayer].name === "AL" && !timer){
    //     timer = setTimeout(()=>{
    //         const checkStates = checkEndScore(activePlayerData, points)
    //         contextPlayerData.setPlayersDataState({...checkStates}, undefined, true);
    //         setStageDataState(initStageDataState)
    //         console.log("Check States")
    //     }, 2000);
    // }

    // useEffect(() => {
    //     let timer : ReturnType<typeof setTimeout> | undefined;
    //     if(contextPlayerData.playersDataState[contextPlayerData.playersDataState.activePlayer].name === "AL" && !timer){
    //         setTimeout(onClickHandler, 2000);
    //     }
    //     console.log("Check States");
    //
    //     // function choiceToThrow(){
    //     //     if (contextPlayerData.playersDataState[contextPlayerData.playersDataState.activePlayer].name === "AL"){
    //     //         getSetRandomDice()
    //     //     }
    //     // }
    //     return () => {if(timer) clearTimeout(timer)}
    // }, []);

    return (
        <GameButton
            title={'PASS THE TURN'}
            onClick={onClickHandler}
            style={{
                visibility: contextPlayerData.playersDataState[contextPlayerData.playersDataState.activePlayer].name !== "AL" ? "visible" : "hidden"
            }}
        />
    )
}