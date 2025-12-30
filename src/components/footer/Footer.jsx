import React from "react";

function Footer() {
  return (
    <div className="container-fluid bg-primary mt-5">
        <div className="footer text-center text-white p-5">
          <h1>Developed by Pankaj yadav</h1>
          <h4>Hospital service website</h4>
          <a className="text-danger fs-1" href="https://www.instagram.com/pankajyadav_554" target="_blank"><i class="fa-brands fa-square-instagram"></i></a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <a className="text-white fs-1" href="https://www.linkedin.com/in/pankaj-yadav-1244212a2"  target="_blank"><i class="fa-brands fa-linkedin"></i></a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <a className="text-dark fs-1" href="https://www.github.com/pankajyadav52" target="_blank"><i class="fa-brands fa-square-github"></i></a>
          </div>
    </div>
  );
}

export default Footer;
