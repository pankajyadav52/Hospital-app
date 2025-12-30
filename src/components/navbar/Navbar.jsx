import React from 'react';
// import { Link } from 'react-router-dom';

function Navbar() {
  return (
    
     <nav className="navbar navbar-expand-lg navbar-light px-4 fixed-top">
        <div className="container-fluid">
          <a className="navbar-brand fs-3" href="#">Hospital-<span className="text-primary">services</span></a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 text-center fs-5 ">
              <li className="nav-item">
                <a className="nav-link active text-primary" aria-current="page" href="#">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#services">Services</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#ourTeam">OurTeam</a>
              </li>
              <li className="nav-item">
                <a className="nav-link"href="#contect">Contect</a>
              </li>
            </ul>
          </div>
        </div>
     </nav>
     
    );
}

export default Navbar;