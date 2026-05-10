import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios';

function UpdateTrainee(){
    const [msg, setMsg] = useState("");
    const [msgType, setMsgType] = useState("");
    const navigate = useNavigate();
    const trainees = {
        TraineeId:'',
        TradeId:'',
        FirstName:'',
        LastName:'',
        Gender:''
    };
    const [trainee, setTrainee] = useState(trainees);
const inputHandler = async(e)=>{
    const {name, value} = e.target;
    setTrainee({...trainee, [name]: value});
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

const {id} = useParams();
useEffect(()=>{
    axios.get(`http://localhost:8967/jon/getTraineeById/${id}`)
    .then((res)=>{
        setTrainee(res.data);
        console.log("Id Found is:", res);
    })
}, [id]);    
const Submit = async(e)=>{
    e.preventDefault();
   try {
    const res = await axios.put(`http://localhost:8967/jon/updateTrainee/${id}`, trainee);
    console.log("Trainee modified well:", res);
    setMsg("Trainee edited, directing to available trainees...");
    setMsgType("well");
    setTimeout(()=>{navigate('/GetTrainee');}, 3000);
   } catch (error) {
    console.log("Error altering Trainee:", error);
    setMsg(`Failed to update trainee: ${error}`);
    setMsgType("not");
    setTimeout(()=>{window.location.reload();}, 5000);    
   } 
}    
    return(
        <div className="min-h-screen flex bg-gray-900 justify-center items-center">
          <div className="w-2xl p-4 bg-gray-50 shadow-blue-300 shadow-md rounded-lg">
            <h1 className="text-2xl font-extrabold text-gray-900">Edit {trainee.LastName} Trainee</h1>
            <div className={`w-full p-2 ${msgType =='well'?'text-green-500':'text-red-500'}`}>{msg}</div>
            <form onSubmit={Submit}>
            <div>
                <label className="block font-medium text-gray-900 mt-2">Trainee - Id</label>
                <input type="text" name="TraineeId"
                       onChange={inputHandler} required
                       value={trainee.TraineeId}
                       placeholder="Enter trainee Id..."
                       autoComplete="off"
                className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" />       
            </div>
            <div>
            <label className="block font-medium text-gray-900 mt-2">Trade - Id</label>
            <select name="TradeId" onChange={inputHandler} required
                   autoComplete="off"
                   value={trainee.TradeId}
            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded">
             <option value="">Select Trade Id</option>
             {trades.map((trade, idx)=>(
             <option value={trade._id} key={trade._id}>{idx +1}. {trade.TradeId}</option>   
             ))}   
            </select>           
        </div> 
            <div>
            <label className="block font-medium text-gray-900 mt-2">First Name</label>
            <input type="text" name="FirstName"
                   onChange={inputHandler} required
                   value={trainee.FirstName}
                   placeholder="Enter first nam..."
                   autoComplete="off"
            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" />       
        </div>
            <div>
            <label className="block font-medium text-gray-900 mt-2">Last Name</label>
            <input type="text" name="LastName"
                   onChange={inputHandler} required
                   value={trainee.LastName}
                   placeholder="Enter last nam..."
                   autoComplete="off"
            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded" />       
        </div> 
            <div>
            <label className="block font-medium text-gray-900 mt-2">Gender</label>
            <select name="Gender" onChange={inputHandler} required
                   autoComplete="off"
                   value={trainee.Gender}
            className="w-full p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded">
             <option value="">Select Gender</option>
             <option value="Male">Male</option> 
             <option value="Female">Female</option>   
            </select>           
        </div>                       
        <button type="submit" className="p-2 mt-2 bg-blue-500 text-white font-bold rounded hover:scale-102 hover:cursor-pointer transition-all duration-500">Edit now</button>
        &nbsp;&nbsp;
        <Link to="/GetTrainee" className="p-2 text-blue-500 hover:underline font-medium">Registered list</Link>           
            </form>
            </div>  
        </div>
    )
}

export default UpdateTrainee;