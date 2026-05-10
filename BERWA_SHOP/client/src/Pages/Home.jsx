import React, { useEffect, useState } from "react";
import axios from 'axios';
import HomeVideo from '../Images/Video.mp4';
import { Link, useParams } from "react-router";

function Home(){
    const [users, setUsers]=useState([]);
    const {id} = useParams();
    useEffect(()=>{
        axios.get(`http://localhost:8080/api/getUserById/${id}`)
             .then((res)=>{
              setUsers(res.data);
             })
    },[id]);
    return(
        <div className="min-h-screen bg-gray-100 flex flex-col">

            <div className="flex-grow flex items-center justify-center relative">
                <video src={HomeVideo} alt="Home" className="w-full object-cover backdrop-blur-sm" autoPlay loop muted />
                

                <div className="absolute bottom-0 left-0 right-0 bg-gray-800 bg-opacity-2 text-white p-6">
               <marquee>
                <h1 className="text-2xl font-bold text-gray-100 py-4">
                Hello  Welcome To BERWA - SHOP INVENTORY...    
                    </h1>
                </marquee>            
                    <h2 className="text-2xl font-bold mb-2">Manage Your Inventory Efficiently</h2>
                    <p className="text-lg">Berwa Shop Inventory Management System provides an easy solution to track products, keepers, inventory in and out. Simplify your business operations and maintain accurate stock records with our comprehensive management tools.</p>
                </div>
            </div>
            

            <footer className="bg-blue-700 text-white py-8 px-6">
                <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

                    <div>
                        <h3 className="text-xl font-bold mb-3">About Berwa</h3>
                        <p>Your trusted inventory management partner for efficient business operations and accurate stock tracking.</p>
                    </div>
                    
                    <div>
                        <h3 className="text-xl font-bold mb-3">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link to="/" className="hover:text-blue-200 transition">Home</Link></li>
                            <li><Link to="/AddGetProduct" className="hover:text-blue-200 transition">Products</Link></li>
                            <li><Link to="/AddGetKeeper" className="hover:text-blue-200 transition">Keepers</Link></li>
                            <li><Link to="/FinalReport" className="hover:text-blue-200 transition">Reports</Link></li>
                        </ul>
                    </div>
                    
                    
                    <div>
                        <h3 className="text-xl font-bold mb-3">Contact Us</h3>
                        <p className="mb-2">Email: <a href="mailto:info@berwa.com" className="hover:text-blue-200 transition">info@berwashop.com</a></p>
                        <p>Phone: <span className="hover:text-blue-200 cursor-pointer">+250 (798) 637-726</span></p>
                    </div>
                </div>
                
                
                <div className="border-t border-blue-600 mt-8 pt-4 text-center">
                    <p className="text-sm">&copy; 2026 Berwa Shop. All rights reserved.</p>
                </div>
            </footer>
        </div>
    )
}
export default Home;
    
               
              
                