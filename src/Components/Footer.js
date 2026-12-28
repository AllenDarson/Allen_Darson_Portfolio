import { Col, Container, Row } from 'react-bootstrap';
import React from 'react'
import { FaWhatsapp, FaLinkedin, FaGithub } from "react-icons/fa6";
import { GoMail } from "react-icons/go";
import "../Css/Footer.css";

export default function Footer() {
  return (
    <footer className="ad-footer-section">
      {/* BACKGROUND STARS REMOVED FROM HERE */}

      <Container className="ad-footer-content-relative">
        <div className="ad-footer-content py-5">
          <Row className="align-items-center">
            {/* Brand/Role Side */}
            <Col md={6} className="text-center text-md-start mb-4 mb-md-0">
              <h5 className="ad-footer-name fw-bold mb-1">Allen Darson C</h5>
              <p className="ad-footer-tagline mb-0">
                Building a career in <span className="ad-highlight-cyan">Networking</span> and
                <span className="ad-highlight-cyan"> IT Support</span>.
              </p>
            </Col>

            {/* Social Side */}
            <Col md={6} className="text-center text-md-end">
              <h6 className="fw-bold mb-3 text-uppercase small ad-letter-spacing">Digital Presence</h6>
              <div className="d-flex justify-content-center justify-content-md-end gap-3">
                <a href="https://www.linkedin.com/in/allen-darson-c-53b6b4217" target="_blank" rel="noreferrer" className="ad-footer-icon-btn ad-linkedin"><FaLinkedin /></a>
                <a href="https://github.com/AllenDarson" target="_blank" rel="noreferrer" className="ad-footer-icon-btn ad-github"><FaGithub /></a>
                <a href="mailto:allendarson27@gmail.com" className="ad-footer-icon-btn ad-mail"><GoMail /></a>
                <a href="https://wa.me/+918760961525" target="_blank" rel="noreferrer" className="ad-footer-icon-btn ad-whatsapp"><FaWhatsapp /></a>
              </div>
            </Col>
          </Row>

          <div className="ad-footer-divider my-4"></div>

          <div className="ad-footer-bottom d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
            <p className="small mb-0 opacity-75">&copy; 2026 Allen Darson C. All rights reserved.</p>
            <div className="ad-footer-links small">
              <a href="#home" className="ad-footer-bottom-link">Home</a>
              <span className="mx-2 opacity-25">|</span>
              <a href="#projects" className="ad-footer-bottom-link">Projects</a>
              <span className="mx-2 opacity-25">|</span>
              <a href="#contact-section" className="ad-footer-bottom-link">Hire Me</a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}