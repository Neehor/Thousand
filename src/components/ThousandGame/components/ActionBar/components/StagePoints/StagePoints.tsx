import styles from "./StagePonts.module.css"
import type {GameDataStateType} from "../../../InitialGameStore/components/GameDataStore/types.ts";

type StagePointsPropsType = {
    points: number;
    contextGameData : GameDataStateType;
}
export function StagePoints(props:StagePointsPropsType){
    const {points,contextGameData} = props;

    return (
        <span className={styles.stagePoints}>
            {points} {contextGameData.language === "en"? "POINTS" : "ОЧКОВ"}
        </span>
    )
}
