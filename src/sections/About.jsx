import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import './About.css'

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-top">
        <span className="section-label">
           <span/> WHO WE ARE
           </span>
        <span className="about-index">01 / ABOUT NDORS</span>
      </div>

      <div className="about-layout">
        <div className="about-heading">
          <h2>
            IF MUD AIN&apos;T
            <span>FLYING,</span>
            YOU AIN&apos;T
            <span>TRYING!</span>
          </h2>
        </div>

        <div className="about-description">
          <h3 className="about-intro">
            FROM SPARKS IN THE WORKSHOP TO DUST ON THE TRACK
          </h3>

          <p>
            Team NDORS (NIT Durgapur Off-Road Sports) is the official off-road motorsports team of NIT Durgapur, driven by a passion for automotive engineering and the thrill of building something from the ground up.
            We design ! We analyse ! manufacture and test our very own All Terrain Vehicle (ATV), bringing together students from different engineering disciplines to transform concepts into a competition ready vehicle.
            From developing the rollcage and suspension to working on the powertrain, transmission, steering and brakes.
          </p>

          <p>
            But our journey doesn't end in the workshop. We take our engineering to the competitive arena through BAJA SAEINDIA. One of India's premier collegiate engineering design competitions.
            BAJA SAEINDIA is a national-level collegiate engineering design competition organised by SAEINDIA, where student teams conceptualise, design, fabricate and compete with their own All Terrain Vehicles.
          </p>

          <Link to="/teams" className="about-link">
            GET TO KNOW OUR TEAM
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </div>

      <div className="about-bottom">
        <span>DESIGN</span>
        <span className="about-cross">×</span>
        <span>ENGINEER</span>
        <span className="about-cross">×</span>
        <span>BUILD</span>
        <span className="about-cross">×</span>
        <span>RACE</span>
      </div>
    </section>
  )
}

export default About