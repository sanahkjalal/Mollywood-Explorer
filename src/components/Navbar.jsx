
import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="molly-navbar">
      <div className="navbar-container">

        <Link className="molly-logo" to="/">
          MOLLYWOOD<span>.</span>
        </Link>

        <div className="navbar-links">

          <Link className="nav-link" to="/">
            Home
          </Link>

          <Link className="nav-link" to="/actors">
            Actors
          </Link>

          <a className="nav-link" href="/#movies">
            Movies
          </a>

        </div>

      </div>
    </nav>
  )
}

export default Navbar
