import Modal from "./components/modal.jsx"
import Header from "./layouts/header"
import Counter from "./components/counter"
import { useState, useEffect } from "react"
import { positions } from "./components/modal.jsx"
import "/styles/app.css"
function App() {
  const [showModal, setShowModal] = useState(false)
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [founded, setFounded] = useState([]);
  const [crosses, setCrosses] = useState([]);
  console.log(crosses);
  useEffect(() => {
    handleWin();
  }, [founded]);

  const handleClick = (e) => {

    const rect = e.target.getBoundingClientRect();
    const relativeX = (e.clientX - rect.left) / rect.width;
    const relativeY = (e.clientY - rect.top) / rect.height;

    setX(relativeX);
    setY(relativeY);
    e.stopPropagation();

    handleModal();
  }

  const handleModal = () => {
    setShowModal(!showModal)
  }

  const handleWin = () => {
    if (founded.length === 3) {
      alert("You win!");
    }
  }

  return (
    <div className="container">
      <Header />
      <Counter founded={founded} />
      <div className="image-container">
        <img className="pokemons-image" src="/wheresPokemon.webp" alt="Waldo" onClick={handleClick} />
        {crosses && crosses.map((cross, index) => (
          <div key={index} className="cross" style={{ position: "absolute", left: `${cross.x * 100}%`, top: `${cross.y * 100}%` }}>
            <img src="/cross.png" alt="cross" />
          </div>
        ))}
      </div>

      {showModal && <Modal handleModal={handleModal} x={x} y={y} setFounded={setFounded} founded={founded} setCrosses={setCrosses} />}
    </div>
  )
}

export default App
