import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios';

function UpdateMark(){
    const [msg, setMsg] = useState("");
    const [msgType, setMsgType] = useState("");
    const navigate = useNavigate();
    const marks = {
        TradeId:'',
        TraineeId:'',
        ModuleName:'',
        FormativeAssessment:'',
        SummativeAssessment:''
    };
    const [mark, setMark] = useState(marks);
const inputHandler = async(e)=>{
    const {name, value} = e.target;
    setMark({...mark, [name]: value});
    console.log(name, value);
}

    const [trades, setTrades] = useState([]);
    useEffect(()=>{
        axios.get("http://localhost:8967/jon/getAllTrades", trades)
        .then((res)=>{
            console.log("All data are found better");
            setTrades(res.data);
        })
        .catch((error)=>{
            console.error(error);
        })
    }, []);

        const [trainees, setTrainees] = useState([]);
        useEffect(()=>{
            axios.get("http://localhost:8967/jon/getAllTrainees", trainees)
            .then((res)=>{
                console.log("All data are found better");
                setTrainees(res.data);
            })
            .catch((error)=>{
                console.error(error);
            })
        }, []);

        const {id} = useParams();
        useEffect(()=>{
            axios.get(`http://localhost:8967/jon/getMarkById/${id}`)
            .then((res)=>{
                setMark(res.data);
                console.log("Id found is:", res);
            })
        }, [id]);
const Submit = async(e)=>{
    e.preventDefault();
   try {
    const res = await axios.put(`http://localhost:8967/jon/updateMark/${id}`, mark);
    console.log("Mark edited well:", res);
    setMsg("marks updated, directing to available trainees...");
    setMsgType("well");
    setTimeout(()=>{navigate('/GetMark');}, 3000);
   } catch (error) {
    console.log("Error modifying Marks:", error);
    setMsg(`Failed to alt marks: ${error}`);
    setMsgType("not");
    setTimeout(()=>{window.location.reload();}, 5000);    
   } 
}    
    return(
        <div className="min-h-screen flex bg-gray-900 justify-center items-center">
          <div className="w-2xl p-4 bg-gray-50 shadow-blue-300 shadow-md rounded-lg">
            <h1 className="text-2xl font-extrabold text-gray-900">Edit marks for {mark.ModuleName} module</h1>
            <div className={`w-full p-2 ${msgType =='well'?'text-green-500':'text-red-500'}`}>{msg}</div>
            <form onSubmit={Submit}>
            <div>
            <label className="block font-medium text-gray-900 mt-2">Trade - Id</label>
            <select name="TradeId" onChange={inputHandler} required
                   autoComplete="off" value={mark.TradeId}
            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded">
             <option value="">Select Trade Id</option>
             {trades.map((trade, idx)=>(
             <option value={trade._id} key={trade._id}>{idx +1}. {trade.TradeId}</option>   
             ))}   
            </select>           
        </div>
            <div>
            <label className="block font-medium text-gray-900 mt-2">Trainee - Id</label>
            <select name="TraineeId"
                   onChange={inputHandler} required
                   autoComplete="off" value={mark.TraineeId}
            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded">
            <option value="">Select Trade Id</option>
            {trainees.map((trainee, idx)=>(
            <option value={trainee._id} key={trainee._id}>{idx +1}. {trainee.TraineeId}</option>    
            ))}
            </select>           
        </div>         
            <div>
            <label className="block font-medium text-gray-900 mt-2">Module Name</label>
            <input type="text" name="ModuleName"
                   onChange={inputHandler} required
                   placeholder="Enter module name..."
                   autoComplete="off" value={mark.ModuleName}
            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" />       
        </div>
            <div>
            <label className="block font-medium text-gray-900 mt-2">Formative Assessment</label>
            <input type="number" name="FormativeAssessment"
                   onChange={inputHandler} required
                   placeholder="form ass..."
                   value={mark.FormativeAssessment}
                   autoComplete="off"
            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" />       
        </div> 
            <div>
            <label className="block font-medium text-gray-900 mt-2">Summative Assessment</label>
            <input type="number" name="SummativeAssessment"
            onChange={inputHandler} required
            placeholder="summ ass..."
            autoComplete="off" value={mark.SummativeAssessment}
     className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" />           
        </div>                       
        <button type="submit" className="p-2 mt-2 bg-blue-500 text-white font-bold rounded hover:scale-102 hover:bg-green-600 hover:cursor-pointer transition-all duration-500">alt marks</button>
        &nbsp;&nbsp;
        <Link to="/GetMark" className="p-2 text-blue-500 hover:underline font-medium">Recorded mark</Link>           
            </form>
            </div>  
        </div>
    )
}

export default UpdateMark;