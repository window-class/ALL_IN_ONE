import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "./App";

function Homepage() {
    const { logoutUser, user } = useAuth();
    const navigate = useNavigate();
    const handleLogout = () => {
        logoutUser();
        navigate("/login"); 
      };
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return(
        <div className="min-h-screen bg-gray-300">
        <div>
            <header className="w-full p-2 bg-black/80 flex justify-between items-center sm:space-x-2 md:space-x-4 lg:space-x-8 xl:space-x-12 fixed top-0 left-0 z-50 shadow-lg backdrop-blur-50">
                <Link className="p-2 text-xl font-medium text-yellow-300 bg-black rounded-full">AcI</Link>
                
                {/* Desktop Navigation */}
                <div className="hidden md:flex space-x-4 lg:space-x-8 xl:space-x-12">
                    <Link to="/AddCandidate" className="p-2 text-lg font-bold text-white sm:text-md md:text-lg lg:text-xl xl:text-2xl hover:text-black/80 hover:bg-gray-50 hover:scale-102 rounded-md transition-all duration-500">candidates</Link>
                    <Link to="/AddGrade" className="p-2 text-lg font-bold text-white sm:text-md md:text-lg lg:text-xl xl:text-2xl hover:text-black/80 hover:bg-gray-50 hover:scale-102 rounded-md transition-all duration-500">grades</Link>
                    <Link to="/report" className="p-2 text-lg font-bold text-white sm:text-md md:text-lg lg:text-xl xl:text-2xl hover:text-black/80 hover:bg-gray-50 hover:scale-102 rounded-md transition-all duration-500">report</Link>
                    <button onClick={handleLogout} className="p-2 text-lg font-bold text-white sm:text-md md:text-lg lg:text-xl xl:text-2xl hover:text-black/80 hover:bg-gray-50 hover:scale-102 rounded-md transition-all duration-500">Logout</button>
                </div>
                
                {/* Hamburger Button for Mobile */}
                <button 
                    className="md:hidden p-2 text-white focus:outline-none"
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    <div className="w-6 h-6 flex flex-col justify-center items-center">
                        <span className={`block w-5 h-0.5 bg-white transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'}`}></span>
                        <span className={`block w-5 h-0.5 bg-white transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                        <span className={`block w-5 h-0.5 bg-white transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'}`}></span>
                    </div>
                </button>
            </header>
            
            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden fixed top-16 left-0 w-full bg-black/90 z-40 shadow-lg">
                    <div className="flex flex-col space-y-2 p-4">
                        <Link to="/AddCandidate" className="p-2 text-lg font-bold text-white hover:text-black/80 hover:bg-gray-50 rounded-md transition-all duration-500" onClick={toggleMenu}>candidates</Link>
                        <Link to="/AddGrade" className="p-2 text-lg font-bold text-white hover:text-black/80 hover:bg-gray-50 rounded-md transition-all duration-500" onClick={toggleMenu}>grades</Link>
                        <Link to="/report" className="p-2 text-lg font-bold text-white hover:text-black/80 hover:bg-gray-50 rounded-md transition-all duration-500" onClick={toggleMenu}>report</Link>
                        <button onClick={handleLogout} className="p-2 text-lg font-bold text-white hover:text-black/80 hover:bg-gray-50 rounded-md transition-all duration-500">
                            Logout
                        </button>
                    </div>
                </div>
            )}
        </div>
        <div className="w-full h-full flex flex-col justify-center items-center bg-gray-500 bg-full bg-cover p-14 pt-20 md:pt-24">
        <div title="Hello panel" className="w-full md:w-3/4 bg-gray-900 mt-2 rounded-lg p-4 md:p-8 hover:shadow-blue-900 hover:shadow-md hover:scale-102 transition-all duration-500">
         <h1 className="text-lg md:text-xl font-bold text-white text-center">Ms/Mrs  {user?.username || 'User'}, Welcome To Rwanda Driving Licence Portal</h1>
         <small className="font-thin flex text-gray-300 text-sm md:text-base">Only place you'll manage and track all information about both candidates with their grades[marks]</small>
        </div>
        <div title="Provision of services" className="w-full md:w-3/4 bg-gray-900 mt-2 rounded-lg p-4 md:p-8 hover:shadow-blue-900 hover:shadow-md hover:scale-102 transition-all duration-500">
          <h1 className="text-lg md:text-xl text-gray-100 font-bold p-2 underline">Services You'll be able to complete:..</h1>
          <p className="font-medium text-gray-50 text-sm md:text-base">✔️ Manage Candidate(every candidate registered).</p>
          <p className="font-medium text-gray-50 text-sm md:text-base">✔️ Manage and track grades.</p>
          <p className="font-medium text-gray-50 text-sm md:text-base">✔️ Develop a decision for passed or failed.</p>
          <p className="font-medium text-gray-50 text-sm md:text-base">✔️ Actions like: add, view, delete, and modify.</p>
          <p className="font-medium text-gray-50 text-sm md:text-base">✔️ Automated report generation.</p>
          <p className="font-medium text-gray-50 text-sm md:text-base">✔️ Cancel or accept request of any candidate.</p>  
        </div>
        <div title="emoji images for more desc..." className="w-full md:w-3/4 bg-gray-900 mt-2 rounded-lg p-4 md:p-8 hover:shadow-blue-900 hover:shadow-md hover:scale-102 transition-all duration-500">
        <h1 className="text-lg md:text-xl text-gray-300 text-center font-medium">Emojis explainations (for those who aren't able to read).</h1>
        <h1 className="text-base md:text-lg text-gray-400 font-medium">Bike [bicycle]:..</h1>
        <p className="text-xl md:text-2xl">🚴🚴‍♀️🚲🚳🚵‍♂️</p>
        <h1 className="text-base md:text-lg text-gray-400 font-medium">Motor cycles [Motors]:..</h1>
        <p className="text-xl md:text-2xl">🏍️🛵🏎️🦼</p>
        <h1 className="text-base md:text-lg text-gray-400 font-medium">Vehicles [Cars]:..</h1>
        <p className="text-xl md:text-2xl">🚕🚗🚘🚙🚚🚛🚜</p>                
        </div>
        </div>
        <footer className="w-full bg-black/90 bottom-0 left-0 fixed z-50">
        <div className="w-full grid grid-cols-1 md:grid-cols-2">
         <div className="w-full p-2 text-gray-200">
            <h1 className="font-bold text-white underline text-sm md:text-base">Quick links</h1>
            <p className="text-sm md:text-base"><Link className="p-2 hover:underline" to="/GetCandidate">View candidates</Link>
            <Link className="p-2 hover:underline" to="/GetGrade">View grades</Link>
            <Link className="p-2 hover:underline" to="/report">report</Link></p>
         </div>
         <div className="w-full p-2 text-gray-200">
          <h1 className="font-bold text-white underline text-sm md:text-base">Contact and help</h1>
          <p className="hover:underline text-sm md:text-base"><a href="#">+250 788 761 401</a></p>
         </div>
        </div>
        </footer> 
        </div>
    )
}

export default Homepage;