import React, { useState } from "react";
import "./App.css";
import profile from "./profile.jpg";

function App() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Message sent:", form);
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="container">
      <header>
        <div className="logo">
          <div className="icon">YM</div>
          <h1>Yash Mahajan</h1>
        </div>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="hero-text">
          <h2>Hello, I'm <span>Yash Mahajan</span></h2>
          <p>AI & Data Science Engineer passionate about building intelligent, user-friendly applications.</p>
          <div className="hero-buttons">
            <a href="#projects" className="primary">View Projects</a>
            <a href="#contact" className="secondary">Contact Me</a>
          </div>
        </div>
        <div className="hero-img">
          <img src={profile} alt="profile" />
        </div>
      </section>

      <section id="about" className="about">
        <h2>About Me</h2>
        <p>
          I'm a 5th-semester engineering student specializing in AI & Data Science.
          I love solving real-world problems through technology and building impactful applications.
        </p>
      </section>

      <section id="skills" className="skills">
        <h2>Skills</h2>
        <ul>
          <li>Python</li>
          <li>React.js</li>
          <li>Machine Learning</li>
          <li>MongoDB</li>
          <li>Flask</li>
          <li>Streamlit</li>
        </ul>
      </section>

      <section id="projects" className="projects">
        <h2>Projects</h2>
        <div className="project-grid">
          <div className="project-card">
            <img src="https://cdn-icons-png.flaticon.com/512/2920/2920341.png" alt="project1" />
            <h3>Mood-Based Music Recommendation</h3>
            <p>Detects mood and suggests songs using AI.</p>
          </div>
          <div className="project-card">
            <img src="https://cdn-icons-png.flaticon.com/512/2921/2921222.png" alt="project2" />
            <h3>AI Diet Planner</h3>
            <p>Personalized diet plans with BMI and voice input.</p>
          </div>
          <div className="project-card">
            <img src="https://cdn-icons-png.flaticon.com/512/3094/3094840.png" alt="project3" />
            <h3>Chat Application</h3>
            <p>Real-time chatting with media sharing and notifications.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="contact-info">
          <h2>Contact Me</h2>
          <p>Email: yash@example.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit">Send Message</button>
          {sent && <p className="success-msg">Message Sent Successfully!</p>}
        </form>
      </section>

      <footer>
        <p>© 2025 Yash Mahajan | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;
