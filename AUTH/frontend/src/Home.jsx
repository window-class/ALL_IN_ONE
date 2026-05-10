import React from "react";
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from "./App";

function Home(){
    const { logoutUser, user } = useAuth();
    const navigate = useNavigate();
    const handleLogout = () => {
        logoutUser();
        navigate("/login"); 
      };

    return(
        <div className="min-h-screen flex flex-col bg-blue-300 bg-cover bg-center">
            <header className="sticky p-2 w-full bg-blue-500 text-white font-bold text-2xl fixed top-0 left-0 z-50 shadow-lg flex justify-between items-center">
                <Link to="/" title="Home" className="text-xl text-yellow-300 border-2 border-pink-400 bg-blue-50 p-4 rounded-full">🏧</Link>
                <Link  className="text-white font-bold text-xl hover:bg-blue-300 hover:text-black/50 p-2 transition-all duration-500 rounded">First</Link>
                <Link  className="text-white font-bold text-xl hover:bg-blue-300 hover:text-black/50 p-2 transition-all duration-500 rounded">Second</Link>
                <Link  className="text-white font-bold text-xl hover:bg-blue-300 hover:text-black/50 p-2 transition-all duration-500 rounded">Third</Link>
                <Link className="text-white font-bold text-xl hover:bg-blue-300 hover:text-black/50 p-2 transition-all duration-500 rounded">Fourth</Link>
                <button onClick={handleLogout} className="text-white bg-green-500 font-bold text-xl hover:bg-red-500 hover:text-gray-50 cursor-pointer p-2 transition-all duration-500 rounded">Logout</button>
            </header>
            <div className="w-full h-full p-2 gap-2 grid grid-cols-2">
            <div className="w-full relative h-100 flex justify-center items-center overflow-hidden hover:scale-102 transition duration-500 rounded-lg shadow-lg">
                Some data or information    
            <div className="relative z-10 flex items-center justify-center w-full h-full bg-black/60">
            <h1 className="text-white text-3xl text-center font-extrabold">
            WelCome message for User <br/>
            <small className="text-sm">Some description, eg: Hello {user.username}, Welcome to our app</small>   
            </h1>
            </div>
            </div>
            <div className="w-full h-100 gap-2 grid grid-cols-2 rounded-lg shadow-lg">
               <div className="w-full h-full rounded-md shadow-lg hover:scale-102 transition duration-500">
               <Link className="text-4xl bg-black/60 text-gray-100 w-full h-full flex justify-center items-center font-bold">Go to some link</Link>
                </div>
               <div className="w-full h-full gap-2 p-2 grid grid-rows-2">
                <div className="h-full w-full flex justify-center items-center rounded-md shadow-lg hover:scale-102 transition duration-500">
                <Link className="text-4xl text-white bg-black/70 p-2 rounded font-semibold">Other link</Link>
                </div>
                <div className="h-full w-full flex justify-center items-center rounded-md shadow-lg hover:scale-102 transition duration-500">
                <Link className="text-4xl text-white bg-black/70 p-2 rounded font-semibold">get some data</Link>
                </div>
                </div>
            </div>
            </div>
           <footer className="sticky p-2 w-full bg-gray-800 fixed bottom-0 left-0 z-50 shadow-lg flex justify-between items-center">
            <div className="w-full grid grid-cols-3 gap-2">
            <div className="p-2 w-full rounded">
            <h1 className="text-xl font-extrabold text-white">Some data points</h1>
            <p className="text-md text-gray-200 font-semibold">✔️ points 1</p>
            <p className="text-md text-gray-200 font-semibold">✔️ points 2</p>
            <p className="text-md text-gray-200 font-semibold">✔️ points 3</p>
            <p className="text-md text-gray-200 font-semibold">✔️ points 4</p>
            </div>
            <div className="p-2 w-full rounded">
            <h1 className="text-xl text-white font-extrabold">Some Lonks...</h1>
            <p className="text-md text-gray-200 font-semibold hover:underline"><Link >go to 1</Link></p>
            <p className="text-md text-gray-200 font-semibold hover:underline"><Link >go to 2</Link></p>
            <p className="text-md text-gray-200 font-semibold hover:underline"><Link >go to 3</Link></p>
            </div>
            <div className="p-2 w-full rounded">
            <h1 className="text-xl text-white font-extrabold">Contacts info...</h1>
            <p className="text-white hover:underline"><a href="">IG</a></p>
            <p className="text-white hover:underline"><a href="">WhApp</a></p>
            <p className="text-white hover:underline"><a href="">X......</a></p>
            <p className="text-white hover:underline"><a href="">Tg</a></p>
            </div>
            <p className="w-full text-white text-center">&copy; Copyright year...</p>
            </div>
           </footer>
        </div>
    )
}

export default Home;