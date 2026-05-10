import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router";

function AltKeeper(){

  const Keepers={
    UserName:'',
    Password:'',
  };
const [Keeper, setKeeper]=useState(Keepers);
const {id} = useParams();
const navigate = useNavigate();

const inputHandler =(e)=>{
    const {name, value} = e.target;
    console.log(name, value);
    setKeeper({...Keeper, [name]: value});
  }
  
useEffect(()=>{
    axios.get(`http://localhost:8080/api/getKeeperById/${id}`)
         .then((response)=>{
            setKeeper(response.data);
         })
         .catch((error)=>{
            console.log("Error retrieving keeper by Id", error);
         })
}, [id]);  
const submitForm =async(e)=>{
    e.preventDefault();
    try {
     const res=await axios.put(`http://localhost:8080/api/updateKeeper/${id}`, Keeper);
     console.log("ShopKeeper updated successfully", res);
     navigate("/AddGetKeeper");
    } catch (error) {
        console.log("Error updating keeper", error);
    }
}

    return(
        <div className="flex gap-2 min-h-screen bg-gray-50 items-center justify-center">
             <div className="w-1/2 ml-2 bg-gray-50 p-4 shadow-lg rounded-lg">
             <form onSubmit={submitForm} className="p-4 w-full border-1 border-blue-200 rounded-lg">
              <h1 className="text-2xl font-bold">Edit ShopKeeper</h1>
              <div>
                <label className="block text-gray-700 font-medium mt-2">UserName</label>
                <input type="text"
                       name="UserName"
                       id="UserName"
                       value={Keeper.UserName}
                       onChange={inputHandler}
                       placeholder="Enter username"
                       autoComplete="off"
                       required
                       className="w-full mt-2 p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded"
                       />
              </div>
              <div>
                <label>Password</label>
                <input type="password"
                       name="Password"
                       id="Password"
                       value={Keeper.Password}
                       onChange={inputHandler}
                       placeholder="Write pswd..."
                       autoComplete="off"
                       required 
                       className="w-full mt-2 p-2 outline-1 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded"
                       />                
              </div>
              <button type="submit" className="mt-2 p-2 text-center w-full text-white font-bold cursor-pointer bg-blue-500 hover:bg-blue-700 rounded">
                Change
                </button>
             </form>
             </div>
             </div>
    )
}
export default AltKeeper;     