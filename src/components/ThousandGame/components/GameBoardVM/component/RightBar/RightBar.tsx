import style from "./RightBar.module.css"
import {useGameDataStateContext} from "../../../InitialGameStore/components/GameDataStore";
import {useEffect, useState} from "react";

const seasons = ["all","winter", "spring", "summer", "autumn"];
type seasonType = string;

export function RightBar() {
    const gameDataState = useGameDataStateContext();
    const [season, setSeason] = useState<seasonType>("all");

    const changeSeason = () => {
        setSeason(prev => {
            const currentIndex = seasons.indexOf(prev);
            return seasons[(currentIndex + 1) % seasons.length];
        });
    };

    useEffect(() => {
        document.documentElement.style.backgroundImage =
            `url("${import.meta.env.BASE_URL}${season}.webp")`;
    }, [season]);



    return (
        <section className={style.containerRightBar}>
            <article className={style.language}>
                <button onClick={() => gameDataState.setGameDataState({language: "en"})}
                        style={gameDataState.gameDataState.language === "en" ? {
                            background: "var(--shadow-color)",
                            color: "var(--button-text-color)"} : undefined}>en
                </button>
                <button onClick={() => gameDataState.setGameDataState({language: "ru"})}
                        style={gameDataState.gameDataState.language === "ru" ? {
                            background: "var(--shadow-color)",
                            color: "var(--button-text-color)"} : undefined}>ru
                </button>
            </article>
            <button onClick={changeSeason} className={style.season}>
                {gameDataState.gameDataState.language === "en" ? "Change season" : "Сменить сезон"}
            </button>
        </section>
    )
}