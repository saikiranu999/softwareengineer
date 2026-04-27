import {
  FaChartBar,
  FaPython,
  FaDatabase,
  FaProjectDiagram,
  FaCloud,
  FaCogs,
} from "react-icons/fa";
import "./WhatIDo.css";

// ✅ add this import (path must match your file)
import geminiformalandworkingImg from "../assets/whatido/geminiformalandworkingse.png";

function WhatIDo() {
  return (
    <section className="whatido" id="what-i-do">
      <h2 className="whatido-title">What I Do?</h2>

      <div className="whatido-grid">
        <div className="whatido-illustration">
          <div className="illus-card">

            {/* ✅ NEW: image area (top-right corner) */}
            <div className="illus-media">
              <img src={geminiformalandworkingImg} alt="Analytics illustration" loading="lazy" />
            </div>

            <div className="illus-stat">
                <h4>15+</h4>
  <p>Projects Built & Shipped</p>
            </div>
            <div className="illus-stat">
              <h4>3+</h4>
  <p>Years of Professional Experience</p>
            </div>
            <div className="illus-stat">
             <h4>10+</h4>
  <p>Features Delivered to Production</p>
            </div>
          </div>
        </div>

        <div className="whatido-right">
          <h3 className="whatido-heading">
            Full-Stack Software <br /> Engineering
          </h3>

          <div className="whatido-icons">
            <div className="whatido-icon"><FaChartBar /></div>
            <div className="whatido-icon"><FaPython /></div>
            <div className="whatido-icon"><FaDatabase /></div>
            <div className="whatido-icon"><FaProjectDiagram /></div>
            <div className="whatido-icon"><FaCloud /></div>
            <div className="whatido-icon"><FaCogs /></div>
          </div>

         <ul className="whatido-list">
  <li>Designs and develops scalable applications and systems to solve real-world engineering challenges</li>
  <li>Writes clean, maintainable code and conducts thorough testing to ensure reliability and performance</li>
  <li>Builds full-stack solutions using modern languages, frameworks, and cloud infrastructure</li>
  <li>Collaborates with product and cross-functional teams to deliver features that create user impact</li>
</ul>
        </div>
      </div>
    </section>
  );
}

export default WhatIDo;
