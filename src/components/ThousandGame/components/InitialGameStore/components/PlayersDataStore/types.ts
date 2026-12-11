export type PartialPlayersDataStateType =
    Omit<Partial<PlayersDataStateType>, "activePlayer"> & {
    activePlayer: PlayerKey;
};

export type PlayersDataStateType = {
    firstPlayer:Player,
    secondPlayer:Player,
    thirdPlayer?:Player,
    fourthPlayer?:Player,
    fifthPlayer?:Player,
    sixthPlayer?:Player,
    activePlayer:PlayerKey}

export type Player = {
    name:string,
    score:number,
    boundaryPoints:number,
    countRedZone:number,
    color:PlayerColor,
}

export type PlayerColor =
    | "#F3811D"
    | "#9146C8"
    | "#4CAF50"
    | "#E65B91"
    | "#3185D5"
    | "#20A89E";


export type PlayerKey =
    | "firstPlayer"
    | "secondPlayer"
    | "thirdPlayer"
    | "fourthPlayer"
    | "fifthPlayer"
    | "sixthPlayer";

export type overtakenPlayerStateType = {
    namePlayer: PlayerKey,
    overtakenPlayerState:Partial<Player>
}

export type contextPlayerDataType = {
    playersDataState: PartialPlayersDataStateType,
    setPlayersDataState: (activePlayerState?: Partial<Player> | undefined,
                          inActivePlayerState?: overtakenPlayerStateType[] | undefined,
                          setActivePlayer?: boolean | undefined) => void,
    addPlayerToPlayersDataState: () => void,
    rematchButtonPlayersDataState: () => void,
}
