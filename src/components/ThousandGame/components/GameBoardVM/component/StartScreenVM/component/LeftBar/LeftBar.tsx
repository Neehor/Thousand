import {PlayerColorVM} from "./component";
import styles from "./LeftBar.module.css"
import type {contextPlayerDataType} from "../../../../../InitialGameStore/components/PlayersDataStore/types.ts";
import {playersName} from "../../../../../../constants.ts";
import {PlayerPanel} from "../../../../../PlayerPanel";

type LeftBarProps = {
    contextPlayerData: contextPlayerDataType;
}

export function LeftBar(props: LeftBarProps) {
    const {contextPlayerData} = props;


    return (
        <div className={styles.leftBar}>
            <section className={styles.colorBar}>
                {playersName.slice(0, 3).map((player) => {
                    if (contextPlayerData.playersDataState[player]) {
                        return (<PlayerColorVM key={player} namePlayer={player}
                                               color={contextPlayerData.playersDataState[player].color}
                                               changeColor={contextPlayerData.setPlayersDataState}/>)
                    }})
                }
            </section>
            <PlayerPanel/>
            {contextPlayerData.playersDataState[playersName[3]] &&
            <section className={styles.colorBar}>
                {playersName.slice(3).map((player) => {
                    if (contextPlayerData.playersDataState[player]) {
                    return (<PlayerColorVM key={player} namePlayer={player}
                                                        color={contextPlayerData.playersDataState[player].color}
                                                        changeColor={contextPlayerData.setPlayersDataState}/>)
            }})
                }
            </section>}
        </div>
    )
}