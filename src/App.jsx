import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar/Navbar';
import Home from './components/home/Home';
import About from './components/about/About';
import Services from './components/services/Services';
import OurTeam from './components/ourTeam/OurTeam';
import Contect from './components/contect/Contect';
import Footer from './components/footer/Footer';
 
function App() {
   return (
    <>
    <Navbar/>
    <Home/>
    <About/>
    <Services/>
    <OurTeam/>
    <Contect/>
    <Footer/>
    </>
  );
}
export default App;


    {/* <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/ourTeam" element={<OurTeam/>}/>
        <Route path="/contect" element={<Contect/>}/>
      </Routes>
      <Footer/>
    </Router> */}


