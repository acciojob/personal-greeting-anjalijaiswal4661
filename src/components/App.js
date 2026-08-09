import { useState } from "react";

function App() {
  const [name, setName] = useState("");

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Personalized Greeting</h1>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          padding: "10px",
          fontSize: "16px",
          width: "250px",
        }}
      />

      {/* Show greeting only if input is not empty */}
      {name.trim() !== "" && (
        <h2 style={{ marginTop: "20px" }}>
          Hello, {name}!
        </h2>
      )}
    </div>
  );
}

export default App;