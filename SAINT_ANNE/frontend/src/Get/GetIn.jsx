import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router";

export function GetIn(){
    const [data, setData]=useState([]);
    useEffect(()=>{
        axios.get("http://localhost:8895/api/getIn", data)
        .then((res)=>{
            setData(res.data);
        })
        .catch((error)=>{
            console.log("Failed to fetch data", error);
        })
    },[]);
 const deleteOne=async (id) => {
    axios.delete(`http://localhost:8895/api/deleteIn/${id}`)
    .then((res)=>{
        setData((prev)=>prev.filter((data)=>data._id !==id));
        console.log('something deleted:', res);
    })
 }
    
    return(
        <div className="min-h-screen flex flex-col justify-center items-center bg-gray-500">
          <div className="sm:w-lg md:w-xl lg:w-4xl bg-gray-50 rounded">
           <table className="w-full border border-collapse">
             <thead className="bg-green-600 text-xl text-white">
                <tr>
                    <th className="p-2 border">No</th>
                    <th className="p-2 border">Product Id</th>
                    <th className="p-2 border">Date</th>
                    <th className="p-2 border">Quantity</th>
                    <th className="p-2 border">Unit Price</th>
                    <th className="p-2 border">Total Price</th>
                    <th colSpan={2} className="p-2 border">action</th>
                </tr>
             </thead>
             <tbody>
                {data.map((item, idx)=>(
                 <tr key={item._id} className="hover:border-blue-400 hover:bg-blue-200">
                    <td className="p-2 border text-center font-medium">{idx +1}</td>
                    <td className="p-2 border">{item.ProductId}</td>
                    <td className="p-2 border">{item.Date}</td>
                    <td className="p-2 border text-center">{item.Quantity}</td>
                    <td className="p-2 border text-center">{item.UnitPrice} Frw</td>
                    <td className="p-2 border text-center">{item.Quantity * item.UnitPrice} Frw</td>
                    <td className="p-2 border text-center">
                    <button className="p-1 bg-red-400 text-white hover:bg-red-500 cursor-pointer rounded"
                    onClick={()=>{if(window.confirm(`ready to delete ${item.Date}`)) deleteOne(item._id)}}>delete</button>
                    </td>
                    <td className="p-2 border text-center">
                    <Link className="p-1 bg-green-500 text-white hover:bg-green-700 cursor-pointer rounded"
                    to={`/UpdateIn/${item._id}`}>update</Link>
                    </td>
                    </tr> 
                ))}
             </tbody>
           </table>
          </div>
          <span className="w-3/4">
          <Link to="/AddIn" className="font-medium text-blue-100 bg-blue-500 float-left p-2 rounded m-2">Add New</Link>
          <Link to="/" className="font-medium text-blue-100 bg-blue-500 float-right p-2 rounded m-2">Home</Link>
          </span>
        </div>
    )
}