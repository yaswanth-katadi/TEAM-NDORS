
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

import {
  FaFacebookF as Facebook,
  FaInstagram as Instagram,
  FaLinkedinIn as Linkedin,
  FaYoutube as Youtube,
} from 'react-icons/fa'

import logo from '../../assets/images/ndors-logo-optimized.png'
import './Footer.css'

const socialLinks = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/team_ndors_racing?cplk=MWZ5ZHN5ejc2Nmlwbg==',
    Icon: Instagram,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/team-ndors/',
    Icon: Linkedin,
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com/@teamndorsracingnitdurgapur2285?si=JM2zkpf4Ai9PIAaG',
    Icon: Youtube,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1CFg9HJPY1/',
    Icon: Facebook,
  },
]

const navigationLinks = [
  { label: 'HOME', to: '/' },
  { label: 'TEAMS', to: '/teams' },
  { label: 'DOMAINS', to: '/domains' },
  { label: 'ACHIEVEMENTS', to: '/achievements' },
  { label: 'ALUMNI', to: '/alumni' },
]

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">

      <div className="footer-main">

        {/* BRAND & SOCIALS */}
        <div className="footer-brand">

          <Link to="/" className="footer-logo-link" aria-label="NDORS Home">
            <img
              src={logo}
              alt="NDORS Racing"
              className="footer-logo"
            />
          </Link>

          <div className="footer-socials">

            <span className="footer-heading">
              FOLLOW US
            </span>

            <div className="footer-social-links">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit NDORS on ${label}`}
                  title={label}
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>

          </div>

        </div>

        {/* NAVIGATION */}
        <nav className="footer-navigation" aria-label="Footer navigation">

          <span className="footer-heading">
            EXPLORE
          </span>

          {navigationLinks.map(({ label, to }) => (
            <Link key={label} to={to}>
              {label}
            </Link>
          ))}

        </nav>

        {/* LOCATION */}
        <div className="footer-contact">

          <span className="footer-heading">
            FIND US
          </span>

          <p>
            National Institute of
            <br />
            Technology Durgapur
            <br />
            West Bengal, India
          </p>

          <a
            href="https://nitdgp.ac.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-location"
          >
            NIT DURGAPUR
            <ArrowUpRight size={15} />
          </a>

        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">

        <p className="footer-credit">
          Made with <span className="footer-heart">♥</span> by SAE WEBDEV Team @ {currentYear} Team NDORS. All rights reserved.
        </p>

       

      </div>

    </footer>
  )
}

export default Footer
