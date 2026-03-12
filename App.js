import logo from './logo.svg';
import './App.css';
import { useState } from 'react';




function App() {
  const [number1, setNumber1] = useState(0)
  const [name1, setName1] = useState("BXU")
  const [setRang, setTextColor ] = useState("")
  const [name2 , setAmout] = useState("")
  function changeName() {
    setName1("Buxoro Xalqaro Universiteti")
    const random = Math.floor(Math.random() * 10 + 1)

    if (random >= 1 && random <= 3) {
     setTextColor ("past ball");
     setAmout ("text-red")
    }
    if (random >= 4 && random <= 7) {
     setTextColor ("Ortacha ball");
      setAmout ("text-yellow")
    }
    if (random >= 8 && random <= 10) {
       
       setTextColor("yuqori")
      setAmout("text-green")
    }
    setNumber1(random)
  }
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>{number1}</h1>
        <p>
          {name1} <code> 1-24 ATT</code> guruh zo'r
        </p>
        <h2 className={name2}>{setRang}</h2>
        <button onClick={changeName}> change name</button>
      </header>
    </div>
  );
}

export default App;
