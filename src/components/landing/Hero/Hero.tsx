import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { asset } from "@/utils/assets";
import "./Hero.css";

import { HERO_SLIDES } from "@/data/heroSlides";

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slide = HERO_SLIDES[currentSlide];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((current) => {
        return (current + 1) % HERO_SLIDES.length;
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">

      <div
        className="hero-background"
        style={{
          backgroundImage: `url("${asset(slide.image)}")`,
        }}
      />

      <div className="hero-overlay" />

      <div className="hero-container">

        <div className="hero-content">

          <div className="hero-badge">
            <span className="hero-badge-dot" />
            {slide.badge}
          </div>

          <h1>
            {slide.title}
          </h1>

          <p>
            {slide.description}
          </p>

          <div className="hero-actions">

            {/* Cotizar por WhatsApp */}
            <a
              href="https://wa.me/51935624189?text=Hola%2C%20quisiera%20solicitar%20una%20cotizaci%C3%B3n."
              target="_blank"
              rel="noopener noreferrer"
              className="hero-button hero-button-primary"
            >
              Cotizar por WhatsApp
            </a>

            {/* Ir a la página de Productos */}
            <Link
              to="/productos"
              className="hero-button hero-button-secondary"
            >
              Ver Catálogo →
            </Link>

          </div>

        </div>

      </div>

      <div className="hero-dots">

        {HERO_SLIDES.map((_, index) => (
          <button
            key={index}
            className={`hero-dot ${
              index === currentSlide ? "active" : ""
            }`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Ir a la diapositiva ${index + 1}`}
          />
        ))}

      </div>

    </section>
  );
}

export default Hero;