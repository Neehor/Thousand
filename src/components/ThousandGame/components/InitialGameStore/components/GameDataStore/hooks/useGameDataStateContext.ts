import {useContext} from "react";
import {GameDataStateContext} from "../GameDataStore.tsx";

export const useGameDataStateContext = () => {
    const context = useContext(GameDataStateContext);
    if (!context) {
        throw new Error('useGameDataStateContext must be used within provider');
    }
    return context;
}