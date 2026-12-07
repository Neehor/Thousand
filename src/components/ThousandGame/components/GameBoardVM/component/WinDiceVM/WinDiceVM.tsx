import {playersName} from "../../../../constants.ts";
import type {PlayerKey} from "../../../InitialGameStore/components/PlayersDataStore/types.ts";

type WinDiceVMPropsType = {
    number: number,
    color: PlayerKey,
};

const colorDice = ["#F3811D","#9146C8","#4CAF50","#E65B91","#3185D5","#20A89E"]


export function WinDiceVM(props: WinDiceVMPropsType) {
    const {number,color} = props;
    const diceColor = colorDice[playersName.findIndex(player => player === color)];


    return (
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <use href="#stroke0_353_300" fill={diceColor}/>
            <mask id="stroke1_353_300" fill="white">
                <use href="#stroke0_353_300"/>
            </mask>
            <path d="M88.8889 0H11.1111C4.98333 0 0 4.98333 0 11.1111V88.8889C0 95.0167 4.98333 100 11.1111 100H88.8889C95.0167 100 100 95.0167 100 88.8889V11.1111C100 4.98333 95.0167 0 88.8889 0Z" stroke-width="4" stroke="black" mask="url(#stroke1_353_300)"/>
            {(number === 2 || number === 3 || number === 4 || number === 5 || number === 6) && <path d="M27.5 35C31.9183 35 35.5 31.4183 35.5 27C35.5 22.5817 31.9183 19 27.5 19C23.0817 19 19.5 22.5817 19.5 27C19.5 31.4183 23.0817 35 27.5 35Z" fill="black"/>}
            {(number === 6) && <path d="M27.5 58C31.9183 58 35.5 54.4183 35.5 50C35.5 45.5817 31.9183 42 27.5 42C23.0817 42 19.5 45.5817 19.5 50C19.5 54.4183 23.0817 58 27.5 58Z" fill="black"/>}
            {(number === 6) && <path d="M71.5 58C75.9183 58 79.5 54.4183 79.5 50C79.5 45.5817 75.9183 42 71.5 42C67.0817 42 63.5 45.5817 63.5 50C63.5 54.4183 67.0817 58 71.5 58Z" fill="black"/>}
            {(number === 2 || number === 3 || number === 4 || number === 5 || number === 6) && <path d="M71.5 80C75.9183 80 79.5 76.4183 79.5 72C79.5 67.5817 75.9183 64 71.5 64C67.0817 64 63.5 67.5817 63.5 72C63.5 76.4183 67.0817 80 71.5 80Z" fill="black"/>}
            {(number === 4 || number === 5 || number === 6) && <path d="M27.5 80C31.9183 80 35.5 76.4183 35.5 72C35.5 67.5817 31.9183 64 27.5 64C23.0817 64 19.5 67.5817 19.5 72C19.5 76.4183 23.0817 80 27.5 80Z" fill="black"/>}
            {(number === 4 || number === 5 || number === 6) && <path d="M71.5 35C75.9183 35 79.5 31.4183 79.5 27C79.5 22.5817 75.9183 19 71.5 19C67.0817 19 63.5 22.5817 63.5 27C63.5 31.4183 67.0817 35 71.5 35Z" fill="black"/>}
            {(number === 1 || number === 3 || number === 5) && <path d="M50.5 58C54.9183 58 58.5 54.4183 58.5 50C58.5 45.5817 54.9183 42 50.5 42C46.0817 42 42.5 45.5817 42.5 50C42.5 54.4183 46.0817 58 50.5 58Z" fill="black"/>}

            <defs>
                <path id="stroke0_353_300" d="M88.8889 0H11.1111C4.98333 0 0 4.98333 0 11.1111V88.8889C0 95.0167 4.98333 100 11.1111 100H88.8889C95.0167 100 100 95.0167 100 88.8889V11.1111C100 4.98333 95.0167 0 88.8889 0Z"/>
            </defs>
        </svg>
    )
}
