import type {PlayerColor, PlayerKey} from "./components/InitialGameStore/components/PlayersDataStore/types.ts";

export const SCORE_DEDUCTION_VALUE = 50;

/* red and start zones values*/
export const START_ZONE = 65;
export const FIRST_RED_ZONE = {
    start: 295,
    end: 395
}
export const SECOND_RED_ZONE = {
    start: 595,
    end: 695
}
export const MAX_AVAILABLE_DICE = 5;

export const playersName:PlayerKey[] = ["firstPlayer", "secondPlayer", "thirdPlayer", "fourthPlayer", "fifthPlayer", "sixthPlayer"]

export const colorDice:PlayerColor[] = ["#F3811D","#9146C8","#4CAF50","#E65B91","#3185D5","#20A89E"]