import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Resumegenerator from "./pages/Resumegenerator";
import Mainpage from "./pages/Mainpage";
import Alldownloades from "./pages/Alldownloades";
import AllResumes from "./pages/AllResumes";
import Singleresume from "./pages/Singleresume";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Bounce, ToastContainer } from "react-toastify";
import { useState } from "react";
import Loader from "./components/Loader";

function App() {
  const [loading,setLoading]=useState(true)
  setTimeout(()=>{
    setLoading(false)
  },2000);
  return (
    <>
    <Header/>
      <Routes>
        <Route path="/" element={loading ?<Loader/>:<Home />} />
        <Route path="/generate" element={<Resumegenerator />} />
        <Route path="/form" element={<Mainpage />} />
        <Route path="/downloads" element={<Alldownloades />} />
        <Route path="/:id/resume" element={<Singleresume />} />
        <Route path="/resumes" element={<AllResumes />} />
      </Routes>
     <Footer/>
     <ToastContainer
position="top-left"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
transition={Bounce}
/>
    </>
  );
}

export default App;
