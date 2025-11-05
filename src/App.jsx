import AppProvider from "./providers/AppContext";
import FirstCounter from "./components/FirstCounter";
import SecondCounter from "./components/SecondCounter";
import ThirdCounter from "./components/ThirdCounter";

function App() {
  return (
    <AppProvider>
      <div className="app">
        <h1 className="title">Проект с React.Context</h1>
        <div className="list">
          <FirstCounter />
          <SecondCounter />
          <ThirdCounter />
        </div>
      </div>
    </AppProvider>
  );
}

export default App;
