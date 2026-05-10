import React, { useEffect, useState } from "react";
import axios from 'axios'
import {Link, useNavigate, useParams} from 'react-router-dom'


function UpdateCandidate(){
    const navigate = useNavigate();
    const [msg, setMsg] = useState("");
    const [msgType, setMsgType] = useState("");
const candidates = {
    CNI:'',Fname:'',Lname:'', Gender:'', DOB:'', ExamDate:'',Pnumber:''
    };
const [candidate, setCandidate]=useState(candidates);
const {CNI, Fname, Lname, Gender, DOB, ExamDate, Pnumber} = candidate;
const inputHandle = async(e)=>{
    const {name, value} = e.target;
    setCandidate({...candidate, [name]: value});
}
const {id} = useParams();
useEffect(()=>{
    axios.get(`http://localhost:9591/api/getCandidateById/${id}`)
    .then((res)=>{
        setCandidate(res.data);
        console.log("Found Id is:", res);
    })
},[id]);
const submitForm = async(e)=>{
    e.preventDefault();
   try {
    const res = await axios.put(`http://localhost:9591/api/updateCandidate/${id}`, candidate);
    console.log("Candidate updated well:", res);
    setMsg(`Successfully updated, redirecting...`);
    setMsgType("well");
    setTimeout(()=>{navigate("/GetCandidate");}, 4500);
   } catch (error) {
    console.log("Failed to alt candidate:", error);
    setMsg(`update failed with error: ${error}, refreshing...`);
    setMsgType("not");
    setTimeout(()=>{window.location.reload();}, 5500);
   } 
}
    return(
        <div className="min-h-screen flex justify-center items-center bg-gray-300">
         <div className="w-xl bg-gray-50 p-4 shadow-lg rounded-lg">
            <h1 className="text-xl font-bold p-2">Edit {Fname} candidate</h1>
            {msg &&(<p className={`text-center ${msgType=='well'?'text-green-500 bg-green-200 p-2 rounded border-1 border-green-500':'text-red-500 bg-red-200 p-2 rounded border-1 border-red-500'}`}>{msg}</p>)}
            <form onSubmit={submitForm}>
                <div className="grid grid-cols-2 gap-2">
                <div>
                    <label htmlFor="CNI" className="block font-medium mt-2">Candidate National Id</label>
                    <input type="number" name="CNI" placeholder="enter Id..."
                           autoComplete="off" onChange={inputHandle}
                           value={CNI} minLength={16} maxLength={16}
                           className="w-full outline-1 outline-blue-400 p-2 focus:outline-none focus:ring-2 focus:ring-green-400 rounded"
                           required id="CNI"/>
                </div>
                <div>
                <label htmlFor="Fname" className="block font-medium mt-2">First Name</label>
                <input type="text" name="Fname" placeholder="enter first nam..."
                       autoComplete="off" onChange={inputHandle}
                       value={Fname}
                       className="w-full outline-1 outline-blue-400 p-2 focus:outline-none focus:ring-2 focus:ring-green-400 rounded"
                       required id="Fname"/>
            </div>
                <div>
                <label htmlFor="Lname" className="block font-medium mt-2">Last Name</label>
                <input type="text" name="Lname" placeholder="enter last nam..."
                       autoComplete="off" onChange={inputHandle}
                       value={Lname}
                       className="w-full outline-1 outline-blue-400 p-2 focus:outline-none focus:ring-2 focus:ring-green-400 rounded"
                       required id="Lname"/>
            </div>
            <div>
                    <label htmlFor="Gender" className="block font-medium mt-2">Gender</label>
                    <select name="Gender" value={Gender}
                           autoComplete="off" onChange={inputHandle}
                           className="w-full outline-1 outline-blue-400 p-2 focus:outline-none focus:ring-2 focus:ring-green-400 rounded"
                           required id="Gender">
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    </select>        
                </div>
                <div>
                <label htmlFor="DOB" className="block font-medium mt-2">Date of birth</label>
                <input type="datetime-local" name="DOB"
                       autoComplete="off" onChange={inputHandle}
                       value={DOB}
                       className="w-full outline-1 outline-blue-400 p-2 focus:outline-none focus:ring-2 focus:ring-green-400 rounded"
                       required id="DOB"/>
            </div>
                <div>
                <label htmlFor="ExamDate" className="block font-medium mt-2">Exam date</label>
                <input type="datetime-local" name="ExamDate"
                       autoComplete="off" onChange={inputHandle}
                       value={ExamDate}
                       className="w-full outline-1 outline-blue-400 p-2 focus:outline-none focus:ring-2 focus:ring-green-400 rounded"
                       required id="ExamDate"/>
            </div>
                <div>
                <label htmlFor="Pnumber" className="block font-medium mt-2">Phone Number</label>
                <input type="number" name="Pnumber" placeholder="enter phone"
                       autoComplete="off" onChange={inputHandle}
                       value={Pnumber} minLength={10} maxLength={15}
                       className="w-full outline-1 outline-blue-400 p-2 focus:outline-none focus:ring-2 focus:ring-green-400 rounded"
                       required id="Pnumber"/>
            </div>  
            </div>
            <button type="submit" className="mt-2 p-2 bg-purple-600 font-medium text-white cursor-pointer hover:bg-purple-700 hover:scale-98 transition rounded">Update {Lname} {Fname}</button>
            &nbsp;&nbsp;
            <Link to="/GetCandidate"><span className="w-full p-2 bg-green-500 rounded text-white font-medium">View List</span></Link>                                     
            </form>
         </div>
        </div>
    )
}

export default UpdateCandidate;