import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <h1> Welcome to React App!</h1>
      <p>This is a simple page built with <strong>React + Vite</strong>.</p>
      <button onClick={() => alert("Hello!!")}>Click Me</button>
    </div>
  );
}

export default App;
