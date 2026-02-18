import { useState } from "react";

const positions = {
    arcanine: {
        x: [0.570, 0.660],
        y: [0.005, 0.089]
    },
    ditto: {
        x: [0.120, 0.2],
        y: [0.72, 0.77]
    },
    magmar: {
        x: [0.73, 0.78],
        y: [0.65, 0.72]
    }
}

const Modal = ({ handleModal, x, y, setFounded, founded, setCrosses }) => {
    const handleClick = (pokemon) => {
        handleModal();

        if (pokemon === "Arcanine" && x >= positions.arcanine.x[0] && x <= positions.arcanine.x[1] && y >= positions.arcanine.y[0] && y <= positions.arcanine.y[1]) {
            if (founded.includes("Arcanine")) {
                console.log("already found");
                return;
            }
            console.log("found");

            setFounded((prev) => [...prev, "Arcanine"]);
            setCrosses((prev) => [...prev, { x, y }]);
        }
        if (pokemon === "Ditto" && x >= positions.ditto.x[0] && x <= positions.ditto.x[1] && y >= positions.ditto.y[0] && y <= positions.ditto.y[1]) {
            console.log("Ditto");
            if (founded.includes("Ditto")) {
                console.log("already found");
                return;
            }
            console.log("found");
            setFounded((prev) => [...prev, "Ditto"]);
            setCrosses((prev) => [...prev, { x, y }]);
        }
        if (pokemon === "Magmar" && x >= positions.magmar.x[0] && x <= positions.magmar.x[1] && y >= positions.magmar.y[0] && y <= positions.magmar.y[1]) {
            console.log("Magmar");
            if (founded.includes("Magmar")) {
                console.log("already found");
                return;
            }
            console.log("found");
            setFounded((prev) => [...prev, "Magmar"]);
            setCrosses((prev) => [...prev, { x, y }]);
        }
    }

    return (
        <div className="modal">

            <div onClick={() => handleClick("Arcanine")}>
                <img className="modal-img" src="/arcanine.png" alt="Arcanine" />
                <p>Arcanine</p>
            </div>
            <div onClick={() => handleClick("Ditto")}>
                <img className="modal-img" src="/ditto.png" alt="Ditto" />
                <p>Ditto</p>
            </div>
            <div onClick={() => handleClick("Magmar")}>
                <img className="modal-img" src="/magmar.png" alt="Magmar" />
                <p>Magmar</p>
            </div>
        </div>
    )
}

export default Modal

export { positions }