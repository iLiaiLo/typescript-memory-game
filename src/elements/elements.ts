const frame: HTMLDivElement = document.querySelector(".frame")!;
const start: HTMLButtonElement = document.querySelector(".start")!;
const result: HTMLParagraphElement = document.querySelector(".result")!;
const playAgain: HTMLButtonElement = document.querySelector(".play-again")!;

const NumbersArray: number[] = Array.from({ length: 9 }, (_, index) => index + 1);
type propsType = {
    counter: number;
    starter: boolean;
}
const props: propsType = { counter: 0, starter: false };

export { props, frame, start, result, playAgain, NumbersArray };