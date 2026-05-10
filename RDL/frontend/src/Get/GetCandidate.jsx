import React, { useEffect, useState } from "react";
import axios from 'axios';
import { Link } from "react-router";

function GetCandidate(){
    const [candidates, setCandidates]=useState([]);
    useEffect(()=>{
        const fetchCands=async () => {
        axios.get("http://localhost:9591/api/getAllCandidates", candidates)
        .then((res)=>{
            setCandidates(res.data);
            console.log("Data found:", res);
        })
        .catch((error)=>{
            console.log("Error getting data:", error);
        })
        }
        fetchCands();
    }, []);

    const deleteOne=async (id) => {
        axios.delete(`http://localhost:9591/api/deleteCandidate/${id}`)
        .then((res)=>{
            setCandidates((prevCand)=>prevCand.filter((cand)=>cand._id !==id));
            console.log("Deleted:", res);
        })
        .catch((error)=>{
            console.log("Error deleting candidate:", error);
        })
    }
    return(
        <div className="min-h-screen flex justify-center items-center bg-gray-300">
         <div className="w-6xl p-4 bg-gray-50 shadow-lg rounded-lg">
            <h1 className="text-2xl font-bold p-4">Available Candidates</h1>
           <table className="w-full border-1 border-colapse">
             <thead className="bg-green-600 text-white">
                <tr>
                <th className="p-2">No</th>
                <th className="p-2">C.N.Id</th>
                <th className="p-2">F.name</th>
                <th className="p-2">L.name</th>
                <th className="p-2">Sex</th>
                <th className="p-2">D.Birth</th>
                <th className="p-2">Exam date</th>
                <th className="p-2">Phone</th>
                <th className="p-2" colSpan={2}>action</th>
                </tr>
             </thead>
            <tbody>
            {candidates.map((cand, idx)=>(
            <tr key={cand._id} className="hover:bg-green-200">
             <td className="p-2 border font-medium border-gray-500 text-center">{idx +1}</td>
             <td className="p-2 border border-gray-500">{cand.CNI}</td>
             <td className="p-2 border border-gray-500">{cand.Fname}</td>
             <td className="p-2 border border-gray-500">{cand.Lname}</td>
             <td className="p-2 border border-gray-500">{cand.Gender}</td>
             <td className="p-2 border border-gray-500">{cand.DOB}</td>
             <td className="p-2 border border-gray-500">{cand.ExamDate}</td>
             <td className="p-2 border border-gray-500">{cand.Pnumber}</td>
             <td className="p-2 border border-gray-500">
             <Link className="p-1 bg-blue-500 text-white hover:bg-blue-700 cursor-pointer rounded"
             to={`/UpdateCandidate/`+cand._id}>Edit</Link>
            </td>
             <td className="p-2 border border-gray-500">
            <button onClick={()=>{if(window.confirm(`ready to delete ${cand.Lname} candidate?`)) deleteOne(cand._id)}} className="p-1 bg-red-500 hover:bg-red-700 text-white cursor-pointer rounded">delete</button>
            </td>
            </tr>    
            ))}
            </tbody> 
           </table>
           <div className="mt-2 p-2 w-full">
            <Link className="font-medium p-2 text-white float-left bg-green-500 hover:bg-green-700 hover:scale-102 transition-all duration-500 rounded" to="/AddCandidate">add new</Link>
            <Link className="font-medium p-2 text-white float-right bg-purple-500 hover:bg-purple-700 hover:scale-102 transition-all duration-500 rounded" to="/">Home</Link>
           </div>
         </div>
        </div>
    )
}

export default GetCandidate;