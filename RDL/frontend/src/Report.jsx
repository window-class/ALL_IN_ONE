import React, { useEffect, useRef, useState } from "react";
import axios from 'axios';
import { Link } from "react-router";
import {useReactToPrint} from 'react-to-print';

function Report(){
    const [reportData, setReportData]=useState([]);
    useEffect(()=>{
        const report=async () => {
        axios.get("http://localhost:9591/api/report", reportData)
        .then((res)=>{
            setReportData(res.data);
            console.log("report found");
        })
        .catch((error)=>{
            console.log("Error getting final report", error);
        })
        }
        report();
    }, []);

    const contentRef = useRef(null);
    const print = useReactToPrint({
        contentRef,
    })
    return(
        <div className="min-h-screen flex justify-center items-center bg-gray-300">
         <div>
            <div className="w-6xl p-4 bg-gray-50 shadow-lg rounded-lg" ref={contentRef}>
            <h1 className="text-2xl font-bold p-4">Rwanda Driving Licence New report</h1>
           <table className="w-full border-1 border-colapse">
             <thead className="bg-green-600 text-white">
                <tr>
                <th className="p-2">C.N.Id</th>
                <th className="p-2">F.name</th>
                <th className="p-2">L.name</th>
                <th className="p-2">Sex</th>
                <th className="p-2">Exam date</th>
                <th className="p-2">L.E.C</th>
                <th className="p-2">Phone</th>
                <th className="p-2">Marks</th>
                <th className="p-2">Decision</th>
                </tr>
             </thead>
            <tbody>
            {reportData.map((items, idx)=>(
            <tr key={items} className="hover:bg-green-200">
             <td className="p-2 border border-gray-500">{items.CNI}</td>
             <td className="p-2 border border-gray-500">{items.Fname}</td>
             <td className="p-2 border border-gray-500">{items.Lname}</td>
             <td className="p-2 border border-gray-500">{items.Gender}</td>
             <td className="p-2 border border-gray-500">{items.ExamDate}</td>
             <td className="p-2 border border-gray-500">{items.LEC}</td>
             <td className="p-2 border border-gray-500">{items.Pnumber}</td>
             <td className="p-2 border border-gray-500">{items.Marks} / 20</td>
             <td className={`p-2 border border-gray-500 font-bold ${items.Marks >=12 ? 'text-blue-500' : 'text-red-500'}`}>
              {items.Marks >=12?'Passed':'Failed'}
             </td>
            </tr>    
            ))}
            </tbody> 
           </table>
         </div>
           <div className="mt-2 p-2 w-full">
           <button onClick={print} className="font-medium p-2 text-white float-left cursor-pointer bg-green-500 hover:bg-green-700 hover:scale-102 transition-all duration-500 rounded">Print</button>
           <Link className="font-medium p-2 text-white float-right bg-purple-500 hover:bg-purple-700 hover:scale-102 transition-all duration-500 rounded" to="/">Home</Link>
          </div>
          </div>         
        </div>
    )
}

export default Report;