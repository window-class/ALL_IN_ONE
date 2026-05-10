import React, { useState, useEffect } from "react";
import axios from 'axios'
import { useNavigate, Link, useParams } from "react-router";

export function UpdateIn(){
    const [msg, setMsg]=useState('');
    const [msgType, setMsgType]=useState('');
    const navigate=useNavigate();
    const {id} = useParams();
const [formData, setFormData]=useState({
    ProductId:'',
    Date:'',
    Quantity:'',
    UnitPrice:''
});
const {ProductId, Date, Quantity, UnitPrice}=formData;
const inputHandler = async (e) => {
    const {name, value}=e.target;
    setFormData({...formData, [name]: value});
    console.log(name, value);
}
const [data, setData]=useState([]);
useEffect(()=>{
    axios.get("http://localhost:8895/api/getPro", data)
    .then((res)=>{
        setData(res.data);
    })
    .catch((error)=>{
        console.log("Failed to fetch data", error);
    })
},[]);

useEffect(()=>{
    axios.get(`http://localhost:8895/api/getInById/${id}`)
    .then((res)=>{
        setFormData(res.data);
    })
    .catch((error)=>{
        console.log("Failed to fetch data", error);
    })
},[id]);

const submitForm = async (e) => {
    e.preventDefault();
    try {
    const res = await axios.put(`http://localhost:8895/api/updateIn/${id}`, formData);
    console.log("product updated in imports:", res);
    setFormData({ProductId:'', Date:'', Quantity:'', UnitPrice:''});
    setMsg("product updated in imports, directing...");
    setMsgType("well");
    setTimeout(()=>{navigate('/GetIn')}, 2000);
    } catch (error) {
        console.log("Failed to update product in imports:", error);
        setMsg(`something went wrong while updating product in imports list: ${error}`);
        setMsgType("not");
        setTimeout(()=>{window.location.reload()}, 3000);
    }
}
    return(
        <div className="min-h-screen flex flex-col justify-center items-center bg-gray-400">
         <div className="max-w-lg md:w-xl lg:w-2xl bg-gray-200 p-4 shadow-lg rounded-lg">
          <h1 className="text-2xl font-medium font-serif">Update Import Product</h1>
          <form onSubmit={submitForm}>
           {msg &&(<div className={`w-full rounded ${msgType=='well'?'p-2 bg-green-200 border-1 border-green-500 text-green-400':'p-2 bg-red-200 border-1 border-red-500 text-red-400'}`}>
            {msg}
            </div>)} 
           <div>
            <label className="font-medium mb-2 block">Product Id</label>
            <select name="ProductId" onChange={inputHandler} required
             value={ProductId} autoComplete="off"
            className="w-full p-2 outline-1 outline-green-500 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded">
            <option value="">select 1 id</option>
            {data.map((item, idx)=>(
            <option key={item._id} value={item._id}>{idx +1}. {item.ProductId}</option>    
            ))}
            </select>    
           </div>
           <div>
           <label className="font-medium mb-2 block">Date</label>
           <input type="date" name="Date" onChange={inputHandler} required
            value={Date} autoComplete="off"
           className="w-full p-2 outline-1 outline-green-500 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"/>
          </div> 
           <div>
           <label className="font-medium mb-2 block">Quantity</label>
           <input type="number" name="Quantity" onChange={inputHandler} required
            value={Quantity} autoComplete="off" placeholder="enter quantity..."
           className="w-full p-2 outline-1 outline-green-500 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"/>
          </div>  
           <div>
           <label className="font-medium mb-2 block">Unit price</label>
           <input type="number" name="UnitPrice" onChange={inputHandler} required
            value={UnitPrice} autoComplete="off" placeholder="Enter product price..."
           className="w-full p-2 outline-1 outline-green-500 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"/>
          </div>                    
          <button className="p-2 w-full bg-blue-500 text-white mt-2 font-medium rounded">Update Imports</button>
          <Link to="/GetIn" className="text-blue-500 text-lg mt-2 block text-center hover:underline">View imports</Link>
          </form>
         </div>
        </div>
    )
}