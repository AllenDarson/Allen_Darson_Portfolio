import { Card, Container } from 'react-bootstrap';
import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaGithub, FaExternalLinkAlt, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import "../Css/Project.css";
import { motion } from 'framer-motion';

// Swiper Imports
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectCoverflow } from 'swiper/modules';
import 'swiper/css/effect-coverflow';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const Projects = () => {
  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  const text = "Featured Projects";

  const containerVars = {
    initial: {},
    animate: { transition: { staggerChildren: 0.04 } }
  };

  const letterVars = {
    initial: { opacity: 0, y: 80 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] }
    }
  }; 

  // Data array to make the code cleaner
  const projectData = [
    {
      title: "Google Task-Style To-Do Web App",
      img: "/to_do_task.png",
      desc: "This is a simple and responsive task management app built using React JS. The interface closely resembles Google Tasks, allowing users to add, edit, delete, and star their daily tasks in an intuitive way.",
      github: "https://github.com/AllenDarson/To-do-list-Task",
      live: "https://allendarson.github.io/To-do-list-Task/"
    },

    {
      title: "KickEdge – Retro Football Jersey Landing Page",
      img: "/Football_landing_page.png",
      desc: "A modern, responsive landing page built using React + Vite, featuring a clean UI, product sections, and smooth animations. This project is designed as a showcase landing page for a football jersey brand called KickEdge.",
      github: "https://github.com/AllenDarson/football_jersey_landing_page",
      live: "https://football-jersey-landing-page.onrender.com"
    },
    {
      title: "Personal Portfolio",
      img: "/portfolio.png",
      desc: "A clean portfolio built with React.js, CSS and React Bootstrap to showcase my work and skills.",
      github: "https://github.com/AllenDarson/Portfolio",
      live: "https://allen-darson-portfolio.onrender.com"
    },
    {
      title: "Powerhouse Fitness (E-commerce)",
      img: "/gym_kart.png",
      desc: "Engineered a secure, full-stack e-commerce solution (Django/SQL) for gym products, featuring role-based access control and CRUD management.",
      github: "https://github.com/AllenDarson/ecommerce_django",
      live: "https://github.com/AllenDarson/ecommerce_django"
    },

    {
      title: "Salary Management System (IBM)",
      img: "/Sql.jpg",
      desc: "SQL-based salary system with CRUD operations, payroll analytics, and department-wise data handling.",
      github: "https://github.com/AllenDarson/SQL-Salary-Management-System-",
      live: "https://github.com/AllenDarson/SQL-Salary-Management-System-"
    },


  ];

  return (
    <section id="projects" className="py-5 ad-projects-section">
      <Container >
        <div className="ad-about-wrapper">
          <div style={{ overflow: 'hidden', padding: '15px 0' }}>
            <motion.h2
              className="ad-projects-section-title fw-bold display-4 text-center"
              variants={containerVars}
              initial="initial"
              whileInView="animate"
              viewport={{ once: false, amount: 0.4 }}
              style={{ display: 'flex', justifyContent: 'center', color: 'rgb(13, 202, 240)', margin: 0, whiteSpace: 'nowrap' }}
            >
              {text.split("").map((char, index) => (
                <motion.span key={index} variants={letterVars} style={{ display: 'inline-block' }}>
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.h2>
          </div>
          <div className="ad-underline mx-auto mb-5"></div>

          {/* --- CAROUSEL START --- */}
          <div className="ad-project-carousel-container">
            <Swiper
              modules={[Navigation, Pagination, EffectCoverflow]}
              effect="coverflow"
              centeredSlides
              grabCursor
              speed={700}
              coverflowEffect={{ rotate: 32, depth: 180, stretch: 0, modifier: 1, slideShadows: false }}
              spaceBetween={30}
              initialSlide={1}
              slidesPerGroup={1}     /* Moves 1 project at a time */
              rewind
              navigation={{
                nextEl: '.ad-video-next',
                prevEl: '.ad-video-prev',
              }}
              pagination={{
                el: '.ad-video-pagination',
                clickable: true,
                bulletClass: 'swiper-pagination-bullet',
                bulletActiveClass: 'swiper-pagination-bullet-active',
              }}
              breakpoints={{
                // Responsive breakpoints
                320: { slidesPerView: 1.15 },
                768: { slidesPerView: 1.8 },
                1024: { slidesPerView: 2.3 },
              }}
              className="mySwiper"
            >
              {projectData.map((item, index) => (
                <SwiperSlide key={index}>
                  <Card className="ad-project-card shadow-sm h-100 w-100">
                    <Card.Img variant="top" src={item.img} alt={item.title} />
                    <Card.Body className="d-flex flex-column">
                      <Card.Title as="h4">{item.title}</Card.Title>
                      <Card.Text>{item.desc}</Card.Text>

                      <div className="text-center mt-auto ad-custom-button-group">
                        <a href={item.github} target="_blank" rel="noopener noreferrer" className="ad-animated-button ad-github-btn">
                          <div className="ad-svg-wrapper-1">
                            <div className="ad-svg-wrapper">
                              <FaGithub size={18} className="ad-icon" />
                            </div>
                          </div>
                          <span>GitHub</span>
                        </a>

                        <a href={item.live} target="_blank" rel="noopener noreferrer" className="ad-animated-button ad-demo-btn">
                          <div className="ad-svg-wrapper-1">
                            <div className="ad-svg-wrapper">
                              <FaExternalLinkAlt size={18} className="ad-icon" />
                            </div>
                          </div>
                          <span>Live Demo</span>
                        </a>
                      </div>
                    </Card.Body>
                  </Card>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Video-Style Navigation Controls */}
            <div className="ad-video-controls-wrapper">
              <div className="ad-video-prev"><FaChevronLeft /></div>
              <div className="ad-video-pagination"></div>
              <div className="ad-video-next"><FaChevronRight /></div>
            </div>
          </div>
          {/* --- CAROUSEL END --- */}

          

          <div className="text-center mt-5">
            <a
              href="https://github.com/AllenDarson/Allen_Darson_Portfolio"
              className="ad-githubs-btn"
              target="_blank"
              rel="noreferrer"
            >
              <span className="ad-shimmer"></span>
              <span className="ad-liquid"></span>
              <span className="ad-btn-content">
                <span className="ad-icon-float">🔍</span>
                <span className="ad-btn-text">Explore My Full Lab on GitHub</span>
              </span>
            </a>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default Projects;