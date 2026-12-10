import {getCombination} from "./utils/getCombination.ts";
import {getRandomDice} from "./utils/getRandomDice.ts";
import type {contextStageDataType, StageState} from "../../../InitialGameStore/components/StageDataStore/types.ts";
import {GameButton} from "../commons/GameButton";
import {MAX_AVAILABLE_DICE} from "../../../../constants";
import {useEffect} from "react";
import type {GameDataStateType} from "../../../InitialGameStore/components/GameDataStore/types.ts";
import {useActivePlayer} from "../../../../hook/useActivePlayer.ts";

type ThrowDiceType = {
    contextStageData: contextStageDataType,
    contextGameData : GameDataStateType;
}

type resultType = {
    newStageState: StageState,
    newStagePoints: number
}


function checkResultTurnFunc(newStagePoints: number, stagePoints: number, score: number) {
    const futurePoints = newStagePoints + stagePoints + score;
    const result: resultType = {
        newStageState: (newStagePoints) ? "inGame" : "pass",
        newStagePoints: (newStagePoints) ? stagePoints + newStagePoints : 0
    }
    if (futurePoints === 1000) result.newStageState = "win";
    if (futurePoints > 1000) {
        result.newStageState = "pass"
        result.newStagePoints = newStagePoints + stagePoints

    }
    return result
}

export function ThrowDice(props: ThrowDiceType) {
    const {contextStageData, contextGameData} = props;
    const randomDiceCombination = getCombination(getRandomDice(contextStageData.stageDataState.availableDice));
    const activePlayer = useActivePlayer();
    const checkResultTurn = checkResultTurnFunc(
        randomDiceCombination.newStagePoints,
        contextStageData.stageDataState.stagePoints,
        activePlayer.score
    )

    const getAvailableDice = (prevAvailableDice: number, gameCombinationLength: number) => {
        const result = prevAvailableDice - gameCombinationLength;

        if (result > 0) {
            return result
        } else {
            return MAX_AVAILABLE_DICE;
        }
    }

    const getGameCombination = (prevGameCombination: number[], newGameCombination: number[]) => {
        if (prevGameCombination.length === MAX_AVAILABLE_DICE) {
            return newGameCombination;
        } else {
            return prevGameCombination.concat(newGameCombination);
        }
    }

    const getSetRandomDice = () => {
        contextStageData.setStageDataState({
            droppedDice: randomDiceCombination.droppedDice,
            gameCombination: getGameCombination(contextStageData.stageDataState.gameCombination, randomDiceCombination.interimDiceCombination),
            stagePoints: checkResultTurn.newStagePoints,
            stageState: checkResultTurn.newStageState,
            availableDice: getAvailableDice(contextStageData.stageDataState.availableDice, randomDiceCombination.interimDiceCombination.length)
        });
    }


    useEffect(() => {
        let timer: ReturnType<typeof setTimeout> | undefined;
        if (activePlayer.name.slice(0, -2) === "Bot") {
            timer = setTimeout(getSetRandomDice, 2500);
        }

        return () => {
            if (timer) clearTimeout(timer)
        }
    }, [contextStageData]);


    return (
        <GameButton
            title={contextGameData.language === "en"? "THROW DICE" : "БРОСИТЬ КУБИКИ"}
            onClick={getSetRandomDice}
            style={{
                visibility: activePlayer.name.slice(0, -2) !== "Bot" ? "visible" : "hidden"
            }}
        />
    )
}
