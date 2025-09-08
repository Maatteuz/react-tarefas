import { useState } from "react";
import Header from "./components/Header";

const App = () => {

  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <Header setDarkMode={setDarkMode} />
      
    </div>
  );
}

export default App;