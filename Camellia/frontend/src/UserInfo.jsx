import React from "react";
import { useAuth } from "./App";
import { Link } from "react-router";

function UserInfo(){
    const {user} = useAuth();
    return(
      <div className="min-h-screen bg-gray-800 flex justify-center items-center">
          <div className="container w-sm p-12 bg-gray-50 rounded-xl shadow-lg">
            <h1 className="text-xl lg:text-2xl font-bold">Short Info:</h1>
            <p className="font-medium">UserName: {user.username}</p>
            <p className="font-medium">Email: {user.email}</p>
            <p className="font-medium">Password: ***********</p>
            <Link to="/" className="bg-green-500 text-lg font-medium text-white p-2 mt-2 rounded cursor-pointer">Dashboard</Link>
          </div>
      </div>
    )
}

export default UserInfo;