import { useLayoutEffect } from 'react';
import { flushSync } from 'react-dom';
import { Col, Container, Nav, Navbar, Row } from 'react-bootstrap';
import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import resumeFile from '../Images/Allen_Darson_Resume_personal.pdf';
import { motion, AnimatePresence } from 'framer-motion';
import { PiHandPeaceDuotone } from 'react-icons/pi';
import { AiOutlineHome } from 'react-icons/ai';
import { FaUserTie, FaGraduationCap, FaListCheck, FaPaperPlane } from 'react-icons/fa6';
// import { GrInstagram } from 'react-icons/gr';
import { SiWhatsapp } from 'react-icons/si';
import { IoLogoGithub } from 'react-icons/io';
import { CiLinkedin } from 'react-icons/ci';
import { LiaFileDownloadSolid } from 'react-icons/lia';

import Desk from './Desk';
import initMotion from './motion';

const Home = () => {
  useEffect(() => initMotion(), []); // design effects

  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleDarkMode = (e) => {
    const flip = () => flushSync(() => setDarkMode(prev => !prev));
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return flip();
    const r = e.currentTarget.getBoundingClientRect();
    document.documentElement.style.setProperty('--vx', `${r.left + r.width / 2}px`);
    document.documentElement.style.setProperty('--vy', `${r.top + r.height / 2}px`);
    document.startViewTransition(flip);
  };

  useLayoutEffect(() => {
    document.documentElement.classList.add('ad-page');
    document.body.classList.add('ad-body');
    document.documentElement.classList.toggle('ad-light', !darkMode);
  }, [darkMode]);

  useEffect(() => {
    AOS.init({ 
      duration: 1000,
      once: true,         
      disable: 'mobile',   
      useClassNames: true 
    });
  }, []);

  const [index, setIndex] = useState(0);
  const roles = ["Network Engineer", "IT Support Engineer", "Network Support Engineer", "Junior Network Engineer"];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [roles.length]);

  return (
    <div>
      {/* Navbar */}
      <Navbar expand="lg" variant="dark" fixed="top" expanded={menuOpen} onToggle={setMenuOpen} className="shadow-sm">
        <Container className="d-flex align-items-center justify-content-between">
          <Navbar.Brand className="fw-bold fs-4" href="#home">Allen Darson C</Navbar.Brand>
          <div className="d-flex align-items-center d-lg-none">
            <button className="ad-theme-toggle-icon me-2" onClick={toggleDarkMode}>
              {darkMode ? '🌙' : '☀️'}
            </button>
            <Navbar.Toggle aria-controls="navbarNav" aria-expanded={menuOpen} className="p-0 border-0">
              <span className="ad-toggle mb-0">
                <span className="ad-bars" id="bar1"></span>
                <span className="ad-bars" id="bar2"></span>
                <span className="ad-bars" id="bar3"></span>
              </span>
            </Navbar.Toggle>
          </div>
          <Navbar.Collapse className="justify-content-end" id="navbarNav">
            <Nav as="ul">
              <Nav.Item as="li" className="mx-2"><Nav.Link href="#home"><AiOutlineHome /> Home</Nav.Link></Nav.Item>
              <Nav.Item as="li" className="mx-2"><Nav.Link href="#about"><FaUserTie /> About</Nav.Link></Nav.Item>
              <Nav.Item as="li" className="mx-2"><Nav.Link href="#skills"><FaGraduationCap /> Skills</Nav.Link></Nav.Item>
              <Nav.Item as="li" className="mx-2"><Nav.Link href="#projects"><FaListCheck /> Projects</Nav.Link></Nav.Item>
              <Nav.Item as="li" className="mx-2"><Nav.Link href="#contact-section"><FaPaperPlane /> Contact</Nav.Link></Nav.Item>
            </Nav>
            <button className="ad-theme-toggle-icon ms-lg-3 d-none d-lg-inline-block" onClick={toggleDarkMode}>
              {darkMode ? '🌙' : '☀️'}
            </button>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Hero Section */}
      <section className="ad-hero-section" id="home">
        {/* HERO STAR LAYERS REMOVED FROM HERE */}

        <Container >
          <div className="ad-screenframe">
          <div className="ad-screenbody">
          <Row className="ad-hero-card g-4 align-items-center">
            <Col md={6} >
              <h1 className="display-5 fw-bold mb-3">
                <span className="ad-wave">👋🏻</span> <span className="ad-highlight">Hi, I'm <span className="ad-highlight">Allen Darson</span></span>
              </h1>

              <div className="ad-reveal-wrapper mb-4">
                <span className="ad-static-text me-2">Future</span>
                <div className="ad-role-container">
                  <AnimatePresence mode="wait">
                    <motion.h2
                      key={roles[index]}
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: "-100%", opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="ad-reveal-role fw-bold"
                      style={{ width: 'fit-content' }}
                    >
                      {roles[index]}
                    </motion.h2>
                  </AnimatePresence>
                </div>
              </div>

              <p className="lead mb-4">
                <strong>Aspiring Network Engineer | IT Support.</strong> Web developer moving into networking, currently pursuing <strong>CompTIA Network+ N10-009</strong>.
              </p>

              <motion.a
                href={resumeFile}
                download="Allen_Darson_Resume_personal.pdf"
                className="ad-btn-github ad-resume-btn"
                whileHover={{ scale: 1.05 }}
                style={{ textDecoration: 'none' }}
              >
                <LiaFileDownloadSolid size={20} />
                <span>Download Resume</span>
              </motion.a>

              <div className="mt-4 fs-4 ad-social-icon d-flex gap-3">
                <a href="https://www.linkedin.com/in/allen-darson-c-53b6b4217" className="ad-icon-balloon ad-linkedin" target="_blank" rel="noreferrer"><CiLinkedin /></a>
                <a href="https://wa.me/+918760961525" className="ad-icon-balloon ad-whatsapp" target="_blank" rel="noreferrer"><SiWhatsapp /></a>
                {/* Instagram: remove this comment wrapper to restore
                <a href="https://instagram.com" className="ad-icon-balloon ad-instagram" target="_blank" rel="noreferrer"><GrInstagram /></a> */}
                <a href="https://github.com/AllenDarson" className="ad-icon-balloon ad-github" target="_blank" rel="noreferrer"><IoLogoGithub /></a>
              </div>
            </Col>

            <Col md={6} className="text-center">
              <Desk />
            </Col>
          </Row>
          </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default Home;