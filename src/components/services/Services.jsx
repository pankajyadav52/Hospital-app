import React from "react";
 
function Services() {
 
  return (
    <div className="container bg-light my-5" id='services'>
        <div data-aos="fade-up" className="text-center pt-5">
            <h1>Our <span className="text-primary">services</span></h1>
            <hr  className="w-25 m-auto"/>
        </div>
        <div className="row mt-5">
            <div data-aos="fade-right" className="col-sm-12 col-md-4 col-lg-4">
                <div className="services">
                <div className="card-body bg-success text-white">
                    <h5 className="card-title">Diagnostic Services</h5>
                    <p className="card-text"> Diagnostic refer to the various medical tests, scans, and procedures used to identify illnesses and assess their severity, enabling doctors to make informed decisions about patient care. </p>
                    <a href="https://lucknowimagingcentre.com" target="_blank" className="btn btn-outline-dark">Go somewhere</a>
                </div>
                </div>
            </div>
            <div data-aos="zoom-in" className="col-sm-12 col-md-4 col-lg-4">
                <div className="services">
                <div className="card-body bg-danger text-white">
                    <h5 className="card-title">Health Care</h5>
                    <p className="card-text">Medical care services encompass a wide range of services aimed at maintaining or restoring health, preventive care, and management of chronic conditions</p>
                    <a href="https://medicohomehealthcare.com" target="_blank" className="btn btn-outline-dark">Go somewhere</a>
                </div>
                </div>
            </div>
            <div data-aos="fade-left" className="col-sm-12 col-md-4 col-lg-4">
                <div className="services">
                <div className="card-body bg-success text-white">
                    <h5 className="card-title">Nursing Department</h5>
                    <p className="card-text">A nursing department is a specialized unit within a healthcare facility that provides a wide range of nursing care services. These services are delivered by a team of nurses, including registered nurses (RNs).</p>
                    <a href="https://actrec.gov.in/mission-and-vision" target="_blank" className="btn btn-outline-dark">Go somewhere</a>
                </div>
                </div>
            </div>
        </div>
        
        <div className="row mt-4">
            <div data-aos="fade-right" className="col-sm-12 col-md-4 col-lg-4">
                <div className="services">
                <div className="card-body bg-success text-white">
                    <h5 className="card-title">Radiology Department</h5>
                    <p className="card-text">The radiology department in a hospital utilizes various medical imaging techniques to diagnose and treat diseases. These techniques include X-rays, MRI, CT scans, and ultrasound, among others. </p>
                    <a href="https://www.hmselabs.com" target="_blank" className="btn btn-outline-dark">Go somewhere</a>
                </div>
                </div>
            </div>
            <div data-aos="zoom-in" className="col-sm-12 col-md-4 col-lg-4">
                <div className="services">
                <div className="card-body bg-primary text-white">
                    <h5 className="card-title">Operetion Theater</h5>
                    <p className="card-text">An operating theatre, also known as an operating room, is a specialized hospital room designed for performing surgical procedures.or Operation Theatre (OT) is a facility within a hospital</p>
                    <a href="https://smcw.edu.in/ot" target="_blank" className="btn btn-outline-dark">Go somewhere</a>
                </div>
                </div>
            </div>
            <div data-aos="fade-left" className="col-sm-12 col-md-4 col-lg-4">
                <div className="services">
                <div className="card-body bg-success text-white">
                    <h5 className="card-title">Specialized Treatments</h5>
                    <p className="card-text">Specialized treatment refers to medical care focused on a specific area of medicine or a particular group of patients with unique needs. Specialized treatment issues include specific screening techniques.</p>
                    <a href="./src/videos/specialized.mp4" target="_blank" className="btn btn-outline-dark">Go somewhere</a>
                </div>
                </div>
            </div>
        </div>
    </div>
  );
}            

export default Services;



// https://www.mayoclinichealthsystem.org/services-and-treatments