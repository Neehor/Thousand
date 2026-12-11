import {useState} from "react";
import styles from "./PlayerCard.module.css";
import type {Player} from "../../../InitialGameStore/components/PlayersDataStore/types";
import type {contextPlayerDataType} from "../../../InitialGameStore/components/PlayersDataStore/types";
import {playersName} from "../../../../constants.ts";
import type {GameDataStateType} from "../../../InitialGameStore/components/GameDataStore/types.ts";

type PlayerCardPropsType = {
    player: Player;
    playerName: string;
    isActive: boolean;
    setPlayersDataState: contextPlayerDataType["setPlayersDataState"];
    contextGameData : GameDataStateType;
}

export function PlayerCard(props: PlayerCardPropsType) {
    const {player, isActive, setPlayersDataState,playerName,contextGameData} = props;
    const [inputValue, setInputValue] = useState(player.name);

    const onBlurHandler = () => {
        if (!isActive) {
            setPlayersDataState(undefined,[{name:playerName,overtakenPlayerState:{name:inputValue}}])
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
        setPlayersDataState(undefined,[{name:playerName,overtakenPlayerState:{name:botName}}])
    }


    return (
        <article className={`${styles.card}  ${isActive ? "activePlayer" : ""}`}>
            <input value={inputValue}
                   className={inputValue.slice(0, -2)  !== "Bot" && !isActive ? "inactivePlayer" : ""}
                   maxLength={20}
                   onChange={(e) => setInputValue(e.target.value)}
                   onBlur={onBlurHandler}
                   onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
                       if (e.key === "Enter") {
                           e.currentTarget.blur()
                       }
                   }}
                   style={contextGameData.darkTheme && !isActive ? {
                       color: "var(--bg-gameBoard)"
                   } : undefined}
            />
            <button
                className={`${styles.aIButton} ${inputValue.slice(0, -2)  !== "Bot" && !isActive ? "" :"activePlayerButton"}`}
                onClick={onClickHandler}
                // style={{visibility: inputValue.slice(0, -2)  !== "Bot" && !isActive ? "visible" : "hidden"}}
                style={contextGameData.darkTheme && !isActive ? {
                    color: "var(--bg-gameBoard)"
                } : undefined}
            >@</button>
            <span style={contextGameData.darkTheme && !isActive ? {
                color: "var(--bg-gameBoard)"
            } : undefined}>{contextGameData.language === "en"? "SCORE" : "СЧЁТ"}: {player.score}</span>
        </article>
    )
}
