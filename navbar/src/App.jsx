import React, { useState, useEffect } from 'react';
import './App.css';
import Community from './MyComponents/Community';
import Navbar from './MyComponents/Navbar';
import { PageNext } from "./MyComponents/PageNext";
import StartBtn from "./MyComponents/StartBtn";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import TemplateBar from './TemplatePageStudio/TemplateBar'; 
import LoginPage from './Login/Login';
import Signup from './Signup/Signup';
import StudioWeb from './MyComponents/StudioWeb';
import Loader from './MyComponents/Loader';
import './Login.css';
import './Signup.css';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const timer = setTimeout(() => setLoading(false), 3500); // 2.5s + 1s buffer
  return () => clearTimeout(timer);
}, []);

  return loading ? <Loader /> : (
    <Router>
      <MainLayout />
    </Router>
  );
}


function MainLayout() {
  const location = useLocation();
  const hideNavbar = location.pathname === "/community" || location.pathname === "/studio" || location.pathname === "/templatepage" || location.pathname === "/login" || location.pathname === "/Signup" || location.pathname === "/studio1"; 

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<PageNext />} />
        <Route path="/start" element={<StartBtn />} />
        <Route path="/community" element={<Community />} />
        <Route path="/templatepage" element={<TemplateBar />} /> 
        <Route path="/login" element={<LoginPage />} /> 
        <Route path="/Signup" element={<Signup/>}/>
        <Route path="/studio1" element={<StudioWeb />} />
      </Routes>
    </>
  );
}

export default App;
