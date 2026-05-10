import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";


function AddGetKeeper(){
 
  const Keepers={
    UserName:'',
    Password:'',
  };
const [Keeper, setKeeper]=useState(Keepers);
const inputHandler =(e)=>{
    const {name, value} = e.target;
    console.log(name, value);
    setKeeper({...Keeper, [name]: value});
}    
const submitForm =async(e)=>{
    e.preventDefault();
    try {
     const res=await axios.post("http://localhost:8080/api/createKeeper", Keeper);
     console.log("ShopKeeper added to List", res);
     setKeeper({UserName: '', Password: ''});
     window.location.reload();
    } catch (error) {
        console.log("Error adding ShopKeeper", error);
    }
}

const [keepers, setKeepers]=useState([]);    
useEffect(()=>{
    const fetchData=async()=>{
          try{
           const res=await axios.get("http://localhost:8080/api/getAllKeepers", keepers);
           setKeepers(res.data);
          }
          catch(error){
            console.log("Error fetching keepers data", error);
          }
          } 
        fetchData();  
},[]); 

const deleteKeeper=async(id)=>{
    try {
        await axios.delete(`http://localhost:8080/api/deleteKeeper/${id}`)
             .then((res)=>{
                setKeepers((prevKeeper)=>prevKeeper.filter((keeper)=>keeper._id !==id))
                console.log("ShopKeeper deleted", res);
             })
    } catch (error) {
        console.log("Failed to delete ShopKeeper", error);
    }
}
    return(
        <div className="flex items-center gap-2 justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 min-h-screen">
             <div className="w-1/2 ml-2 p-4 bg-slate-300 backdrop-blur border border-slate-100 rounded-2xl">
             <form onSubmit={submitForm} className="p-4 w-full border-1 border-yellow-200 rounded-lg">
              <h1 className="ml-4 text-2xl font-bold text-slate-900">Register ShopKeeper</h1>
              <div>
                <label className="block text-slate-800 font-medium mt-2">UserName</label>
                <input type="text"
                       name="UserName"
                       id="UserName"
                       onChange={inputHandler}
                       placeholder="Enter username"
                       autoComplete="off"
                       required
                       className="w-full font-arial font-bold mt-2 p-2 outline-1 outline-slate-500 text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded"
                       />
              </div>
              <div>
                <label className="block text-slate-800 font-medium mt-2">Password</label>
                <input type="password"
                       name="Password"
                       id="Password"
                       onChange={inputHandler}
                       placeholder="Write pswd..."
                       autoComplete="off"
                       required 
                       className="w-full font-arial font-bold mt-2 p-2 outline-1 outline-slate-500 text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded"
                       />                
              </div>
              <button type="submit" className="mt-2 p-2 text-center w-full text-slate-300 font-medium cursor-pointer bg-blue-600 hover:bg-blue-700 hover:rounded-lg hover:shadow-green-300 hover:shadow-sm transition-all duration-300 rounded">
                Register
                </button>
             </form>
             </div>

             <div className="p-4 w-1/2 mr-2 bg-slate-200 backdrop-blur border border-slate-400 rounded-2xl">
             <h1 className="text-2xl font-bold text-slate-900 text-center">ShopKeeper's List</h1>
              <table className="w-full p-4">
                <thead>
                    <tr>
                        <th className="p-2 text-center text-slate-900">SK.No</th>
                        <th className="p-2 text-slate-900">UserNames</th>
                        <th className="p-2 text-slate-900">Passwords</th>
                        <th colSpan={2} className="p-2 text-slate-900">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {keepers.map((keeper, index)=>(
                        <tr key={keeper._id} className="border-b border-gray-500 hover:border-blue-400 hover:bg-slate-100">
                            <td className="p-2 text-center text-slate-800 space-x-2">{index +1}</td>
                            <td className="p-2 text-slate-800 space-x-2">{keeper.UserName}</td>
                            <td className="p-2 text-slate-800 space-x-2">{'℗'.repeat(keeper.Password.length)}</td>
                            <td className="p-2 text-center space-x-2 font-mono text-red-500 hover:text-red-700 cursor-pointer">
                                <button onClick={()=>{if(window.confirm(`Are you sure you need to delete ${keeper.UserName} ?`)) deleteKeeper(keeper._id)}}>delete</button>
                            </td>
                            <td className="p-2 text-center space-x-2 font-mono text-blue-500 hover:text-blue-700 cursor-pointer">
                                <Link to={`/AltKeeper/`+keeper._id}>
                                Edit
                                </Link>
                                </td>
                        </tr>
                    ))}
                </tbody>
              </table>
             </div>
           </div>
    )
}
export default AddGetKeeper;