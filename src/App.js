import './App.css';
import Card from "./components/Card"
import { useState, useEffect } from 'react';

function App(initialCount) {
  const title = "Vodapi"
  
  const arr = ["voda info", "voda info","voda info","voda info"];

  const [username, setUsername] = useState("Type name here")

  return (
    <div className="App">
      <header>
        <h1>{title}</h1>
      </header>

      <main>
        {/* {arr.map((item, index) => {
          return (
            <section>
              <h2>vodafone Card {index + 1}</h2>
              <p>
                {item} info for card {index + 1}
              </p>
            </section>
          );
        })} */}

        <section>
          <h2>{username}</h2>
          <input onChange={(event) => setUsername(event.target.value)} />
        </section>

      </main>

      <footer>
        --
        <p>Created by Felicity B</p>
      </footer>
    </div>
  );
}

export default App;
