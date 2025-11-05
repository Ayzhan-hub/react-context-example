import { useState, createContext, useContext } from "react";

const AppContext = createContext();

export function useCounter() {
  return useContext(AppContext);
}

export default function AppProvider({ children }) {
  const [first, setFirst] = useState(0);
  const [second, setSecond] = useState(0);
  const [third, setThird] = useState(0);

  return (
    <AppContext.Provider value={{ first, setFirst, second, setSecond, third, setThird }}>
      {children}
    </AppContext.Provider>
  );
}
