
import { useState } from "react";
import "./App.css";

function App() {

  const [color, setColor] = useState("#6366f1");

  const handleChange = (event) => {
    setColor(event.target.value);
  };

  return (
    <div className="main-container">

      <h1>HEX Color Changer</h1>

      <input
        type="text"
        placeholder="#000000"
        value={color}
        onChange={handleChange}
      />

      <div
        className="color-preview"
        style={{ backgroundColor: color }}
      >
      </div>

      <h3>Color Code: {color}</h3>

    </div>
  );
}

export default App;
