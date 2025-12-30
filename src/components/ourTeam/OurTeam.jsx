import React from "react";
 
function OurTeam() {
     
  return (
    <div className="container pb-5" id='ourTeam'>
        <div data-aos="fade-up" className="text-center py-5">
            <h1>Our <span className="text-primary">Team</span></h1>
            <hr  className="w-25 m-auto"/>
        </div>
        <div className="row">
          <div  data-aos="flip-left" className="col-sm-12 col-md-3 col-lg-3">
            <div className="OurTeam text-center p-2">
             <img src="./src/assets/team1.jpeg" className="card-img-top rounded-circle border border-primary " alt="..."/>
             <div className="card-body">
               <h5 className="card-title">Dr. Rohini</h5>
               <p className="card-text">A brain doctor, or neurologist, specializes in diagnosing and treating disorders of the brain, nerves, and nervous system.</p>
               <a href="http://www.drabhisheknx.com" target="_blank" className="btn btn-danger">Know about</a>
             </div>
            </div> 
          </div>
          <div data-aos="zoom-in" className="col-sm-12 col-md-3 col-lg-3">
            <div className="OurTeam text-center p-2">
             <img src="./src/assets/team2.jpeg" className="card-img-top rounded-circle border border-primary" alt="..."/>
             <div className="card-body">
               <h5 className="card-title">Dr. Rahul</h5>
               <p className="card-text"> Cardiologist, specializes in diagnosing and treating heart conditions, improving cardiovascular health.</p>
               <a href="https://drjigarshah-cvts.com" target="_blank" className="btn btn-success">Know about</a>
             </div>
            </div> 
          </div>
          <div data-aos="zoom-in" className="col-sm-12 col-md-3 col-lg-3">
            <div className="OurTeam text-center p-2">
             <img src="./src/assets/team3.jpeg" className="card-img-top rounded-circle border border-primary" alt="..."/>
             <div className="card-body">
               <h5 className="card-title">Dr. Monika</h5>
               <p className="card-text">An oncologist is a doctor who specializes in diagnosing and treating cancer through therapies like chemotherapy surgery.</p>
               <a href="https://breastthyroidcentre.com" target="_blank" className="btn btn-danger">Know about</a>
             </div>
            </div> 
          </div>
          <div  data-aos="flip-right" className="col-sm-12 col-md-3 col-lg-3">
            <div className="OurTeam text-center p-2">
             <img src="./src/assets/team4.jpeg" className="card-img-top rounded-circle border border-primary" alt="..."/>
             <div className="card-body">
               <h5 className="card-title">Dr. Sourabh</h5>
               <p className="card-text">An orthopedic doctor specializes in diagnosing, treating, and preventing disorders related to bones, joints, ligaments, tendons.</p>
               <a href="https://devpadhealthcare.com" target="_blank" className="btn btn-success">Know about</a>
             </div>
            </div> 
          </div>
        </div>
    </div>
  );
}

export default OurTeam;