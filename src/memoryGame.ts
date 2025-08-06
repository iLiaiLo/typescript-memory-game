import { chooseCell } from "./controllers/chooseCell";
import { displayNums } from "./controllers/dipslayNums";
import { resetGame } from "./controllers/resetGame";
import displayContent from "./displayContent";
import { frame, NumbersArray, playAgain, start } from "./elements/elements";


start.addEventListener("click", displayNums);

frame.addEventListener("click", chooseCell);

playAgain.addEventListener("click", resetGame);

window.addEventListener("load", () => displayContent(frame, NumbersArray));