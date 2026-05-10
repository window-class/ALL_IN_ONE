import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router";

function GetGrade(){
    const[grades,setGrades]= useState([]);
    useEffect(()=>{
        const fetchGrade=async()=>{
            axios.get("http://localhost:9591/api/GetAllGrades", grades)
            .then((res)=>{
                setGrades(res.data);
                console.log("data found", res)
            })
            .catch((error)=>{
                console.log("Error to delete grade", error);
            })
        }
        fetchGrade();

    },[]);
      const deleteOne= async(id)=>{
        axios.delete(`http://localhost:9591/api/deleteGrade/${id}`)
        .then((res)=>{
            setGrades((prevGR)=>prevGR.filter((grade)=>grade._id !==id));
            console.log("Deleted:", res);
        })
        .catch((error)=>{
            console.log("Error deleting grade:", error);
        })
    }
      
    return(
    <div className="min-h-screen flex justify-center items-center bg-gray-300">
    <div className="w-2xl p-4 bg-gray-50 shadow-lg rounded-lg">
            <h1 className="text-2xl font-bold p-4">Grades For all candidates</h1>
           <table className="w-full border-1 border-colapse">
             <thead className="bg-green-600 text-white">
                <tr>
                <th className="p-2">No</th>
                <th className="p-2">C.N.Id</th>
                <th className="p-2">L.E.C</th>
                <th className="p-2">Marks</th>
                <th className="p-2" colSpan={2}>action</th>
                </tr>
             </thead>
            <tbody>
            {grades.map((grade, idx)=>(
            <tr key={grade._id} className="hover:bg-green-200">
             <td className="p-2 border font-medium border-gray-500 text-center">{idx +1}</td>
             <td className="p-2 border border-gray-500">{grade.CNI}</td>
             <td className="p-2 border border-gray-500">Category: {grade.LEC}</td>
             <td className="p-2 border border-gray-500">{grade.Marks} /20</td>
             <td className="p-2 border border-gray-500">
             <Link className="p-1 bg-blue-500 text-white hover:bg-blue-700 cursor-pointer rounded"
             to={`/UpdateGrade/`+grade._id}>Edit</Link>
            </td>
             <td className="p-2 border border-gray-500">
            <button onClick={()=>{if(window.confirm(`ready to delete grade?`)) deleteOne(grade._id)}} className="p-1 bg-red-500 hover:bg-red-700 text-white cursor-pointer rounded">delete</button>
            </td>
            </tr>    
            ))}
            </tbody> 
           </table>
           <div className="mt-2 p-2 w-full">
            <Link className="font-medium p-2 text-white float-left bg-green-500 hover:bg-green-700 hover:scale-102 transition-all duration-500 rounded" to="/AddGrade">add new</Link>
            <Link className="font-medium p-2 text-white float-right bg-purple-500 hover:bg-purple-700 hover:scale-102 transition-all duration-500 rounded" to="/">Home</Link>
           </div>
         </div>
        </div>
    )
}

export default GetGrade;