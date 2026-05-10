import React, { useState } from "react";
import axios from 'axios'
import { Link, useNavigate } from "react-router";

export function AddPro(){
    const [msg, setMsg]=useState('');
    const [msgType, setMsgType]=useState('');
    const navigate=useNavigate();
const [formData, setFormData]=useState({
    ProductId:'',
    ProductName:''
});
const {ProductId, ProductName}=formData;
const inputHandler = async (e) => {
    const {name, value}=e.target;
    setFormData({...formData, [name]: value});
    console.log(name, value);
}

const submitForm = async (e) => {
    e.preventDefault();
    try {
    const res = await axios.post("http://localhost:8895/api/addPro", formData);
    console.log("product added well:", res);
    setFormData({ProductId:'', ProductName:''});
    setMsg("Product successfully added,directing...");
    setMsgType("well");
    setTimeout(()=>{navigate('/GetPro')}, 2000);
    } catch (error) {
        console.log("Failed to add product:", error);
        setMsg(`something went wrong while adding product: ${error}`);
        setMsgType("not");
        setTimeout(()=>{window.location.reload()}, 3000);
    }
}
    return(
        <div className="min-h-screen flex flex-col justify-center items-center bg-gray-400">
         <div className="max-w-lg md:w-xl lg:w-2xl bg-gray-200 p-4 shadow-lg rounded-lg">
          <h1 className="text-2xl font-medium font-serif">Register Product</h1>
          <form onSubmit={submitForm}>
           {msg &&(<div className={`w-full rounded ${msgType=='well'?'p-2 bg-green-200 border-1 border-green-500 text-green-400':'p-2 bg-red-200 border-1 border-red-500 text-red-400'}`}>
            {msg}
            </div>)} 
           <div>
            <label className="font-medium mb-2 block">Product Id</label>
            <input type="text" name="ProductId" onChange={inputHandler} required
            placeholder="Enter product id..." value={ProductId} autoComplete="off"
            className="w-full p-2 outline-1 outline-green-500 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"/>
           </div>
           <div>
           <label className="font-medium mb-2 block">Product Name</label>
           <input type="text" name="ProductName" onChange={inputHandler} required
           placeholder="Enter product id..." value={ProductName} autoComplete="off"
           className="w-full p-2 outline-1 outline-green-500 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded"/>
          </div> 
          <button className="p-2 w-full bg-blue-500 text-white mt-2 font-medium rounded">register {formData.ProductName}</button>
          <Link to="/GetPro" className="text-blue-500 text-lg mt-2 block text-center hover:underline">View All Products</Link>          
          </form>
         </div>
        </div>
    )
}