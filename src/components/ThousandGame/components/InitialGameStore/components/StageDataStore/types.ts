export type StageState = 'start' | 'win' | 'pass' | 'inGame' | 'NE' | 'gift';

export type StageDataStateType = {
    droppedDice: number[],
    gameCombination: number[],
    availableDice: number,
    stagePoints: number,
    stageState: StageState,
}

export type contextStageDataType = {
    stageDataState: StageDataStateType,
    setStageDataState: (stageData: Partial<StageDataStateType>) => void
}
