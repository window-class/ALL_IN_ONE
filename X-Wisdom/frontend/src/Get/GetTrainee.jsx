import React, { useEffect, useState } from "react";
import {Link} from 'react-router-dom'
import axios from "axios";

function GetTrainee(){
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

    const deleteOne = async(id)=>{
        axios.delete(`http://localhost:8967/jon/deleteTrainee/${id}`)
        .then((res)=>{
            setTrainees((prevTrai)=>prevTrai.filter((trai)=>trai._id !==id));
            console.log("Some data deleted:", res);
        })
        .catch((error)=>{
            console.error(error);
        })
    }
    return(
        <div className="min-h-screen flex justify-center items-center bg-gray-600">
           <div className="w-4xl bg-gray-50 rounded-lg shadow-lg">
            <h1 className="text-2xl font-extrabold p-2">Available Trades...</h1>
            <table className="w-full">
              <thead>
                <tr className="p-2 bg-blue-500 text-white text-2xl">
                    <th className="p-2">No</th>
                    <th className="p-2">Trainee Ids</th>
                    <th className="p-2">First Names</th>
                    <th className="p-2">Last Names</th>
                    <th className="p-2">Gender</th>
                    <th className="p-2" colSpan={2}>actions</th>
                </tr>
              </thead>
              <tbody>
                {trainees.map((trainee, idx)=>(
                 <tr key={trainee._id} className="border-b-1 border-gray-600 hover:border-blue-400 hover:bg-gray-200">
                    <td className="p-2 font-bold text-center">{idx +1}</td>
                    <td className="p-2">{trainee.TraineeId}</td>
                    <td className="p-2">{trainee.FirstName}</td>
                    <td className="p-2">{trainee.LastName}</td>
                    <td className="p-2">{trainee.Gender}</td>
                    <td className="p-2">
                    <button 
                    onClick={()=>{if(window.confirm(`ready to delete ${trainee.LastName}?`)) 
                    deleteOne(trainee._id)}}
                    className="text-white p-1 font-medium bg-orange-500 hover:bg-red-500 hover:cursor-pointer transion-all duration-500 rounded">delete</button>
                    </td>
                    <td className="p-2">
                    <Link to={`/UpdateTrainee/`+trainee._id}
                    className="text-white p-1 font-medium bg-green-500 hover:bg-green-700 transion-all duration-500 rounded">
                    update
                    </Link>
                    </td>
                 </tr>   
                ))}
              </tbody>
            </table>
        <div className="w-full p-2">
        <Link to="/AddTrainee" title="Add new trainee" className="text-blue-600 font-medium hover:bg-cyan-500 hover:text-black rounded float-left p-2 mb-2 transition-all duration-500">new trainee</Link>
        <Link to="/" title="home" className="text-blue-600 font-medium hover:bg-pink-700 hover:text-white rounded float-right p-2 mb-2 transion-all duration-500">Home</Link>   
        </div>    
           </div>
        </div>
    )
}

export default GetTrainee;