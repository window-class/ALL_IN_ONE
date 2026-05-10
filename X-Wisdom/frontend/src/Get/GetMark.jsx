import React, { useEffect, useState } from "react";
import {Link} from 'react-router-dom'
import axios from "axios";

function GetMark(){
    const [marks, setMarks] = useState([]);
    useEffect(()=>{
        axios.get("http://localhost:8967/jon/getAllMarks", marks)
        .then((res)=>{
            console.log("All data are found better");
            setMarks(res.data);
        })
        .catch((error)=>{
            console.error(error);
        })
    }, []);

    const deleteOne = async(id)=>{
        axios.delete(`http://localhost:8967/jon/deleteMark/${id}`)
        .then((res)=>{
            setMarks((prevMar)=>prevMar.filter((mar)=>mar._id !==id));
            console.log("Some data deleted:", res);
        })
        .catch((error)=>{
            console.error(error);
        })
    }
    return(
        <div className="min-h-screen flex justify-center items-center bg-gray-600">
           <div className="w-6xl bg-gray-50 rounded-lg shadow-lg">
            <h1 className="text-2xl font-extrabold p-2">Recorded Marks...</h1>
            <table className="w-full">
              <thead>
                <tr className="p-2 bg-blue-500 text-white text-2xl">
                    <th className="p-2">No</th>
                    <th className="p-2">Trade Ids</th>
                    <th className="p-2">Trainee Ids</th>
                    <th className="p-2">Module Names</th>
                    <th className="p-2">For_Ass</th>
                    <th className="p-2">Sum_Ass</th>
                    <th className="p-2" colSpan={2}>operat..</th>
                </tr>
              </thead>
              <tbody>
                {marks.map((mark, idx)=>(
                 <tr key={mark._id} className="border-b-1 border-gray-600 hover:border-blue-400 hover:bg-gray-200">
                    <td className="p-2 font-bold text-center">{idx +1}</td>
                    <td className="p-2">{mark.TradeId}</td>
                    <td className="p-2">{mark.TraineeId}</td>
                    <td className="p-2">{mark.ModuleName}</td>
                    <td className="p-2">{mark.FormativeAssessment}</td>
                    <td className="p-2">{mark.SummativeAssessment}</td>
                    <td className="p-2">
                    <button 
                    onClick={()=>{if(window.confirm(`ready to delete ${mark.ModuleName}?`)) 
                    deleteOne(mark._id)}}
                    className="text-white p-1 font-medium bg-orange-500 hover:bg-red-500 hover:cursor-pointer transion-all duration-500 rounded">delete</button>
                    </td>
                    <td className="p-2">
                    <Link to={`/UpdateMark/`+mark._id}
                    className="text-white p-1 font-medium bg-green-500 hover:bg-green-700 transion-all duration-500 rounded">
                    update
                    </Link>
                    </td>
                 </tr>   
                ))}
              </tbody>
            </table>
        <div className="w-full p-2">
        <Link to="/AddMark" title="Add new trainee" className="text-blue-600 font-medium hover:bg-cyan-500 hover:text-black rounded float-left p-2 mb-2 transition-all duration-500">record new marks</Link>
        <Link to="/" title="home" className="text-blue-600 font-medium hover:bg-pink-700 hover:text-white rounded float-right p-2 mb-2 transion-all duration-500">Home</Link>   
        </div>    
           </div>
        </div>
    )
}

export default GetMark;