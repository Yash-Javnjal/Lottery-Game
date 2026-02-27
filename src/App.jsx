// src/App.jsx
import "./App.css";
import Lottery from "./Lottery.jsx";
import {sum} from './helper.js'

export default function App() {

  let winCond = (ticket)=>{
    return ticket[0]==4;
  }
  return (
       
    <div className="app">
      <h1 className="app-title">Las Vegas Lottery</h1>
        <Lottery n={3} winCond={winCond}/>

    </div>

  );
}
