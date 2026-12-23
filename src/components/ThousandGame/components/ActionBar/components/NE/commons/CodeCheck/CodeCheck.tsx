import {GameButton} from "../../../commons/GameButton";
import type {contextStageDataType} from "../../../../../InitialGameStore/components/StageDataStore/types.ts";
import type {GameDataStateType} from "../../../../../InitialGameStore/components/GameDataStore/types.ts";

type CodeCheckType = {
    contextStageData: contextStageDataType,
    contextGameData : GameDataStateType;
}

export function CodeCheck(props: CodeCheckType){
    const {contextStageData,contextGameData} = props;
    function handleGameButtonClick(){
        const sum = contextStageData.stageDataState.gameCombination.reduce((sumArray,item)=>sumArray+item)
        if(sum === 13){
            contextStageData.setStageDataState({stageState:'gift'})
        }
    }
    return (
        <GameButton title={contextGameData.language === "en" ? "Check Answer" : "Проверить ответ"} onClick={handleGameButtonClick}/>
    )
}