import styles from "./PlayerColorVM.module.css"
import type {
    PlayerColor,
    PlayerKey,
    SetPlayersDataStateType
} from "../../../../../../InitialGameStore/components/PlayersDataStore/types.ts";
import {colorDice} from "../../../../../../../constants.ts";

type PlayerColorVMProps = {
    namePlayer: PlayerKey;
    color:PlayerColor,
    changeColor: SetPlayersDataStateType,
}

export function PlayerColorVM(props: PlayerColorVMProps) {
    const {color, changeColor, namePlayer} = props;

    function changePlayerColor() {
        const colorId = colorDice.findIndex(diceColor => diceColor === color);
        changeColor(undefined,[{namePlayer:namePlayer,overtakenPlayerState:{color:colorDice[(colorId+1) % colorDice.length]}}]);
    }

    return (
        <button
            type="button"
            onClick={changePlayerColor}
            className={styles.colorSquare}
            style={{ backgroundColor: color }}
        />
    )
}