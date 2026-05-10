import React from "react";
import {  Link, useNavigate } from 'react-router-dom';
import { useAuth } from "../App";
import Logo from '../Images/Logo.png';

function Nav(){
    const {isAuthenticated, logoutUser} = useAuth();
    const navigate = useNavigate();
    const handleLogout=()=>{
        logoutUser();
        navigate("/login"); 
    };
    return(
    <div className="w-full text-lg p-4 font-arial font-bold bg-slate-800 border-b border-slate-100 shadow-lg flex items-center fixed top-0 z-50">
    <Link to='/'>
        <img src={Logo} alt="Logo" className="w-10 h-10 inline-block mr-2" /> 
    </Link>
      {isAuthenticated ? (
        <>         {/*<Link to='/' className="text-blue-500 p-2 justify-between">Home</Link>*/}
         <Link to='/AddGetKeeper' className="text-gray-50 text-medium p-2 ml-6">Shop - Keepers</Link>
         <Link to='/AddGetProduct' className="text-gray-50 text-medium p-2 ml-6">Products</Link>
         <Link to='/AddGetProductIn' className="text-gray-50 text-medium p-2 ml-6">Product - In</Link>
         <Link to='/AddGetProductOut' className="text-gray-50 text-medium p-2 ml-6">Product - Out</Link>
         <Link to='/FinalReport' className="text-gray-50 text-medium p-2 ml-6">Final - Report</Link>
         <button onClick={handleLogout} className="text-white float-right p-2 text-2xl ml-6 bg-red-500 rounded cursor-pointer">logout</button>
        </> 
     ):(
        <>
         <Link to="/login" className="text-gray-50 text-medium p-2 ml-6">login</Link>
         <Link to="/register" className="text-gray-50 text-medium p-2 ml-6">register</Link> 
       </>  
      )}
        </div>
    )
}
export default Nav;