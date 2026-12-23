import type {PlayerColor} from "../../../../../InitialGameStore/components/PlayersDataStore/types.ts";
import {WinDiceVM} from "../../../../../GameBoardVM/component/WinDiceVM";
import type {contextStageDataType} from "../../../../../InitialGameStore/components/StageDataStore/types.ts";

type DiceNEType = {
    number: number,
    color: PlayerColor,
    index: number,
    contextStageData: contextStageDataType,
}

export function DiceNE(prop: DiceNEType) {
    const {number, index, color, contextStageData} = prop;

    function handleClick() {
        const dice: number[] = contextStageData.stageDataState.gameCombination
        dice[index] = (contextStageData.stageDataState.gameCombination[index] % 6) + 1;
        contextStageData.setStageDataState({gameCombination: dice});
    }

    return (
        <button
            onClick={handleClick}
            style={{
                background: "transparent",
                border: "none",
                padding: 0,
                boxShadow: "none",
            }}
        >
            <WinDiceVM key={index + 105} number={number} color={color}/>
        </button>
    )
}