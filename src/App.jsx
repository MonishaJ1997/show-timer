import { useState } from "react";
import Timer from "./components/Timer";   // ✅ Make sure path is correct
import "./App.css";

export default function App() {
  const [showTimer, setShowTimer] = useState(true);

  return (
    <div className="app">
      <h1>Mini Project 3: Show/Hide Timer</h1>
      <button onClick={() => setShowTimer(!showTimer)}>
        {showTimer ? "Hide Timer" : "Show Timer"}
      </button>

      {showTimer && <Timer />}
    </div>
  );
}


