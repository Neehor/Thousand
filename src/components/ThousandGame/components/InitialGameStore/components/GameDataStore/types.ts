export type GameDataStateType = {
    language : "en" | "ru";
}

export type contextGameDataType = {
    gameDataState: GameDataStateType;
    setGameDataState: (newState: GameDataStateType) => void;
}