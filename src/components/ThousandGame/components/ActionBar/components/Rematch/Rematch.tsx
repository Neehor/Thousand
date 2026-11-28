import type {StageDataStateType} from "../../../InitialGameStore/components/StageDataStore/types.ts";
import type {contextPlayerDataType} from "../../../InitialGameStore/components/PlayersDataStore/types.ts";
import {initStageDataState} from "../../../InitialGameStore/components/StageDataStore/StageDataStore.tsx";
import {initPlayersDataState} from "../../../InitialGameStore/components/PlayersDataStore/PlayersDataStore.tsx";
import {useEffect} from "react";
import {GameButton} from "../commons/GameButton";

type PassTheTurnPropsType = {
    setStageDataState: (stageData: StageDataStateType) => void;
    contextPlayerData: contextPlayerDataType;
}

export function Rematch(props: PassTheTurnPropsType) {
    const {setStageDataState, contextPlayerData} = props;
    // const activePlayer = contextPlayerData.playersDataState.activePlayer;
    // const inactivePlayer = activePlayer !== 'firstPlayer' ? 'firstPlayer' : 'secondPlayer';
    // const activePlayerState = activePlayer !== 'firstPlayer';

    // const onClickHandler = () => {
    //     contextPlayerData.setPlayersDataState(
    //         {...initPlayersDataState[activePlayer],name:contextPlayerData.playersDataState[activePlayer].name},
    //         {...initPlayersDataState[inactivePlayer],name:contextPlayerData.playersDataState[inactivePlayer].name},
    //         activePlayerState
    //     );
    //     setStageDataState(initStageDataState)
    // }

    const onClickHandler = () => {
        contextPlayerData.rematchButtonPlayersDataState()
        setStageDataState(initStageDataState)
    }

    useEffect(() => {
        contextPlayerData.setPlayersDataState({score:1000})
    },[])


    return (
        <GameButton
            title={'START NEW GAME'}
            onClick={onClickHandler}
        />
    )
}
