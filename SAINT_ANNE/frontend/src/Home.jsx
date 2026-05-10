import React from "react";
import {Link, useNavigate} from 'react-router'
import { useAuth } from "./App";
export function Home(){
    const { logoutUser, user } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logoutUser();
        navigate('/login');
    };

    return(
        <div className="min-h-screen bg-gray-200 flex flex-col">
            <header className="w-full h-auto p-2 bg-black/80 z-50 text-white space-x-4 flex justify-between fixed">
                <Link to="/user" className="text-xl font-extrabold bg-blue-500 p-2 rounded-full border-1 border-blue-700" title="User info...">SA</Link>
                <Link to="/AddPro" className="font-medium text-lg mt-2">products</Link>
                <Link to="/AddIn" className="font-medium text-lg mt-2">stock-in</Link>
                <Link to="/AddOut" className="font-medium text-lg mt-2">stock-out</Link>
                <Link to="/report" className="font-medium text-lg mt-2">report</Link>
                <Link to="/" className="font-medium text-lg mt-2" onClick={handleLogout}>
                    logout
                </Link>
            </header>
            <div className="w-full flex justify-center mt-16">
             <div className="w-full bg-gray-300 shadow-lg p-4 rounded-lg text-center">
             <h1 className="font-medium md:font-bold lg:font-extrabold">Hello <strong className="text-blue-500 text-xl underline"><i>{user?.username || 'User'}</i></strong> Welcome To Ecole Primaire Sainte Anne I.M.S</h1>
             <small>Your ultimate information management system</small>
             </div>
            </div>
            <div className="w-full gap-2 grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 rounded-lg shadow-lg p-2 mt-2">
              <div className="w-full flex flex-col justify-center items-center p-4 md:p-6 lg:p-12 xl:p-16 bg-blue-500 rounded">
               <Link to="/GetPro"><h1 className="text-2xl text-center">🏬</h1>
                <p className="text-xl text-center text-white font-medium font-serif md:font-bold lg:font-extrabold">Products and shop management</p>
                </Link>
             </div>
             <div className="w-full flex flex-col justify-center items-center p-4 md:p-6 lg:p-12 xl:p-16 bg-blue-500 rounded">
               <Link to="/GetIn"><h1 className="text-2xl text-center">🪨🏪🚏</h1>
                <p className="text-xl text-center text-white font-medium font-serif md:font-bold lg:font-extrabold">Import / Stock-In management</p>
                </Link>
             </div>
             <div className="w-full flex flex-col justify-center items-center p-4 md:p-6 lg:p-12 xl:p-16 bg-blue-500 rounded">
               <Link to="/GetOut"><h1 className="text-2xl text-center">🚆↗️↘️</h1>
                <p className="text-xl text-center text-white font-medium font-serif md:font-bold lg:font-extrabold">Out / exports management</p>
                </Link>
             </div>
             <div className="w-full flex flex-col justify-center items-center p-4 md:p-6 lg:p-12 xl:p-16 bg-blue-500 rounded">
               <Link to="/report"><h1 className="text-2xl text-center">🖨️🖨️</h1>
                <p className="text-xl text-center text-white font-medium font-serif md:font-bold lg:font-extrabold">Printable report</p>
                </Link>
             </div>
             <div className="w-full flex flex-col justify-center items-center p-4 md:p-6 lg:p-12 xl:p-16 bg-blue-500 rounded" title="nothing on this link">
               <Link><h1 className="text-2xl text-center">👥👥👥</h1>
                <p className="text-xl text-center text-white font-medium font-serif md:font-bold lg:font-extrabold">Partners</p>
                </Link>
             </div>
             <div className="w-full flex flex-col justify-center items-center p-4 md:p-6 lg:p-12 xl:p-16 bg-blue-500 rounded" title="nothing on this link">
               <Link><h1 className="text-2xl text-center">🏣🏤💻</h1>
                <p className="text-xl text-center text-white font-medium font-serif md:font-bold lg:font-extrabold">Office tools management management</p>
                </Link>
             </div>
            </div>
        <footer className="w-full bg-slate-800 p-4">
        <div className="w-full grid grid-cols-2 gap-2">
         <div className="w-full p-4 shadow-green-800 shadow-lg rounded-lg">
        <h1 className="font-medium text-blue-100">Quick links</h1>
        <p className="font-medium font-serif text-blue-400 hover:underline"><Link to="/GetPro">products list</Link></p>
        <p className="font-medium font-serif text-green-400 hover:underline"><Link to="/GetIn">imports</Link></p>
        <p className="font-medium font-serif text-orange-400 hover:underline"><Link to="/GetOut">exports</Link></p>
        <p className="font-medium font-serif text-slate-400 hover:underline"><Link to="/report">report</Link></p>
        </div>
         <div className="w-full p-4 shadow-blue-800 shadow-lg rounded-lg">
         <h1 className="font-medium text-blue-100">Fast help and contact</h1>
         <p><strong className="text-blue-200">Instagram: </strong><em className="text-blue-400 hover:underline cursor-pointer">Saint_anne250</em></p>
         <p><strong className="text-blue-200">Facebook:&nbsp; </strong><em className="text-blue-400 hover:underline cursor-pointer">Saint-Anne</em></p>
         <p><strong className="text-blue-200">X-Twitter: &nbsp;&nbsp;</strong><em className="text-blue-400 hover:underline cursor-pointer">Saint anne</em></p>
         <p><strong className="text-blue-200">Threads: &nbsp;&nbsp;&nbsp;&nbsp;</strong><em className="text-blue-400 hover:underline cursor-pointer">anne250</em></p>
         </div>         
        </div>
        </footer>    
        </div>
    )
}