import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from './Pages/Login'
import Registration from "./Pages/Registration";
import Home from './Pages/Home'
import Navbar from "./Components/Navbar";
import './App.css'


function About() {
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h2>About Us</h2>
      <p>This is a simple recipe app created using React & Material UI.</p>
    </div>
  );
}

function Contact() {
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h2>Contact Us</h2>
      <p>Email: support@recipeapp.com</p>
      <p>Phone: +91 12345 67890</p>
    </div>
  );
}

function Blog() {
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h2>Recipe Blog</h2>
      <p>Welcome to our recipe blog! Here you’ll find quick and easy recipes to try at home.</p>
      <p>Discover new meals, cooking tips, and delicious ideas for breakfast, lunch, and dinner.</p>
      <p>Stay tuned for the latest recipes and culinary inspiration!</p>
    </div>
  );
}


function App() {
  return (
    <Router>
      <Navbar /> 
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Registration />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
    </Router>
  );
}

export default App;