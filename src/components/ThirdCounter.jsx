import { useCounter } from "../providers/AppContext";

export default function ThirdCounter() {
  const { third, setThird } = useCounter();

  console.log("Компонент ThirdCounter был перерисован!");

  return (
    <div className="counter">
      <h2 className="counter-title">{"<ThirdCounter/>"}</h2>
      <div className="counter-body">
        <button className="counter-btn" onClick={() => setThird(third - 3)}>
          -
        </button>
        <div className="counter-display">{third}</div>
        <button className="counter-btn" onClick={() => setThird(third + 3)}>
          +
        </button>
      </div>
    </div>
  );
}
