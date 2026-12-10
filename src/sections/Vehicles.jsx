
import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import './Vehicles.css'

import vehicle2014 from '../assets/images/buggy gallery/NDORS_2014.jpg'
import vehicle2016 from '../assets/images/buggy gallery/NDORS_2016.jpg'
import vehicle2017 from '../assets/images/stories/story-13.jpg'
import vehicle2018 from '../assets/images/buggy gallery/NDORS_2018.jpg'
import vehicle2019 from '../assets/images/buggy gallery/NDORS_2019.jpg'

const vehicles = [
  {
    name: 'NDORS — GENERATION 01',
    year: '2014',
    image: vehicle2014,
    number: '01',
    description: 'The beginning of the NDORS off-road engineering journey. An early chapter in our legacy of designing and building competition vehicles.',
  },
  {
    name: 'NDORS — GENERATION 02',
    year: '2016',
    image: vehicle2016,
    number: '02',
    description: 'Another milestone in our engineering journey, carrying forward the experience and ambition of the team.',
  },
  {
    name: 'NDORS — GENERATION 03',
    year: '2017',
    image: vehicle2017,
    number: '03',
    description: 'A new chapter of engineering, fabrication and continuous improvement in our off-road racing journey.',
  },
  {
    name: 'NDORS — GENERATION 04',
    year: '2018',
    image: vehicle2018,
    number: '04',
    description: 'Another generation of student-built engineering, shaped by design, testing and teamwork.',
  },
  {
    name: 'NDORS — GENERATION 05',
    year: '2019',
    image: vehicle2019,
    number: '05',
    description: 'Continuing the NDORS legacy through hands-on engineering and competitive off-road vehicle development.',
  },
]

function Vehicles() {
  const [active, setActive] = useState(0)

  const vehicle = vehicles[active]
  const total = String(vehicles.length).padStart(2, '0')

  const previous = () => {
    setActive((current) => (current - 1 + vehicles.length) % vehicles.length)
  }

  const next = () => {
    setActive((current) => (current + 1) % vehicles.length)
  }

  return (
    <section className="vehicles-section" id="vehicles">

      {/* SECTION HEADING */}
      <div className="vehicles-heading">
        <div>
          <span className="section-label">
            <span /> ENGINEERED TO CONQUER
          </span>

          <h2>
            BUILT FOR THE
            <span> UNBEATEN.</span>
          </h2>
        </div>

        <p>
          Every machine represents countless hours of
          design, fabrication, testing and teamwork.
          Explore the generations that shaped our journey.
        </p>
      </div>

      {/* VEHICLE SHOWCASE */}
      <div className="vehicle-showcase" key={vehicle.year}>

        <div className="vehicle-image">

          <img
            src={vehicle.image}
            alt={`NDORS off-road buggy — ${vehicle.year}`}
            loading="lazy"
            decoding="async"
          />

          <span className="vehicle-number">
            {vehicle.number}
          </span>

          

        </div>

        {/* VEHICLE INFORMATION */}
        <div className="vehicle-info">

          <span className="vehicle-kicker">
            THE NDORS GARAGE
          </span>

        

          <h3>
            {vehicle.name}
          </h3>

          <p>
            {vehicle.description}
          </p>

          {/* CAROUSEL CONTROLS */}
          <div className="vehicle-controls">

            <button
              type="button"
              onClick={previous}
              aria-label="Previous vehicle"
            >
              <ArrowLeft />
            </button>

            <span>
              {String(active + 1).padStart(2, '0')}
              <i>/</i>
              {total}
            </span>

            <button
              type="button"
              onClick={next}
              aria-label="Next vehicle"
            >
              <ArrowRight />
            </button>

          </div>

        </div>

      </div>

      {/* GENERATION INDICATORS */}
      <div className="vehicle-progress" aria-label="Select vehicle generation">

        {vehicles.map((item, index) => (
          <button
            key={item.year}
            type="button"
            className={active === index ? 'selected' : ''}
            onClick={() => setActive(index)}
            aria-label={`Show ${item.year} generation`}
            aria-current={active === index ? 'true' : undefined}
          />
        ))}

      </div>

      {/* EXPLORE LINK */}
      <a href="#stories" className="vehicles-explore">
        EXPLORE OUR JOURNEY
        <ArrowUpRight size={18} />
      </a>

    </section>
  )
}

export default Vehicles
