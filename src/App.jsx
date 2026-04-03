import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [quote, getQuote] = useState("");
  const [author, getAuthor] = useState("");

  const fetchData = async () => {
    try {
      const response = await fetch("https://quotable.vercel.app/random");

      const data = await response.json();

      getQuote(data.content);
      getAuthor(data.author);
    } catch (error) {
      console.log("Error fetching quote:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <div className="container">
        <div className="card">
          <p>Random Quote Generator!!</p>
          <br />
          <i>{quote}</i>
          <br />
          <p id="author">Author: {author}</p>
          <br />
          <button onClick={fetchData}>Get a new quote!</button>
        </div>
      </div>
    </>
  );
}
export default App;
