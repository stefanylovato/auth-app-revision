import React from "react";
import { createContext, useEffect, useState } from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Cookies from "js-cookie";
import Login from "./components/Login";
import Register from "./components/Register";
import Home from "./components/Home";
//import './App.css';
import './App.scss';

export const AuthContext = createContext();

function App() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const token = Cookies.get('token');
        const savedUser = Cookies.get('user');
        if (token && savedUser){
            setUser(JSON.parse(savedUser));
        }; 
    }, []);

    return (
        //state user e function setUser: desestruturação extrai valores; literal define um objeto.
        <AuthContext.Provider value={{ user, setUser }}>
            <Router>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/home" element={user ? <Home /> : <Navigate to="/login" />} />
                    <Route path="/" element={<Navigate to="/login" />} />
                </Routes>
            </Router>
        </AuthContext.Provider>
    );
}

export default App;