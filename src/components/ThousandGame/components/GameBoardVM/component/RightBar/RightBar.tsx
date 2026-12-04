import style from "./RightBar.module.css"
import {useGameDataStateContext} from "../../../InitialGameStore/components/GameDataStore";

export function RightBar() {
    const gameDataState = useGameDataStateContext();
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
        </section>
    )
}