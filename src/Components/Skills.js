import { FaBootstrap, FaCloud, FaCode, FaCss3Alt, FaCubes, FaDatabase, FaEthernet, FaFileWord, FaGitAlt, FaGithub, FaGlobe, FaHtml5, FaJsSquare, FaLayerGroup, FaNetworkWired, FaPlug, FaPython, FaServer, FaTools, FaWifi, FaProjectDiagram } from "react-icons/fa";
import React, { useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import AOS from "aos";
import "aos/dist/aos.css";
import { motion } from 'framer-motion';

// Icons

import "../Css/Skills.css";

const Skills = () => {
  useEffect(() => {
    AOS.init({ 
      duration: 1000,
      once: true,         // Only animate once to stop recalculating hidden elements
      disable: 'mobile',   // Disabling on mobile often solves the "fluctuation" issue
      useClassNames: true 
    });
  }, []);

  const text = "Skills & Technologies";

  const containerVars = {
    initial: {},
    animate: { transition: { staggerChildren: 0.03 } }
  };

  const letterVars = {
    initial: { opacity: 0, y: 60 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const skillData = [
    {
      title: "Networking",
      skills: [
        { name: "OSI Model", icon: <FaLayerGroup className="ad-net-icon" /> },
        { name: "TCP/IP", icon: <FaGlobe className="ad-net-icon" /> },
        { name: "Switching", icon: <FaNetworkWired className="ad-net-icon" /> },
        { name: "Ethernet", icon: <FaEthernet className="ad-net-icon" /> },
        { name: "Troubleshooting", icon: <FaTools className="ad-net-icon" /> },
      ]
    },
    {
      title: "IT Support",
      skills: [
        { name: "Internet Support", icon: <FaWifi className="ad-net-icon" /> },
        { name: "Cabling", icon: <FaPlug className="ad-net-icon" /> },
        { name: "MS Office", icon: <FaFileWord className="ad-net-icon" /> },
      ]
    },
    {
      title: "Programming & Web",
      skills: [
        { name: "Python", icon: <FaPython className="ad-net-icon" /> },
        { name: "HTML", icon: <FaHtml5 className="ad-net-icon" /> },
        { name: "CSS", icon: <FaCss3Alt className="ad-net-icon" /> },
        { name: "JavaScript", icon: <FaJsSquare className="ad-net-icon" /> },
        { name: "Django", icon: <FaCubes className="ad-net-icon" /> },
        { name: "Bootstrap", icon: <FaBootstrap className="ad-net-icon" /> },
      ]
    },
    {
      title: "Database & Tools",
      skills: [
        { name: "SQL", icon: <FaDatabase className="ad-net-icon" /> },
        { name: "MySQL", icon: <FaServer className="ad-net-icon" /> },
        { name: "Packet Tracer", icon: <FaProjectDiagram className="ad-net-icon" /> },
        { name: "VS Code", icon: <FaCode className="ad-net-icon" /> },
        { name: "Git", icon: <FaGitAlt className="ad-net-icon" /> },
        { name: "GitHub", icon: <FaGithub className="ad-net-icon" /> },
        { name: "Hostinger", icon: <FaCloud className="ad-net-icon" /> },
      ]
    },
  ];

  return (
    <section id="skills" className="py-5">
      {/* STAR CONTAINER REMOVED FROM HERE */}

      <Container style={{ position: 'relative', zIndex: 3 }}>
        <div style={{ overflow: 'hidden', padding: '10px 0' }}>
          <motion.h1
            className="text-center fw-bold display-5"
            variants={containerVars}
            initial="initial"
            whileInView="animate"
            viewport={{ once: false, amount: 0.4 }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              color: '#0dcaf0',
              margin: 0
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
          </motion.h1>
        </div>
        <div className="ad-underline mx-auto mb-5"></div>

        <Row className="g-5">
          {skillData.map((category, idx) => (
            <Col xs={12} key={idx}>
              <div className={`ad-stage${idx % 2 ? ' ad-flip' : ''}`}>
                <div className="ad-hud">
                  <small>LAYER 0{idx + 1}</small>
                  <h4>{category.title}</h4>
                  <p>{category.skills.map(k => k.name).join(' / ')}</p>
                </div>
                <div className="ad-orbit">
                  <span className="ad-core" /><span className="ad-base" />
                  {category.skills.map((skill, i) => (
                    <div className="ad-slot" key={skill.name} style={{ '--a': `${i * 360 / category.skills.length}deg` }}>
                      <span className="ad-skill-icon-wrapper">{skill.icon}</span>
                      <b>{skill.name}</b>
                    </div>
                  ))}
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Skills;