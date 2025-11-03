import { useState } from "react";
import {Toaster,toast} from 'react-hot-toast';
function App() {
  const [length, setLength] = useState(8);
  const [letters, setLetters] = useState(false);
  const [numbers, setNumbers] = useState(false);
  const [symbols, setSymbols] = useState(false);
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    let arrLetters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    let arrNumbers = "0123456789".split("");
    let arrSymbols = "@#$%^&*!?".split("");

    if(!letters && !numbers && !symbols ){
      toast.error("Vous devez choisir au moins une option !");
      return;
    };
  
    let arrays = [];

    if (letters) arrays = arrays.concat(arrLetters);
    if (numbers) arrays = arrays.concat(arrNumbers);
    if (symbols) arrays = arrays.concat(arrSymbols);


    let pass = "";
    for (let i = 0; i < length; i++) {
      pass += arrays[Math.floor(Math.random() * arrays.length)];
    }
    setPassword(pass);
    };

return (
  <div className="container">
    <h2>🔐 Password Generator</h2>

    <div className="password-box">
      <span>{password ||"password"}</span>
      <button onClick={() => navigator.clipboard.writeText(password)}>📋</button>
    </div>

  
    <label>
      Length:
      <input
        type="number"
        value={length}
        min="4"
        max="30"
        onChange={(e) => setLength(Number(e.target.value))}
      />
    
    </label>
    

    <label>
      <input
        type="checkbox"
        checked={letters}
        onChange={(e) => setLetters(e.target.checked)}
      />
      Letters
    </label>

    <label>
      <input
        type="checkbox"
        checked={numbers}
        onChange={(e) => setNumbers(e.target.checked)}
      />
      Numbers
    </label>

    <label>
      <input
        type="checkbox"
        checked={symbols}
        onChange={(e) => setSymbols(e.target.checked)}
      />
      Symbols
    </label>

    <button type="button" onClick={generatePassword}>
      Generate
    </button>
    <Toaster position="top-center" reverseOrder={false}></Toaster>
  </div>
  
);
}
export default App;