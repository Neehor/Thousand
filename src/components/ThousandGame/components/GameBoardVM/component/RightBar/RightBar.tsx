import style from "./RightBar.module.css"
import {useGameDataStateContext} from "../../../InitialGameStore/components/GameDataStore";
import {useEffect, useState} from "react";

const seasons = ["all", "winter", "spring", "summer", "autumn"];
type seasonType = string;
type rightBarPropsType = { changeBorder: () => void };

export function RightBar(props: rightBarPropsType) {
    const {changeBorder} = props;
    const gameDataState = useGameDataStateContext();
    const [season, setSeason] = useState<seasonType>("all");
    const [tonDark, setTonDark] = useState(true)

    const changeSeason = () => {
        setSeason(prev => {
            const currentIndex = seasons.indexOf(prev);
            return seasons[(currentIndex + 1) % seasons.length];
        });
    };

    useEffect(() => {if(tonDark){
        document.documentElement.style.backgroundImage =
            `url("${import.meta.env.BASE_URL}${season}.webp")`;
    } else {
        document.documentElement.style.backgroundImage =
            `url("${import.meta.env.BASE_URL}./light/${season}.webp")`;
    }
    }, [season,tonDark]);


    return (
        <section className={style.containerRightBar}>
            <article className={style.language}>
                <button onClick={() => gameDataState.setGameDataState({language: "en"})}
                        style={gameDataState.gameDataState.language === "en" ? {
                            background: "var(--shadow-color)",
                            color: "var(--button-text-color)"
                        } : undefined}>en
                </button>
                <button onClick={() => gameDataState.setGameDataState({language: "ru"})}
                        style={gameDataState.gameDataState.language === "ru" ? {
                            background: "var(--shadow-color)",
                            color: "var(--button-text-color)"
                        } : undefined}>ru
                </button>
            </article>
            <button onClick={changeSeason} className={style.season}>
                {gameDataState.gameDataState.language === "en" ? "Change season" : "Сменить сезон"}
            </button>
            <button onClick={changeBorder} className={style.season}>
                {gameDataState.gameDataState.language === "en" ? "Game Board" : "Выбор вида"}
            </button>
            <button onClick={()=> setTonDark(prevState => !prevState)} className={style.season}>
                {gameDataState.gameDataState.language === "en" ? "Theme" : "Тема"}
            </button>
        </section>
    )
}