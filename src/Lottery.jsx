import Ticket from "./Ticket";
import { useState } from "react";
import {genTicket,sum} from './helper.js';
import './Lottery.css'

export default function Lottery({n,winCond}){
    let [ticket,setTicket]=useState(genTicket(n));
    let isWin = winCond(ticket);

    let buyTicket=()=>{
        setTicket(genTicket(n));
    }

    return(
        <div className="Lottery-game">
            < Ticket ticket={ticket}/>
            <button onClick={buyTicket} className="btn">Buy Ticket</button>
            <h2 className="msg">{isWin && "Congratulations you won"}</h2>

        </div>

        
    )
}