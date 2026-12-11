import type {PlayerColor} from "../../../../InitialGameStore/components/PlayersDataStore/types.ts";
import {colorDice} from "../../../../../constants.ts";
import styles from "./PlayerColorVM.module.css"

type PlayerColorVMProps = {
    namePlayer: string;
    color:PlayerColor,
    changeColor: ()=>void,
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