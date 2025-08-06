import { props, playAgain, frame, result } from "../elements/elements";


export const chooseCell: (e: MouseEvent) => void = (e: MouseEvent): void => {
    if (!props.starter) return;

    if (e.target instanceof HTMLDivElement && e.target.className === "cell") {

        props.counter++;

        if (
            e.target.firstChild instanceof HTMLButtonElement &&
            e.target.firstChild !== null &&
            e.target.firstChild.textContent !== `${props.counter}`
        ) {

            for (let i = 0; i < frame.children.length; i++) {
                const first = frame.children[i].firstChild!;
                if (first instanceof HTMLButtonElement) {
                    first.style.display = "inline-block";
                }


                if (first.textContent === `${props.counter}`) {
                    if (first instanceof HTMLButtonElement) {
                        first.style.backgroundColor = "lightgreen";
                    }
                }
            }
            if (e.target.firstChild instanceof HTMLButtonElement) {
                e.target.firstChild.style.backgroundColor = "tomato";
            }

            playAgain.style.display = "inline-block";
            props.starter = false;
            return;
        }

        if (e.target.firstChild instanceof HTMLButtonElement) {
            e.target.firstChild.style.display = "inline-block";
        }

        if (props.counter === 9) {

            result.textContent = "Success!";
            for (let i = 0; i < frame.children.length; i++) {
                const firstChild = frame.children[i].firstChild;
                if (firstChild instanceof HTMLButtonElement) {
                    firstChild.style.backgroundColor = "lightgreen";
                }
            }
            props.starter = false;

            playAgain.style.display = "inline-block";
        }
    }

}