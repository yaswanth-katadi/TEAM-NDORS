import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import "./Achievements.css";
import "../styles/ndors-buttons.css";

// =============================================
// IMAGE IMPORTS
// =============================================

import vehicle2027 from "../assets/images/vehicles/vehicle-1.jpg";
import vehicle2021 from "../assets/images/vehicles/vehicle-2.jpg";

import img1 from "../assets/images/achievement/img1.jpeg";
import img2 from "../assets/images/achievement/img2.jpeg";
import img3 from "../assets/images/achievement/img3.jpeg";
import img4 from "../assets/images/achievement/img4.jpeg";
import img5 from "../assets/images/achievement/img5.jpeg";
import img6 from "../assets/images/achievement/img6.jpeg";
import img7 from "../assets/images/achievement/img7.jpeg";
import img8 from "../assets/images/achievement/img8.jpeg";
import img9 from "../assets/images/achievement/img9.jpeg";
import img10 from "../assets/images/achievement/img10.jpeg";
import img11 from "../assets/images/achievement/img11.jpeg";
import img12 from "../assets/images/achievement/img12.jpeg";
import img13 from "../assets/images/achievement/img13.jpeg";
import img14 from "../assets/images/achievement/img14.jpeg";

// =============================================
// ACHIEVEMENTS DATA
// =============================================

const achievements = [
  {
    id: "2027",
    rank: "03",
    category: "VIRTUAL RANK",
    competition: "mBAJA",
    year: "2027",
    image: vehicle2027,
    description:
      "A result driven by engineering, teamwork and countless hours of preparation.",
  },
  {
    id: "2021",
    rank: "37",
    category: "OVERALL RANK",
    competition: "mBAJA",
    year: "2021",
    image: vehicle2021,
    description:
      "A milestone in the team's journey through design, fabrication and competition.",
  },
];

// =============================================
// VISUAL ARCHIVE DATA
// =============================================

const galleryImages = [
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
  img7,
  img8,
  img9,
  img10,
  img11,
  img12,
  img13,
  img14,
];

// =============================================
// ACHIEVEMENTS COMPONENT
// =============================================

function Achievements() {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [galleryPaused, setGalleryPaused] = useState(false);
  const [cardStep, setCardStep] = useState(600);

  const galleryRef = useRef(null);
  const touchStartX = useRef(0);
  const wheelLock = useRef(false);
  const wheelTimeout = useRef(null);

  // ===========================================
  // RESPONSIVE CAROUSEL MEASUREMENT
  // ===========================================

  useEffect(() => {
    const updateCardStep = () => {
      const carousel = galleryRef.current;

      if (!carousel) return;

      const card = carousel.querySelector(".ach-gallery-card");
      const track = carousel.querySelector(".ach-gallery-track");

      if (!card || !track) return;

      const cardWidth = card.getBoundingClientRect().width;
      const gap =
        parseFloat(window.getComputedStyle(track).columnGap) || 0;

      setCardStep(cardWidth + gap);
    };

    updateCardStep();

    const observer = new ResizeObserver(updateCardStep);

    if (galleryRef.current) {
      observer.observe(galleryRef.current);
    }

    window.addEventListener("resize", updateCardStep);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateCardStep);
    };
  }, []);

  // ===========================================
  // NEXT / PREVIOUS NAVIGATION
  // ===========================================

  const moveGallery = (direction) => {
    setGalleryIndex((current) => {
      return (
        (current + direction + galleryImages.length) %
        galleryImages.length
      );
    });
  };

  // ===========================================
  // AUTOPLAY
  // ===========================================

  useEffect(() => {
    if (galleryPaused || galleryImages.length <= 1) return;

    const interval = window.setInterval(() => {
      setGalleryIndex((current) => {
        return (current + 1) % galleryImages.length;
      });
    }, 4500);

    return () => window.clearInterval(interval);
  }, [galleryPaused]);

  // ===========================================
  // MOUSE WHEEL / TRACKPAD NAVIGATION
  // ===========================================

  const handleWheel = (event) => {
    const direction =
      Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.deltaY;

    if (Math.abs(direction) < 8) return;

    event.preventDefault();

    if (wheelLock.current) return;

    wheelLock.current = true;
    setGalleryPaused(true);

    moveGallery(direction > 0 ? 1 : -1);

    window.clearTimeout(wheelTimeout.current);

    wheelTimeout.current = window.setTimeout(() => {
      wheelLock.current = false;
      setGalleryPaused(false);
    }, 700);
  };

  // ===========================================
  // TOUCH / SWIPE SUPPORT
  // ===========================================

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
    setGalleryPaused(true);
  };

  const handleTouchEnd = (event) => {
    const touchEndX = event.changedTouches[0].clientX;
    const difference = touchStartX.current - touchEndX;

    if (Math.abs(difference) > 45) {
      moveGallery(difference > 0 ? 1 : -1);
    }

    setGalleryPaused(false);
  };

  // ===========================================
  // CALCULATE IMAGE POSITION
  // ===========================================

  const getRelativePosition = (index) => {
    const total = galleryImages.length;

    let offset = index - galleryIndex;

    if (offset > total / 2) {
      offset -= total;
    }

    if (offset < -total / 2) {
      offset += total;
    }

    return offset;
  };

  // ===========================================
  // CLEANUP
  // ===========================================

  useEffect(() => {
    return () => {
      window.clearTimeout(wheelTimeout.current);
    };
  }, []);

  // ===========================================
  // RENDER
  // ===========================================

  return (
    <main className="achievements-page">

      {/* HERO SECTION */}

      <section className="ach-hero">
        <div className="ach-hero-content">

          <span className="ach-eyebrow">
            OUR JOURNEY / OUR ACHIEVEMENTS
          </span>

          <h1 className="ach-hero-title">
            ENGINEERED TO <span>EXPLORE.</span>
            <br />
            BUILT TO <span>CONQUER.</span>
          </h1>

          <p className="ach-hero-description">
            Every competition tells a story. Every machine carries
            the effort, ideas and determination of the people
            behind it.
          </p>

          <a
            href="#ach-results"
            className="ach-scroll-link ndors-shared-button primary"
          >
            <span>EXPLORE OUR JOURNEY</span>
            <ArrowDown size={16} />
          </a>

        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="ach-intro">

        <div className="ach-intro-label">
          <span>THE JOURNEY</span>
        </div>

        <div className="ach-intro-content">

          <h2>
            MORE THAN
            <br />
            <span>JUST RESULTS.</span>
          </h2>

          <p>
            Behind every rank is a journey of design, testing,
            fabrication and teamwork. Our achievements represent
            the dedication of every member who has contributed
            to Team NDORS.
          </p>

        </div>
      </section>

      {/* ACHIEVEMENT RECORDS */}

      <section
        className="ach-results-section"
        id="ach-results"
      >

        <div className="ach-section-heading">

          <div>
            <span className="ach-section-kicker">
              ON THE RECORD
            </span>

            <h2>
              BUILT THROUGH
              <span> PERFORMANCE.</span>
            </h2>
          </div>

          <p>
            Milestones that mark our progress on the
            competition stage.
          </p>

        </div>

        <div className="ach-results-grid">

          {achievements.map((item) => (
            <article
              className="ach-result-card"
              key={item.id}
            >

              <div className="ach-result-image">

                <img
                  src={item.image}
                  alt={`Team NDORS ${item.competition} ${item.year}`}
                  loading="lazy"
                  decoding="async"
                />

              </div>

              <div className="ach-result-content">

                <div className="ach-result-meta">
                  <span>{item.competition}</span>
                  <span>{item.year}</span>
                </div>

                <div className="ach-result-rank">

                  <span className="ach-result-rank-number">
                    {item.rank}
                  </span>

                  <div className="ach-result-rank-info">
                    <span className="ach-result-category">
                      {item.category}
                    </span>

                    <h3>{item.competition}</h3>
                  </div>

                </div>

                <p>{item.description}</p>

                <div className="ach-result-bottom">
                  <span>TEAM NDORS</span>
                  <span>INDIA</span>
                </div>

              </div>

            </article>
          ))}

        </div>
      </section>

      {/* VISUAL ARCHIVE */}

      <section
        className="ach-gallery-section"
        id="gallery"
      >

        <div className="ach-gallery-heading">

          <div>

            <span className="ach-gallery-kicker">
              VISUAL ARCHIVE
            </span>

            <h2>
              MOMENTS THAT
              <span> MOVE US.</span>
            </h2>

            <p>
              A visual journey through our competitions,
              machines and the people behind them.
            </p>

          </div>

          <span className="ach-gallery-side-label">
            VISUAL ARCHIVE / NDORS
          </span>

        </div>

        {/* DEPTH CAROUSEL */}

        <div
          className="ach-gallery-carousel"
          ref={galleryRef}
          onMouseEnter={() => setGalleryPaused(true)}
          onMouseLeave={() => setGalleryPaused(false)}
          onWheel={handleWheel}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >

          <button
            className="ach-gallery-arrow ach-gallery-prev"
            onClick={() => moveGallery(-1)}
            aria-label="Previous image"
            type="button"
          >
            <ArrowLeft size={21} />
          </button>

          <div className="ach-gallery-viewport">

            <div className="ach-gallery-track">

              {galleryImages.map((image, index) => {

                const offset = getRelativePosition(index);
                const isActive = offset === 0;
                const distance = Math.abs(offset);

                const scale = isActive
                  ? 1
                  : distance === 1
                    ? 0.86
                    : 0.74;

                const opacity = distance > 2
                  ? 0
                  : isActive
                    ? 1
                    : distance === 1
                      ? 0.68
                      : 0.2;

                return (
                  <article
                    className={`ach-gallery-card ${
                      isActive ? "is-active" : ""
                    }`}
                    key={index}
                    style={{
                      transform: `
                        translate(-50%, -50%)
                        translateX(${offset * cardStep * 0.76}px)
                        scale(${scale})
                        rotateY(${offset * -7}deg)
                      `,
                      opacity,
                      zIndex: 10 - distance,
                      pointerEvents:
                        distance > 1 ? "none" : "auto",
                      visibility:
                        distance > 2 ? "hidden" : "visible",
                    }}
                    aria-hidden={!isActive}
                  >

                    <img
                      src={image}
                      alt="Team NDORS competition and workshop moments"
                      draggable="false"
                      loading={distance <= 1 ? "eager" : "lazy"}
                      decoding="async"
                    />

                  </article>
                );
              })}

            </div>

          </div>

          <button
            className="ach-gallery-arrow ach-gallery-next"
            onClick={() => moveGallery(1)}
            aria-label="Next image"
            type="button"
          >
            <ArrowRight size={21} />
          </button>

        </div>

        {/* ARCHIVE DESCRIPTION */}

        <div className="ach-gallery-archive-info">

          <div className="ach-gallery-archive-copy">

            <span className="ach-gallery-archive-kicker">
              BEYOND THE FINISH LINE
            </span>

            <h3>
              BUILT IN THE WORKSHOP.
              <strong> REMEMBERED ON THE TRACK.</strong>
            </h3>

            <p>
              From the first fabrication to the final competition
              run, these moments capture the people, effort and
              engineering behind every achievement.
            </p>

          </div>

          <div className="ach-gallery-archive-mark">
            <span>NDORS</span>
            <span>RACING / ENGINEERING</span>
          </div>

        </div>

        {/* FOOTER */}

        <div className="ach-gallery-footer">

          <span>TEAM NDORS / VISUAL ARCHIVE</span>

          <span>ENGINEERING BEYOND LIMITS</span>

        </div>

      </section>

    </main>
  );
}

export default Achievements;