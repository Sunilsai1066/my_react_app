import React, { useState } from "react";

function App() {
  const [message, setMessage] = useState("");

  const getMessage = async () => {
    const response = await fetch("/api/hello");
    const data = await response.json();
    setMessage(data.message);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React + Python App</h1>
      <button onClick={getMessage}>Get Message</button>
      <p>{message}</p>
    </div>
  );
}

export default App;
