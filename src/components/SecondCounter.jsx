import { useCounter } from "../providers/AppContext";

export default function SecondCounter() {
  const { second, setSecond } = useCounter();

  console.log("Компонент SecondCounter был перерисован!");

  return (
    <div className="counter">
      <h2 className="counter-title">{"<SecondCounter/>"}</h2>
      <div className="counter-body">
        <button className="counter-btn" onClick={() => setSecond(second - 2)}>
          -
        </button>
        <div className="counter-display">{second}</div>
        <button className="counter-btn" onClick={() => setSecond(second + 2)}>
          +
        </button>
      </div>
    </div>
  );
}
