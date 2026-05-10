import React, { createContext, useContext, useState, useEffect } from "react"; 
import axios from "axios"; 
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom"; 

import Register from './components/Register'; 
import Login from './components/Login';

import { Home } from "./Home";
import { AddPro } from "./Add/AddPro";
import { UpdatePro } from "./Update/UpdatePro";
import { AddIn } from "./Add/AddIn";
import { AddOut } from "./Add/AddOut";
import { UpdateOut } from "./Update/UpdateOut";
import { GetPro } from "./Get/GetPro";
import { GetIn } from "./Get/GetIn";
import { UpdateIn } from "./Update/UpdateIn";
import { GetOut } from "./Get/GetOut";
import { Report } from './Report'
import User from "./User";

const AuthContext = createContext({}); 
export const useAuth = () => useContext(AuthContext); 
//  Protect with Outlet for hihg scalable pages... 
const Protected = () => { 
  const { isAuthenticated, loading } = useAuth(); 
  if (loading) return <div>Loading...</div>; 
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />; 
};

function App(){

  const [isAuthenticated, setIsAuthenticated] = useState(false); 
  const [user, setUser] = useState(null); 
  const [loading, setLoading] = useState(true); 
 
  const setAuthToken = (token) => { 
    if (token) { 
      axios.defaults.headers.common["x-auth-token"] = token; 
      localStorage.setItem("token", token); 
    } else { 
      delete axios.defaults.headers.common["x-auth-token"]; 
      localStorage.removeItem("token"); 
    } 
  }; 
 
  useEffect(() => { 
    const checkAuth = async () => { 
      const token = localStorage.getItem("token"); 
      if (token) { 
        setAuthToken(token); 
        try { 
          const res = await axios.get("http://localhost:8895/api/auth/user"); 
          setUser(res.data); 
          setIsAuthenticated(true); 
        } catch { 
          setAuthToken(null); 
        } 
      } 
setLoading(false); 
}; 
checkAuth(); 
}, []); 
// use loginUser function 
const loginUser = async (token) => { 
setAuthToken(token); 
try { 
const res = await axios.get("http://localhost:8895/api/auth/user"); 
setUser(res.data); 
setIsAuthenticated(true); 
return true; 
} catch { 
setAuthToken(null); 
return false; 
} 
}; 
const logoutUser = () => { 
setAuthToken(null); 
setIsAuthenticated(false); 
setUser(null); 
}; 
const authContextValue = { 
isAuthenticated, 
    user, 
    loading, 
    loginUser,   // again use loginUser and logoutUser functions 
    logoutUser, 
  };

  return(
    <AuthContext.Provider value={authContextValue}> 
     <BrowserRouter>
     <Routes>
     <Route path="/register" element={<Register />} /> 
     <Route path="/login" element={<Login />} />
     <Route element={<Protected />}>
      <Route path="/" element={<Home/>}/>
      <Route path="/AddPro" element={<AddPro/>}/>
      <Route path="/GetPro" element={<GetPro/>}/>
      <Route path="/UpdatePro/:id" element={<UpdatePro/>}/>

      <Route path="/AddIn" element={<AddIn/>}/>
      <Route path="/GetIn" element={<GetIn/>}/>
      <Route path="/UpdateIn/:id" element={<UpdateIn/>}/>
      <Route path="/AddOut" element={<AddOut/>}/>
      <Route path="/GetOut" element={<GetOut/>}/>
      <Route path="/UpdateOut/:id" element={<UpdateOut/>}/>
      <Route path="/report" element={<Report/>}/>
      <Route path="/user" element={<User/>}/>
      </Route>
     </Routes>
     </BrowserRouter>
    </AuthContext.Provider>
  )
}

export default App;