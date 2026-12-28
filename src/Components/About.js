import { Col, Container, Row } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'aos/dist/aos.css';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaBirthdayCake } from 'react-icons/fa';
import AOS from 'aos';
import React, { useEffect } from 'react';
import "../Css/About.css";
import { motion } from 'framer-motion';

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      disable: 'mobile',
      useClassNames: true
    });
  }, []);

  const text = "About Me";

  const containerVars = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.05,
      }
    }
  };

  const letterVars = {
    initial: {
      opacity: 0,
      y: 60,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.1,
        ease: [0.22, 1, 0.36, 1],
      }
    }
  };

  return (
    <section id="about" className="ad-about-section">
      {/* STAR CONTAINER REMOVED FROM HERE */}

      <Container  style={{ position: 'relative', zIndex: 3 }}>
        <div className="ad-about-wrapper">
          <div className="ad-deck-about">
          {/* Header */}
          <div style={{ overflow: 'hidden', padding: '10px 0' }}>
            <motion.h2
              className="fw-bold display-5"
              variants={containerVars}
              initial="initial"
              whileInView="animate"
              viewport={{ once: false, amount: 0.4 }}
              style={{
                display: 'flex',
                justifyContent: 'center',
                color: 'rgb(13, 202, 240)',
                margin: 0,
                overflow: 'hidden'
              }}
            >
              {text.split("").map((char, index) => (
                <motion.span
                  key={index}
                  variants={letterVars}
                  style={{ display: 'inline-block' }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.h2>
          </div>

          <div className="text-center mb-5">
            <div className="ad-section-divider"></div>
          </div>

          {/* Profile Info */}
          <Row className="align-items-center justify-content-center">
            <Col md={4} aria-hidden="true">
              <div className="ad-net">
                <svg viewBox="0 0 300 260">
                  <defs>
                    <linearGradient id="adTop" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#cbd5e1" /><stop offset="1" stopColor="#475569" /></linearGradient>
                    <linearGradient id="adFace" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#475569" /><stop offset="1" stopColor="#0f172a" /></linearGradient>
                  </defs>
                  <ellipse className="ad-shadow" cx="162" cy="240" rx="130" ry="10" />
                  {['M150 190 V130 H55 V85', 'M150 190 V65', 'M150 190 V130 H245 V85'].map((d, i) => (
                    <g key={d}><path d={d} /><path d={d} className="ad-pkt" style={{ animationDelay: `${i * 0.3}s` }} /></g>
                  ))}
                  {[[55, 60], [150, 40], [245, 60]].map(([x, y], i) => (
                    <g key={x} className="ad-pc" style={{ animationDelay: `${i * -1}s` }}>
                      <rect x={x - 34} y={y - 24} width="68" height="44" rx="6" />
                      <path d={`M${x - 14} ${y + 28} H${x + 14} M${x} ${y + 20} V${y + 28}`} />
                      <text x={x} y={y + 3}>{`VLAN ${(i + 1) * 10}`}</text>
                    </g>
                  ))}
                  <path className="ad-top" d="M52 188 L76 166 H272 L248 188 Z" />
                  <path className="ad-side" d="M248 188 L272 166 V204 L248 228 Z" />
                  <rect className="ad-face" x="52" y="188" width="196" height="40" />
                  {[0, 1, 2, 3, 4, 5, 6, 7].map(n => (
                    <rect key={n} className="ad-port" x={64 + n * 22} y="202" width="14" height="12" style={{ animationDelay: `${n * 0.15}s` }} />
                  ))}
                  <text className="ad-model" x="62" y="197">L2 MANAGED SWITCH · 8P + 2 SFP</text>
                  {[0, 1, 2, 3, 4, 5, 6, 7].map(n => (
                    <circle key={n} className="ad-led" cx={71 + n * 22} cy="221" r="2" style={{ animationDelay: `${n * 0.23}s` }} />
                  ))}
                  <path className="ad-vent" d="M250 200 l16 -16 M250 208 l16 -16 M250 216 l16 -16" />
                </svg>
              </div>
            </Col>
            <Col md={8}  data-aos="fade-left">
              <h4 className="fw-bold mb-3">I'm Allen Darson C</h4>
              <p><strong>B.E. Mechanical Engineering</strong> graduate with web development and basic office network support experience.</p>
              <p>Pursuing <strong>CompTIA Network+ N10-009</strong> and seeking an entry-level role in <strong>Network Engineering or IT Support</strong>.</p>
              <Row className="mt-4">
                <Col sm={6} >
                  <ul className="list-unstyled">
                    <li><FaBirthdayCake className="me-2 text-secondary" /> <strong>DOB:</strong> 05/05/2001</li>
                    <li><FaPhoneAlt className="me-2 text-secondary" /> <strong>Phone:</strong> +91-8760961525</li>
                  </ul>
                </Col>
                <Col sm={6} >
                  <ul className="list-unstyled">
                    <li><FaEnvelope className="me-2 text-secondary" /> <strong>Email:</strong> allendarson27@gmail.com</li>
                    <li><FaMapMarkerAlt className="me-2 text-secondary" /> <strong>Location:</strong> Coimbatore, Tamil Nadu</li>
                  </ul>
                </Col>
              </Row>
              <p className="mt-3">
                🤝 Problem-Solving · Communication · Teamwork<br />
                ⚛️ Hobby: Quantum Computing
              </p>
            </Col>
          </Row>

          {/* Education Timeline */}
          </div>

          <div className="ad-deck-edu">
          <div className="ad-journey">
            <div className="ad-journey-side">
              <small>MY JOURNEY</small>
              <h2>Education &amp; Experience</h2>
              <p>From school to software, and now towards networking.</p>
              <strong className="ad-journey-count">01 / 06</strong>
            </div>
            <div className="ad-journey-list">

              {/* Junior Developer*/}
              <div className="ad-mile">
                <div className="ad-mile-media">
                  <img src="/logo3portfolio.jpg" alt="logo" />
                </div>
                <div className="ad-mile-card">
                  <h5>Junior Web Developer</h5>
                  <p className="text-muted">Acculer Media Technology India Private Limited</p>
                  <small className="fw-bold">Jan 2026 - Dec 2026 · 1 yr</small>
                  <ul className="mt-2">
                    <li>Built and deployed responsive client websites (HTML, CSS, JavaScript, React.js).</li>
                    <li>Supported office networking and basic connectivity issues.</li>
                    <li>Managed code and hosting with Git, GitHub, Hostinger and Render.</li>
                  </ul>
                </div>
              </div>


              {/* Internship */}
              <div className="ad-mile">
                <div className="ad-mile-media">
                  <img src="/logo3portfolio.jpg" alt="logo" />
                </div>
                <div className="ad-mile-card">
                  <h5>Developer Intern</h5>
                  <p className="text-muted">Acculer Media Technology India Private Limited</p>
                  <small className="fw-bold">Sep 2025 - Jan 2026 · 5 mos</small>
                  <ul className="mt-2">
                    <li>Developed and maintained responsive web pages.</li>
                    <li>Used Git and GitHub for version control and deployment.</li>
                    <li>Ran basic SEO and performance checks.</li>
                  </ul>
                </div>
              </div>

              {/* Institute Course */}
              <div className="ad-mile">
                <div className="ad-mile-media">
                  <img src="/ipcs-global-icon.jpg" alt="logo" />
                </div>
                <div className="ad-mile-card">
                  <h5>Advance Fullstack Developer (Python)</h5>
                  <p className="text-muted">IPCS Global Coimbatore</p>
                  <small className="fw-bold">03 Sep 2024 – 25 Aug 2025</small>
                  <p className="mt-2">
                    Hands-on Python full-stack training.
                  </p>
                </div>
              </div>

              {/* BE */}
              <div className="ad-mile">
                <div className="ad-mile-media">
                  <img src="/college.react.jpeg" alt="logo" />
                </div>
                <div className="ad-mile-card">
                  <h5>B.E. in Mechanical Engineering</h5>
                  <p className="text-muted">Sri Ramakrishna Engineering College</p>
                  <small className="fw-bold">2019 – 2023</small>
                  <p className="mt-2">
                    Grade: <strong>7.69 CGPA</strong><br />
                    Strong problem-solving foundation.
                  </p>
                </div>
              </div>

              {/* HSC */}
              <div className="ad-mile">
                <div className="ad-mile-media">
                  <img src="/school.react.jpg" alt="logo" />
                </div>
                <div className="ad-mile-card">
                  <h5>Higher Secondary Certificate (HSC)</h5>
                  <p className="text-muted">GRG Matric Higher Secondary School</p>
                  <small className="fw-bold">2018 – 2019</small>
                  <p className="mt-2">
                    Maths, Physics, Chemistry, Computer Science.
                  </p>
                </div>
              </div>

              {/* SSLC */}
              <div className="ad-mile">
                <div className="ad-mile-media">
                  <img src="/school.react.jpg" alt="logo" />
                </div>
                <div className="ad-mile-card">
                  <h5>Secondary School Leaving Certificate (SSLC)</h5>
                  <p className="text-muted">GRG Matric Higher Secondary School</p>
                  <small className="fw-bold">2016 – 2017</small>
                  <p className="mt-2">
                    Maths, Science and Social.
                  </p>
                </div>
              </div>

            </div>
          </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default About;