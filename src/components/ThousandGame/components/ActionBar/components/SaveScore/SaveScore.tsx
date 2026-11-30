import type {StageDataStateType} from "../../../InitialGameStore/components/StageDataStore/types";
import type {
    contextPlayerDataType,
    // PlayersDataStateType
} from "../../../InitialGameStore/components/PlayersDataStore/types";
import {playersName, SCORE_DEDUCTION_VALUE} from "../../../../constants";
import {initStageDataState} from "../../../InitialGameStore/components/StageDataStore/StageDataStore";
import type {Player} from "../../../InitialGameStore/components/PlayersDataStore/types";
import {updateBoundaryPoints} from "../commons/updateBoundaryPoints";
import {GameButton} from "../commons/GameButton";
import {useEffect, useRef} from "react";
// import {timer} from "../ThrowDice"


type SaveScorePropsType = {
    points: number;
    avalibleDiceAmount: number;
    setStageDataState: (stageData: StageDataStateType) => void;
    contextPlayerData: contextPlayerDataType;
}

export function SaveScore(props: SaveScorePropsType) {
    const {points, setStageDataState, contextPlayerData, avalibleDiceAmount} = props;
    const activePlayer = contextPlayerData.playersDataState[contextPlayerData.playersDataState.activePlayer];
    // const inActivePlayer = contextPlayerData.playersDataState.activePlayer !== 'firstPlayer' ? contextPlayerData.playersDataState['firstPlayer'] : contextPlayerData.playersDataState['secondPlayer'];
    const boundaryPointsOfActivePlayer = activePlayer.boundaryPoints;
    const futurePoints = points + activePlayer.score;
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const isInactiveOvertaken = (futurePoints: number, activePlayerScore: number, inActivePlayer: Player) => {
        if (activePlayerScore <= inActivePlayer.score && !(inActivePlayer.countRedZone === 0 && inActivePlayer.boundaryPoints)) {
            return futurePoints > inActivePlayer.score;
        }
    }

    const getOvertakenPlayer = (futurePoints: number, activePlayerScore: number, contextPlayerData: contextPlayerDataType) => {
        const overtakenPlayer = [];
        let overtakenPlayerScore = 0;
        for (const inactivePlayer of playersName) {
            if (contextPlayerData.playersDataState[inactivePlayer] && inactivePlayer !== contextPlayerData.playersDataState.activePlayer) {
                if (isInactiveOvertaken(futurePoints, activePlayerScore, contextPlayerData.playersDataState[inactivePlayer])) {
                    if (contextPlayerData.playersDataState[inactivePlayer].score > overtakenPlayerScore) {
                        overtakenPlayer.length = 0;
                        overtakenPlayer.push(inactivePlayer);
                        overtakenPlayerScore = contextPlayerData.playersDataState[inactivePlayer].score;
                    } else if (contextPlayerData.playersDataState[inactivePlayer].score === overtakenPlayerScore) {
                        overtakenPlayer.push(inactivePlayer)
                    }
                }
            }
        }
        const overtakenPlayerArray = overtakenPlayer.map((overtakenPlayer) => {
            return {
                name: overtakenPlayer,
                overtakenPlayerState: {
                    score: contextPlayerData.playersDataState[overtakenPlayer].score - SCORE_DEDUCTION_VALUE,
                    ...updateBoundaryPoints(contextPlayerData.playersDataState[overtakenPlayer].score - SCORE_DEDUCTION_VALUE)
                }
            }
        })
        return overtakenPlayerArray.length ? overtakenPlayerArray : null
    }

    const updatePlayersData = () => {
        let overtakenPlayer = getOvertakenPlayer(futurePoints, activePlayer.score, contextPlayerData)
        if (overtakenPlayer) {
            contextPlayerData.setPlayersDataState(
                {
                    score: futurePoints,
                    ...updateBoundaryPoints(futurePoints)
                },
                overtakenPlayer
                ,
                true
            )
            // if (isInactiveOvertaken(futurePoints, activePlayer.score, inActivePlayer)) {
            //     contextPlayerData.setPlayersDataState(
            //         {
            //             score: futurePoints,
            //             ...updateBoundaryPoints(futurePoints)
            //         },
            //         {
            //             score: inActivePlayer.score - SCORE_DEDUCTION_VALUE,
            //             ...updateBoundaryPoints(inActivePlayer.score - SCORE_DEDUCTION_VALUE)
            //         },
            //         true
            //     )
        } else {
            contextPlayerData.setPlayersDataState(
                {
                    score: futurePoints,
                    ...updateBoundaryPoints(futurePoints)
                },
                undefined,
                true
            )
        }
    }

    const onClickHandler = () => {
        updatePlayersData();
        setStageDataState(initStageDataState);
    }


    // let timer
    //
    // if(activePlayer.name === "AL" && !timer){
    //   timer = setTimeout(choiceToSave, 1000);
    // }

    function choiceToSave() {
        if (points > boundaryPointsOfActivePlayer) {
            const randomNumber = Math.floor(Math.random() * 101);
            let limit = 100;
            const futureBoundaryPoints = updateBoundaryPoints(futurePoints)
            if (points >= 50) {
                if (points >= 100) limit = 100 - 25;
                else limit = 100 - 10;
            }
            console.log("limit", limit)
            if (futureBoundaryPoints.boundaryPoints) limit = limit + (futureBoundaryPoints.boundaryPoints - 50);
            console.log("limit", limit)
            if (avalibleDiceAmount !== 0) {
                limit = limit - (15 * (5 - avalibleDiceAmount))
            } else {
                limit = limit + 30;
            }
            console.log("limit", limit)
            if (boundaryPointsOfActivePlayer) limit -= 50;
            console.log("randomNumber", randomNumber)
            console.log("limit", limit)
            if (randomNumber >= limit) {
                console.log("save score", points)
                onClickHandler()
            }
        }
    }


    useEffect(() => {
        if (activePlayer.name !== "AL") return;
        if (timeoutRef.current !== null) return;
        timeoutRef.current = setTimeout(() => {
            choiceToSave()
            timeoutRef.current = null;
        }, 2000);

        return () => {
            if (timeoutRef.current !== null) {
                clearTimeout(timeoutRef.current);
                timeoutRef.current = null;
            }
        };
    }, [points]);

    return (
        <GameButton
            title={"SAVE SCORE"}
            onClick={onClickHandler}
            disabled={points < boundaryPointsOfActivePlayer}
            style={{
                visibility: activePlayer.name !== "AL" ? "visible" : "hidden"
            }}
        />
    )
}
