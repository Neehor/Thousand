import {useState} from "react";
import styles from "./PlayerCard.module.css";
import type {Player, PlayerKey} from "../../../InitialGameStore/components/PlayersDataStore/types";
import type {contextPlayerDataType} from "../../../InitialGameStore/components/PlayersDataStore/types";
import {playersName} from "../../../../constants.ts";
import type {GameDataStateType} from "../../../InitialGameStore/components/GameDataStore/types.ts";

type PlayerCardPropsType = {
    player: Player;
    playerName: PlayerKey;
    isActive: boolean;
    setPlayersDataState: contextPlayerDataType["setPlayersDataState"];
    contextGameData : GameDataStateType;
}

export function PlayerCard(props: PlayerCardPropsType) {
    const {player, isActive, setPlayersDataState,playerName,contextGameData} = props;
    const [inputValue, setInputValue] = useState(player.name);

    const onBlurHandler = () => {
        if (!isActive) {
            setPlayersDataState(undefined,[{namePlayer:playerName,overtakenPlayerState:{name:inputValue}}])
            return;
        }
        if (inputValue) {
            setPlayersDataState({name: inputValue})
        } else {
            setInputValue(player.name)
        }
    }

    function onClickHandler() {
        const botName = "Bot-" + (playersName.findIndex(playersName => playersName === playerName) + 1);
        setInputValue(botName)
        setPlayersDataState(undefined,[{namePlayer:playerName,overtakenPlayerState:{name:botName}}])
    }


    return (
        <article className={`${styles.card}  ${isActive ? "activePlayer" : ""}`}>
            <input value={inputValue}
                   className={`${inputValue.slice(0, -2)  !== "Bot" && !isActive ? "inactivePlayer" : ""} ${contextGameData.darkTheme && !isActive ? "inactivePlayerDark" :""}`}
                   maxLength={20}
                   onChange={(e) => setInputValue(e.target.value)}
                   onBlur={onBlurHandler}
                   onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                       if (e.key === "Enter") {
                           e.currentTarget.blur()
                       }
                   }}
            />
            <button
                className={`${styles.aIButton} ${inputValue.slice(0, -2)  !== "Bot" && !isActive ? "" :"activePlayerButton"} ${contextGameData.darkTheme && !isActive ? "inactivePlayerDark" :""}`}
                onClick={onClickHandler}
                // style={{visibility: inputValue.slice(0, -2)  !== "Bot" && !isActive ? "visible" : "hidden"}}
            >@</button>
            <span className={contextGameData.darkTheme && !isActive ? "inactivePlayerDark" :""}>
                {contextGameData.language === "en"? "SCORE" : "СЧЁТ"}: {player.score}
            </span>
        </article>
    )
}
