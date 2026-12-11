export type GameDataStateType = {
    language : "en" | "ru";
    darkTheme: boolean;
}

export type contextGameDataType = {
    gameDataState: GameDataStateType;
    setGameDataState: (newState: Partial<GameDataStateType>) => void;
}