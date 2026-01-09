import React from "react";
import "./App.css";

function App() {
  return (
    <div className="about-page">
      {/* ========= ABOUT HEADER ========= */}
      <header className="about-header">
        <h1>About Wyreflow</h1>
        <p>
          Wyreflow is a technology-first company that transforms ideas into
          innovative digital solutions. We blend creativity, engineering, and
          strategy to deliver products that make an impact.
        </p>
      </header>

      {/* ========= CORE VALUES / CARDS ========= */}
      <section className="values">
        <div className="value-card">
          <h2>🚀 Mission</h2>
          <p>
            Deliver exceptional digital experiences that empower businesses
            to innovate and grow.
          </p>
        </div>
        <div className="value-card">
          <h2>🧠 Vision</h2>
          <p>
            Be the most trusted partner for digital transformation globally,
            delivering scalable solutions.
          </p>
        </div>
        <div className="value-card">
          <h2>⚡ Expertise</h2>
          <p>
            Web development, AI solutions, cloud systems, UX/UI design, and
            scalable digital products.
          </p>
        </div>
      </section>

      {/* ========= STATS / FUN FACTS ========= */}
      <section className="stats">
        <div className="stat-card">
          <h3>50+</h3>
          <span>Projects Completed</span>
        </div>
        <div className="stat-card">
          <h3>10+</h3>
          <span>Technologies Used</span>
        </div>
        <div className="stat-card">
          <h3>100%</h3>
          <span>Client Satisfaction</span>
        </div>
      </section>

      {/* ========= TIMELINE / JOURNEY ========= */}
      <section className="timeline">
        <h2>Our Journey</h2>
        <div className="timeline-grid">
          <div className="timeline-item">
            <span>2018</span>
            <h3>Founded</h3>
            <p>
              Wyreflow was born with a vision to deliver innovative digital
              solutions.
            </p>
          </div>
          <div className="timeline-item">
            <span>2019</span>
            <h3>First Big Project</h3>
            <p>
              Delivered a scalable web platform for a growing tech startup.
            </p>
          </div>
          <div className="timeline-item">
            <span>2021</span>
            <h3>AI & Innovation</h3>
            <p>
              Introduced AI solutions into our portfolio to automate business
              processes.
            </p>
          </div>
          <div className="timeline-item">
            <span>2023</span>
            <h3>Global Growth</h3>
            <p>
              Partnered with international clients and expanded our services
              worldwide.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;






