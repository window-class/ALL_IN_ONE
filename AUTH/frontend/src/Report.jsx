/*
UNCOMMENT AND USE ORGINAL FIELDS.....
import React, { useEffect, useRef, useState } from "react";
import {useReactToPrint} from 'react-to-print';
import { Link } from "react-router";
import axios from 'axios'
function Report(){

const [reportData, setReportData] = useState([]);
useEffect(()=>{
    axios.get("http://localhost:8967/jon/report", reportData)
    .then((res)=>{
        setReportData(res.data);
        console.log("Report generated successfully");
    })
    .catch((error)=>{
        console.error(error);
    })
}, []);

//Print Logic
const contentRef = useRef(null);
const handlePrint = useReactToPrint({
    contentRef,
});
    return(
        <div className="min-h-screen bg-blue-400">
            <header className="sticky p-2 w-full bg-gray-800 text-white font-bold text-2xl fixed top-0 left-0 z-50 shadow-lg flex justify-between items-center">
            <Link to="/" className="text-white font-bold text-xl hover:bg-blue-300 p-2 rounded hover:text-black transition-all duration-500">Home</Link>
                <Link to="/GetTrade" className="text-white font-bold text-xl hover:bg-blue-300 p-2 rounded hover:text-black transition-all duration-500">trades</Link>
                <Link to="/GetTrainee" className="text-white font-bold text-xl hover:bg-blue-300 p-2 rounded hover:text-black transition-all duration-500">trainees</Link>
                <Link to="/GetMark" className="text-white font-bold text-xl hover:bg-blue-300 p-2 rounded hover:text-black transition-all duration-500">marks</Link>
            </header>
        <button onClick={handlePrint} className="p-2 text-xl font-extrabold bg-pink-700 text-white m-4 hover:cursor-pointer rounded-lg">
        print final report
        </button>    
        <div className="flex justify-center items-center">    
        <div ref={contentRef} className="w-6xl bg-white mt-4 shadow-lg rounded-lg">
            <h1 className="p-2 text-2xl font-extrabold">Today's Final Recorded Results</h1>
            <table className="w-full">
             <thead className="text-xl">
                <tr>
                <th className="p-2">Trade Id</th>
                <th className="p-2">Trainee Id</th>
                <th className="p-2">F_Name</th>
                <th className="p-2">L_Name</th>
                <th className="p-2">Gender</th>
                <th className="p-2">Module Name</th>
                <th className="p-2">F_ass</th>
                <th className="p-2">S_ass</th>
                <th className="p-2">Avrg</th>
                <th className="p-2">Decision</th> 
                </tr>
             </thead>
             <tbody>
                {reportData.map((items)=>(
              <tr key={items} className="border-b-1 border-gray-400 hover:border-blue-500 hover:bg-gray-200">
              <td className="p-2 font-medium">{items.TradeId}</td>
              <td className="p-2 font-medium">{items.TraineeId}</td>
              <td className="p-2 font-medium">{items.FirstName}</td>
              <td className="p-2 font-medium">{items.LastName}</td>
              <td className="p-2 font-medium">{items.Gender}</td>
              <td className="p-2 font-medium">{items.ModuleName}</td>
              <td className="p-2 font-medium">{items.FormativeAssessment}</td>
              <td className="p-2 font-medium">{items.SummativeAssessment}</td> 
              <td className="p-2 font-medium">{items.FormativeAssessment + items.SummativeAssessment /2}</td>
              <td className="p-2 font-medium text-center">{items.FormativeAssessment + items.SummativeAssessment /2 >=70?'Pass':'Fail'}</td>
              </tr>
                ))}
             </tbody>
            </table>
        </div> 
        </div>   
        </div>
    )
}

export default Report; */