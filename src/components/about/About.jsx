 
import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

function About() {

  useEffect(() => {
    AOS.init({ duration: 1000 }); 
  }, []);

  return (
    <div className="container" id='about'>
        <div  className="text-center pt-5" >
            <h1 >About <span className="text-primary">me</span></h1>
            <hr  className="w-25 m-auto"/>
        </div>
        <div className="row mt-5">
            <div data-aos="fade-right" className="col-sm-12 col-md-6 col-lg-6" >
                <h1>What do you <span className="text-primary">want to know?</span></h1>
                <p>A hospital is a healthcare facility where sick or injured people receive medical treatment and care. It has doctors, nurses, and advanced equipment to diagnose and treat patients. Hospitals offer services like surgery, emergency care, and childbirth. They play a vital role in improving public health and saving lives daily.</p>
                <button type="button" className="btn btn-outline-success">Success</button>
                <div className="accordion mt-4" id="accordionExample">
                    <div className="accordion-item">
                      <h2 className="accordion-header" id="headingOne">
                        <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                          Accordion Item #1
                        </button>
                      </h2>
                      <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionExample">
                        <div className="accordion-body">
                          <strong>This is the first item's accordion body.</strong> Health is very important for a happy life. Eat healthy food like fruits and vegetables. Drink clean water. Exercise every day to stay fit. Sleep well and keep your mind calm. Avoid junk food and too much sugar. Stay clean and wash hands. Visit a doctor when needed.
                          </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h2 className="accordion-header" id="headingTwo">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                          Accordion Item #2
                        </button>
                      </h2>
                      <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionExample">
                        <div className="accordion-body">
                          <strong>This is the second item's accordion body.</strong> An operation theatre (OT), also known as an operating room (OR), is a specialized, sterile environment within a hospital or medical center where surgical procedures are performed. It's designed with specific features to minimize infection risk and ensure optimal conditions.
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item">
                      <h2 className="accordion-header" id="headingThree">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                          Accordion Item #3
                        </button>
                      </h2>
                      <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionExample">
                        <div className="accordion-body">
                          <strong>This is the third item's accordion body.</strong> Medical care services encompass a wide range of healthcare activities focused on maintaining, restoring, or improving physical and mental health. These services include preventive care, diagnosis, treatment, and rehabilitation, offered in various settings like hospitals, clinics, and even homes. In Lucknow.
                        </div>
                      </div>
                    </div>
                </div>
            </div>
            <div data-aos="fade-left" className="col-sm-12 col-md-6 col-lg-6 mt-3 px-5 ">
                <div className="about text-center">
                <img src="./src/assets/about.webp" alt="" />
                </div>
            </div>
        </div>
         

    </div>
  );
}

export default About;