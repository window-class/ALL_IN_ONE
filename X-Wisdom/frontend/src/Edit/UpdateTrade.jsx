import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios';

function UpdateTrade(){
    const [msg, setMsg] = useState("");
    const [msgType, setMsgType] = useState("");
    const navigate = useNavigate();
    const trades = {
        TradeId:'',
        TradeName:''
    };
    const [trade, setTrade] = useState(trades);
const inputHandler = async(e)=>{
    const {name, value} = e.target;
    setTrade({...trade, [name]: value});
    console.log(name, value);
}

const {id} = useParams();
useEffect(()=>{
    axios.get(`http://localhost:8967/jon/getTradeById/${id}`)
    .then((res)=>{
        setTrade(res.data);
        console.log("Id found is:", res);
    })
}, [id]);

const Submit = async(e)=>{
    e.preventDefault();
   try {
    const res = await axios.put(`http://localhost:8967/jon/updateTrade/${id}`, trade);
    console.log("Trade edited well:", res);
    setMsg("Trade updated, directing to available trades...");
    setMsgType("well");
    setTimeout(()=>{navigate('/GetTrade');}, 3000);
   } catch (error) {
    console.log("Error updating Trade:", error);
    setMsg(`Failed to add trade: ${error}`);
    setMsgType("not");
    setTimeout(()=>{window.location.reload();}, 5000);    
   } 
}    
    return(
        <div className="min-h-screen flex bg-gray-900 justify-center items-center">
          <div className="w-lg p-4 bg-gray-50 shadow-blue-300 shadow-md rounded-lg">
            <h1 className="text-2xl font-extrabold text-gray-900">Edit {trade.TradeName} trade</h1>
            <div className={`w-full p-2 ${msgType =='well'?'text-green-500':'text-red-500'}`}>{msg}</div>
            <form onSubmit={Submit}>
            <div>
                <label className="block font-medium text-gray-900 mt-2">Trade - Id</label>
                <input type="text" name="TradeId"
                       onChange={inputHandler} required
                       value={trade.TradeId}
                       placeholder="Enter trade Id..."
                       autoComplete="off"
                className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" />       
            </div>
            <div>
            <label className="block font-medium text-gray-900 mt-2">Trade - Name</label>
            <input type="text" name="TradeName"
                   onChange={inputHandler} required
                   value={trade.TradeName}
                   placeholder="Enter trade name eg: SWD..."
                   autoComplete="off"
            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" />       
        </div> 
        <button type="submit" className="p-2 mt-2 bg-blue-500 text-white font-bold rounded hover:scale-102 hover:cursor-pointer transition-all duration-500">Edit trade</button>
        &nbsp;&nbsp;
        <Link to="/GetTrade" className="p-2 text-blue-500 hover:underline font-medium">Registered list</Link>           
            </form>
            </div>  
        </div>
    )
}

export default UpdateTrade;