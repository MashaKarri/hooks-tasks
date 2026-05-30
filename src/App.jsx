import { useContext, useState, createContext, useRef } from "react";

const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState("dark");

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Home />
    </ThemeContext.Provider>
  );
}

function Home() {
  const refBtn = useRef(0);
  const { theme } = useContext(ThemeContext);

  const colors =
    theme === "dark"
      ? {
          bg: "#1a1a1a",
          text: "#f5f5f5",
          card: "#2a2a2a",
        }
      : {
          bg: "#f5f5f5",
          text: "#1a1a1a",
          card: "#ffffff",
        };

  const handleClick = () => {
    refBtn.current++;
    console.log(refBtn.current);
  };

  return (
    <div
      style={{
        background: colors.bg,
        color: colors.text,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "16px",
        transition: "all 0.3s ease",
        fontFamily: "Cabin, sans-serif",
      }}
    >
      <h1
        style={{
          margin: 0,
          fontWeight: 600,
        }}
      >
        Home
      </h1>
      <ButtonTheme />
      <button
        onClick={handleClick}
        style={{
          background: colors.card,
          color: colors.text,
          border: "1px solid #8883",
          borderRadius: "8px",
          padding: "10px 18px",
          cursor: "pointer",
          fontFamily: "Lora, serif",
          fontSize: "16px",
          transition: "0.2s",
        }}
      >
        +
      </button>
    </div>
  );
}

function ButtonTheme() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <button
      style={{
        background: theme === "dark" ? "#2a2a2a" : "#ffffff",
        color: theme === "dark" ? "#f5f5f5" : "#1a1a1a",
        border: "1px solid #8883",
        borderRadius: "8px",
        padding: "10px 18px",
        cursor: "pointer",
        fontFamily: "Lora, serif",
        fontSize: "16px",
        transition: "all 0.2s ease",
      }}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      Змінити тему
    </button>
  );
}

export default App;
