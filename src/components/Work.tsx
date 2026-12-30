import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const projects = [
  {
    title: "NMC Portal",
    category: "National Medical Commission",
    tools: "Laravel, MySQL, REST APIs",
    image: "/images/nmc.svg",
    link: "",
  },
  {
    title: "GUDM Citizen Services",
    category: "Urban Local Body Services Platform",
    tools: ".NET, Next.js, GraphQL, PostgreSQL",
    image: "/images/gudm.svg",
    link: "",
  },
  {
    title: "GSTD Portal",
    category: "Electricity Duty Registration",
    tools: "Laravel, Next.js, React",
    image: "/images/gstd.svg",
    link: "",
  },
  {
    title: "Aaple Sarkar v2",
    category: "Citizen Services Portal",
    tools: "CakePHP, Role-Based Access, Security Middleware",
    image: "/images/aaplesarkar.svg",
    link: "",
  },
  {
    title: "Wallet Application",
    category: "Fintech & Payments Platform",
    tools: "Laravel, PHP, Stripe, Plaid, Flutter, MySQL",
    image: "/images/wallet.svg",
    link: "",
  },
  {
    title: "Glamour Dating",
    category: "Dating Platform with Map Integration",
    tools: "Laravel, PHP, MySQL, Maps API, Subscriptions",
    image: "/images/glamour.svg",
    link: "",
  },
  {
    title: "Barbados Parliament",
    category: "Law Management System",
    tools: "PHP, MySQL, Bootstrap, JavaScript",
    image: "/images/parliament.svg",
    link: "",
  },
  {
    title: "Pendio",
    category: "Geo-targeted Campaign Platform",
    tools: "PHP API, React JS, MySQL",
    image: "/images/pendio.svg",
    link: "",
  },
  {
    title: "E-Commerce Package",
    category: "Reusable Laravel Package",
    tools: "PHP API, React JS, MySQL, Laravel Package",
    image: "/images/ecommerce.svg",
    link: "",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        link={project.link}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
