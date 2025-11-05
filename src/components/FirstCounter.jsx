import { useCounter } from "../providers/AppContext";

export default function FirstCounter() {
  const { first, setFirst } = useCounter();

  console.log("Компонент FirstCounter был перерисован!");

  return (
    <div className="counter">
      <h2 className="counter-title">{"<FirstCounter/>"}</h2>
      <div className="counter-body">
        <button className="counter-btn" onClick={() => setFirst(first - 1)}>
          -
        </button>
        <div className="counter-display">{first}</div>
        <button className="counter-btn" onClick={() => setFirst(first + 1)}>
          +
        </button>
      </div>
    </div>
  );
}
