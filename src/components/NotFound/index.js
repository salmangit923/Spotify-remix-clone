// src/components/NotFound/index.js

// src/components/NotFound/index.js
import {Link} from 'react-router-dom'
import './index.css'

function NotFound() {
  return (
    <div className="not-found-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/ebuddy-not-found-img.png"
        alt="page not found"
        className="not-found-img"
      />
      <h1 className="not-found-heading">Page Not Found</h1>
      <p className="not-found-description">
        We are sorry, the page you requested could not be found.
      </p>

      <Link to="/" className="link">
        <button type="button" className="home-page-btn">
          Home Page
        </button>
      </Link>
    </div>
  )
}

export default NotFound

/*
import {Link} from 'react-router-dom'

function NotFound() {
  return (
    <div className="not-found">
      <h1>Page Not Found</h1>
      <img
        src="https://assets.ccbp.in/frontend/react-js/ebuddy-not-found-img.png"
        alt="page not found"
      />

      <Link to="/">
        <button type="button">Home Page</button>
      </Link>
    </div>
  )
}

export default NotFound
*/
