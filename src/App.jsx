import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [joke, setJoke] = useState("Loading joke...");

  //api function
  const getrandomJoke = async () => {
    const url = "https://api.freeapi.app/api/v1/public/randomjokes/joke/random";
    const options = {
      method: "GET",
      headers: { accept: "application/json" },
    };

    try {
      const response = await fetch(url, options);
      const data = await response.json();
      setJoke(data.data.content);
    } catch (error) {
      console.error(error);
      setJoke("Failed to load joke!");
    }
  };
  useEffect(() => {
    getrandomJoke();
  }, []);

  return (
    <div>
      <h1>Random Joke Generater</h1>
      <h2>{joke}</h2>

      <button onClick={getrandomJoke}>Next Joke</button>
    </div>
  );
}

export default App;
