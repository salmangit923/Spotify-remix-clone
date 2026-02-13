import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {AiFillHome} from 'react-icons/ai'
import {FiSearch} from 'react-icons/fi'
import './index.css'

function Sidebar(props) {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    props.history.replace('/login')
  }

  return (
    <nav className="sidebar-container">
      <div className="logo-container">
        <Link to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/spotify-logo-img.png"
            alt="website logo"
            className="sidebar-website-logo"
          />
        </Link>
      </div>

      <ul className="nav-items-list">
        <li className="nav-item">
          <Link to="/" className="nav-link">
            <AiFillHome className="nav-icon" />
            <p className="nav-text">Home</p>
          </Link>
        </li>
        <li className="nav-item">
          {/* Note: If you have a search route, change to to="/search" */}
          <Link to="/" className="nav-link">
            <FiSearch className="nav-icon" />
            <p className="nav-text">Search</p>
          </Link>
        </li>
      </ul>

      <button
        type="button"
        className="sidebar-logout-btn"
        onClick={onClickLogout}
      >
        Logout
      </button>
    </nav>
  )
}

export default withRouter(Sidebar)

/*

import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'

function Sidebar(props) {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    props.history.replace('/login')
  }

  return (
    <nav className="sidebar">
      <Link to="/">
        <img
          src="https://assets.ccbp.in/frontend/react-js/spotify-remix-home-logo.png"
          alt="website logo"
          className="website-logo"
        />
      </Link>

      <ul className="nav-items">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/">Search</Link>
        </li>
      </ul>

      <button type="button" onClick={onClickLogout}>
        Logout
      </button>
    </nav>
  )
}

export default Sidebar
*/
