import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer"; 

import Home from "./pages/home";
import DetailManhwa from "./pages/DetailManhwa";
import ReadChapter from "./pages/ReadChapter";
import GenrePage from "./pages/Genre";
import Browse from "./pages/Browse";

import Login from "./auth/Login";
import Register from "./auth/Register";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 font-sans ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-blue-50 text-slate-900'}`}>
      
      <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />

      <div className="max-w-7xl mx-auto px-6 py-6 w-full flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/moonrin/:id" element={<DetailManhwa />} />
          <Route path="/read/:id" element={<ReadChapter />} />
          <Route path="/genre" element={<GenrePage />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>

      <Footer /> 

    </div>
  );
}

export default App;