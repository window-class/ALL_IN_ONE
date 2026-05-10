import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";

import Register from './components/Register';
import Login from './components/Login';

import Nav from "./Pages/Nav";
import Home from "./Pages/Home";
import AddGetKeeper from "./Pages/AddGetKeeper";
import AddGetProduct from "./Pages/AddGetProduct";
import AddGetProductIn from "./Pages/AddGetProductIn";
import AddGetProductOut from "./Pages/AddGetProductOut";
import AltKeeper from "./Alters/AltKeeper";
import AltProduct from "./Alters/AltProduct";
import AltProductIn from "./Alters/AltProductIn";
import AltProductOut from "./Alters/AltProductOut";
import FinalReport from "./FinalReport";

const AuthContext = createContext({});
export const useAuth = () => useContext(AuthContext);

//  Protect with Outlet for proffessional use...
const Protected = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
};

function App() {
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
          const res = await axios.get("http://localhost:8080/api/auth/user");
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
      const res = await axios.get("http://localhost:8080/api/auth/user");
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

  return (
    <AuthContext.Provider value={authContextValue}>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          <Route element={<Protected />}>
            <Route path="/" element={<Home />} />
            <Route path="/AddGetKeeper" element={<AddGetKeeper />} />
            <Route path="/AddGetProduct" element={<AddGetProduct />} />
            <Route path="/AddGetProductIn" element={<AddGetProductIn />} />
            <Route path="/AddGetProductOut" element={<AddGetProductOut />} />
            <Route path="/AltKeeper/:id" element={<AltKeeper />} />
            <Route path="/AltProduct/:id" element={<AltProduct />} />
            <Route path="/AltProductIn/:id" element={<AltProductIn />} />
            <Route path="/AltProductOut/:id" element={<AltProductOut />} />
            <Route path="/FinalReport" element={<FinalReport />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  );
}

export default App;