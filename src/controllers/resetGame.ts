import { playAgain, result, start, props, frame, NumbersArray } from "../elements/elements";
import displayContent from "../displayContent";

export const resetGame: () => void = () => {
    playAgain.style.display = "none";
    result.textContent = "";
    start.disabled = false;
    props.counter = 0;
    frame.replaceChildren();
    displayContent(frame, NumbersArray);
}