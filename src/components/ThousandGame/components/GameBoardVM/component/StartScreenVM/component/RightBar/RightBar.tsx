import style from "./RightBar.module.css"
import {useEffect, useState} from "react";
import {useGameDataStateContext} from "../../../../../InitialGameStore/components/GameDataStore";

const seasons:seasonType[] = ["all", "winter", "spring", "summer", "autumn"];
type seasonType = "all"| "winter"| "spring"|"summer"|"autumn";
type rightBarPropsType = {
    changeBorder: () => void;
    darkTheme: boolean;
    setDarkTheme: () => void;
};

export function RightBar(props: rightBarPropsType) {
    const {changeBorder,darkTheme,setDarkTheme} = props;
    const gameDataState = useGameDataStateContext();
    const [season, setSeason] = useState<seasonType>("all");
    const [tonDark, setTonDark] = useState(true)

    const changeSeason = () => {
        setSeason(prev => {
            const currentIndex = seasons.indexOf(prev);
            return seasons[(currentIndex + 1) % seasons.length];
        });
    };

    // useEffect(() => {if(tonDark){
    //     document.documentElement.style.backgroundImage =
    //         `url("${import.meta.env.BASE_URL}${season}.webp")`;
    // } else {
    //     document.documentElement.style.backgroundImage =
    //         `url("${import.meta.env.BASE_URL}./light/${season}.webp")`;
    // }
    // }, [season,tonDark]);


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
            <button onClick={()=> {setTonDark(prevState => !prevState);
                setDarkTheme();
                gameDataState.setGameDataState({darkTheme:!darkTheme})
            }} className={style.season}
                    style={darkTheme ? {
                        background: "var(--shadow-color)",
                        color: "var(--button-text-color)"
                    } : undefined}
            >
                {gameDataState.gameDataState.language === "en" ? "Theme" : "Тема"}
            </button>
            <button onClick={changeSeason} className={style.season}>
                {gameDataState.gameDataState.language === "en" ? "Change season" : "Сменить сезон"}
            </button>
            <button onClick={changeBorder} className={style.season}>
                {gameDataState.gameDataState.language === "en" ? "Game Board" : "Выбор вида"}
            </button>
        </section>
    )
}
