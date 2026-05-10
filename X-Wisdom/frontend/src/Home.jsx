import React from "react";
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from "./App";

import homeImage from './assets/homeImage.png';

import large from '../public/media/large.mp4'
import first from '../public/media/first.jpg'
import sec_1 from '../public/media/sec_1.jpg'
import sec_2 from '../public/media/sec_2.jpg'

function Home(){
    const { logoutUser } = useAuth();
    const navigate = useNavigate();
    const handleLogout = () => {
        logoutUser();
        navigate("/login"); 
      };

    return(
        <div className="min-h-screen flex flex-col bg-blue-300 bg-cover bg-center" style={{backgroundImage:`url(${homeImage})`, backgroundSize: '100%'}}>
            <header className="sticky p-2 w-full bg-blue-500 text-white font-bold text-2xl fixed top-0 left-0 z-50 shadow-lg flex justify-between items-center">
                <Link to="/" title="Home" className="text-xl text-yellow-300 border-2 border-pink-400 bg-blue-800 p-4 rounded-full">Xw</Link>
                <Link to="/AddTrade" className="text-white font-bold text-xl hover:bg-blue-300 hover:text-black/50 p-2 transition-all duration-500 rounded">trades</Link>
                <Link to="/AddTrainee" className="text-white font-bold text-xl hover:bg-blue-300 hover:text-black/50 p-2 transition-all duration-500 rounded">trainees</Link>
                <Link to="/AddMark" className="text-white font-bold text-xl hover:bg-blue-300 hover:text-black/50 p-2 transition-all duration-500 rounded">marks</Link>
                <Link to="/report" className="text-white font-bold text-xl hover:bg-blue-300 hover:text-black/50 p-2 transition-all duration-500 rounded">report</Link>
                <button onClick={handleLogout} className="text-white bg-green-500 font-bold text-xl hover:bg-red-500 hover:text-gray-50 cursor-pointer p-2 transition-all duration-500 rounded">Logout</button>
            </header>
            <div className="w-full h-full p-2 gap-2 grid grid-cols-2">
            <div className="w-full relative h-100 flex justify-center items-center overflow-hidden hover:scale-102 transition duration-500 rounded-lg shadow-lg">
              <video autoPlay loop muted playsInline
              className="absolute inset-0 w-full h-full object-cover"
              >
              <source src={large} type="video/mp4"/>
              </video>    
            <div className="relative z-10 flex items-center justify-center w-full h-full bg-black/60">
            <h1 className="text-white text-3xl text-center font-extrabold">
            WelCome To X-Wisdom_TSS School Portal <br/>
            <small className="text-sm">Online free trades, trainees, and marks for TSS schools</small>   
            </h1>
            </div>
            </div>
            <div className="w-full h-100 gap-2 grid grid-cols-2 rounded-lg shadow-lg">
               <div className="w-full h-full rounded-md shadow-lg hover:scale-102 transition duration-500"
               style={{backgroundImage: `url(${first})`, backgroundSize: '100%', backgroundPosition:'top'}}
               >
               <Link to="/GetTrade" className="text-4xl bg-black/60 text-gray-100 w-full h-full flex justify-center items-center font-bold">Trades</Link>
                </div>
               <div className="w-full h-full gap-2 p-2 grid grid-rows-2">
                <div className="h-full w-full flex justify-center items-center rounded-md shadow-lg hover:scale-102 transition duration-500"
                style={{backgroundImage: `url(${sec_1})`, backgroundSize:'100%'}}
                >
                <Link to="/GetTrainee" className="text-4xl text-white bg-black/70 p-2 rounded font-semibold">Trainees</Link>
                </div>
                <div className="h-full w-full flex justify-center items-center rounded-md shadow-lg hover:scale-102 transition duration-500"
                style={{backgroundImage: `url(${sec_2}`, backgroundSize:'100%'}}
                >
                <Link to="/report" className="text-4xl text-white bg-black/70 p-2 rounded font-semibold">Report</Link>
                </div>
                </div>
            </div>
            </div>
           <footer className="sticky p-2 w-full bg-gray-800 fixed bottom-0 left-0 z-50 shadow-lg flex justify-between items-center">
            <div className="w-full grid grid-cols-3 gap-2">
            <div className="p-2 w-full rounded">
            <h1 className="text-xl font-extrabold text-white">What you'll do here:</h1>
            <p className="text-md text-gray-200 font-semibold">✔️ Manage trade very easily</p>
            <p className="text-md text-gray-200 font-semibold">✔️ Trainees management digitally</p>
            <p className="text-md text-gray-200 font-semibold">✔️ Marks collection</p>
            <p className="text-md text-gray-200 font-semibold">✔️ generated printable final report</p>
            </div>
            <div className="p-2 w-full rounded">
            <h1 className="text-xl text-white font-extrabold">Quick Links...</h1>
            <p className="text-md text-gray-200 font-semibold hover:underline"><Link to="/GetTrade">view trades</Link></p>
            <p className="text-md text-gray-200 font-semibold hover:underline"><Link to="/GetTrainee">view trainees</Link></p>
            <p className="text-md text-gray-200 font-semibold hover:underline"><Link to="/GetMark">view marks</Link></p>
            </div>
            <div className="p-2 w-full rounded">
            <h1 className="text-xl text-white font-extrabold">Contact for help</h1>
            <p className="text-white hover:underline"><a href="">Instagram</a></p>
            <p className="text-white hover:underline"><a href="">WhatsApp</a></p>
            <p className="text-white hover:underline"><a href="">X - Twitter</a></p>
            <p className="text-white hover:underline"><a href="">Telegram</a></p>
            </div>
            <p className="w-full text-white text-center">&copy; 2026 by Jonathan_IT Alright reserved</p>
            </div>
           </footer>
        </div>
    )
}

export default Home;