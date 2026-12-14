export type GameDataStateType = {
    language : "en" | "ru";
    darkTheme: boolean;
    turnNumber: number;
}

export type contextGameDataType = {
    gameDataState: GameDataStateType;
    setGameDataState: (newState: Partial<GameDataStateType>) => void;
}