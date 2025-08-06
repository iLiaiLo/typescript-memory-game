import { props } from "../elements/elements";
import { frame } from "../elements/elements";

export const displayNums: (e: MouseEvent) => void = (e: MouseEvent): void => {
    if (e.target instanceof HTMLButtonElement) {
        e.target.disabled = true;
    }

    for (let i = 0; i < frame.children.length; i++) {
        const btn = frame.children[i].firstChild;
        if (btn instanceof HTMLButtonElement) {
            btn.style.display = "inline-block";
        }
    }


    setTimeout(() => {
        props.starter = true;
        for (let i = 0; i < frame.children.length; i++) {
            const firstChild = frame.children[i].firstChild;
            if (firstChild instanceof HTMLButtonElement) {
                firstChild.style.display = "none";
            }
        }
    }, 5000);

}