// export type PartialPlayersDataStateType =
//     Omit<Partial<PlayersDataStateType>, "activePlayer"> & {
//     activePlayer: PlayerKey;
// };

// export type PlayersDataStateType = {
//     firstPlayer:Player,
//     secondPlayer:Player,
//     thirdPlayer?:Player,
//     fourthPlayer?:Player,
//     fifthPlayer?:Player,
//     sixthPlayer?:Player,
//     activePlayer:PlayerKey}

export type PlayersDataStateType = {
    [K in PlayerKey]?: Player;
} & {
    firstPlayer: Player;
    secondPlayer: Player;
    activePlayer: PlayerKey;
};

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

export type SetPlayersDataStateType = (
    activePlayerState?: Partial<Player>,
    inActivePlayerState?: overtakenPlayerStateType[],
    setActivePlayer?: boolean
) => void;

export type contextPlayerDataType = {
    playersDataState: PlayersDataStateType,
    setPlayersDataState: SetPlayersDataStateType
    addPlayerToPlayersDataState: () => void,
    rematchButtonPlayersDataState: () => void,
}
