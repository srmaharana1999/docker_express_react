import { useState } from "react";
import "./App.css";
import { useEffect } from "react";

function App() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    fetch("http://localhost:4000/api/message")
      .then((res) => res.json())
      .then((data) => setMessage(data.message))
      .catch((err) => console.log("Error while fetching", err));
  }, []);
  return (
    <div>
      <h2>Hello Welcome to Docker-Express-Vite APP</h2>
      <p>Message from Express Server : {message ?? "No Message"}</p>
    </div>
  );
}

export default App;
