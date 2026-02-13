import {useState, useEffect} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'

import Loader from '../Loader'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

function Home(props) {
  const {history} = props

  const [featuredStatus, setFeaturedStatus] = useState(
    apiStatusConstants.initial,
  )
  const [categoriesStatus, setCategoriesStatus] = useState(
    apiStatusConstants.initial,
  )
  const [newReleasesStatus, setNewReleasesStatus] = useState(
    apiStatusConstants.initial,
  )

  const [featured, setFeatured] = useState([])
  const [categories, setCategories] = useState([])
  const [newReleases, setNewReleases] = useState([])

  const fetchFeatured = async token => {
    setFeaturedStatus(apiStatusConstants.inProgress)
    try {
      const response = await fetch(
        'https://apis2.ccbp.in/spotify-clone/featured-playlists',
        {headers: {Authorization: `Bearer ${token}`}},
      )
      if (response.ok) {
        const data = await response.json()
        setFeatured(data.playlists.items)
        setFeaturedStatus(apiStatusConstants.success)
      } else {
        setFeaturedStatus(apiStatusConstants.failure)
      }
    } catch (error) {
      setFeaturedStatus(apiStatusConstants.failure)
    }
  }

  const fetchCategories = async token => {
    setCategoriesStatus(apiStatusConstants.inProgress)
    try {
      const response = await fetch(
        'https://apis2.ccbp.in/spotify-clone/categories',
        {headers: {Authorization: `Bearer ${token}`}},
      )
      if (response.ok) {
        const data = await response.json()
        setCategories(data.categories.items)
        setCategoriesStatus(apiStatusConstants.success)
      } else {
        setCategoriesStatus(apiStatusConstants.failure)
      }
    } catch (error) {
      setCategoriesStatus(apiStatusConstants.failure)
    }
  }

  const fetchNewReleases = async token => {
    setNewReleasesStatus(apiStatusConstants.inProgress)
    try {
      const response = await fetch(
        'https://apis2.ccbp.in/spotify-clone/new-releases',
        {headers: {Authorization: `Bearer ${token}`}},
      )
      if (response.ok) {
        const data = await response.json()
        setNewReleases(data.albums.items)
        setNewReleasesStatus(apiStatusConstants.success)
      } else {
        setNewReleasesStatus(apiStatusConstants.failure)
      }
    } catch (error) {
      setNewReleasesStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    const token = Cookies.get('jwt_token')
    if (!token) {
      history.replace('/login')
      return
    }
    fetchFeatured(token)
    fetchCategories(token)
    fetchNewReleases(token)
  }, [history])

  const onLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  const renderFeaturedFailureView = () => (
    <div className="failure-view" data-testid="featured-failure">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <p>Something went wrong. Please try again</p>
      <button
        type="button"
        className="retry-btn"
        onClick={() => {
          const token = Cookies.get('jwt_token')
          if (token) fetchFeatured(token)
        }}
      >
        Try again
      </button>
    </div>
  )

  const renderCategoriesFailureView = () => (
    <div className="failure-view" data-testid="categories-failure">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <p>Something went wrong. Please try again</p>
      <button
        type="button"
        className="retry-btn"
        onClick={() => {
          const token = Cookies.get('jwt_token')
          if (token) fetchCategories(token)
        }}
      >
        Try again
      </button>
    </div>
  )

  const renderNewReleasesFailureView = () => (
    <div className="failure-view" data-testid="newreleases-failure">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
      />
      <p>Something went wrong. Please try again</p>
      <button
        type="button"
        className="retry-btn"
        onClick={() => {
          const token = Cookies.get('jwt_token')
          if (token) fetchNewReleases(token)
        }}
      >
        Try again
      </button>
    </div>
  )

  const renderFeaturedSection = () => {
    switch (featuredStatus) {
      case apiStatusConstants.inProgress:
        return (
          <div className="loader-container">
            <Loader />
          </div>
        )
      case apiStatusConstants.success:
        return (
          <ul className="list-container">
            {featured.map(item => (
              <li key={item.id}>
                <Link to={`/playlist/${item.id}`}>
                  <img src={item.images[0].url} alt="featured playlist" />
                  <p>{item.name}</p>
                </Link>
              </li>
            ))}
          </ul>
        )
      case apiStatusConstants.failure:
        return renderFeaturedFailureView()
      default:
        return null
    }
  }

  const renderCategoriesSection = () => {
    switch (categoriesStatus) {
      case apiStatusConstants.inProgress:
        return (
          <div className="loader-container">
            <Loader />
          </div>
        )
      case apiStatusConstants.success:
        return (
          <ul className="list-container">
            {categories.map(item => (
              <li key={item.id}>
                <Link to={`/category/${item.id}/playlists`}>
                  <img src={item.icons[0].url} alt="category" />
                  <p>{item.name}</p>
                </Link>
              </li>
            ))}
          </ul>
        )
      case apiStatusConstants.failure:
        return renderCategoriesFailureView()
      default:
        return null
    }
  }

  const renderNewReleasesSection = () => {
    switch (newReleasesStatus) {
      case apiStatusConstants.inProgress:
        return (
          <div className="loader-container">
            <Loader />
          </div>
        )
      case apiStatusConstants.success:
        return (
          <ul className="list-container">
            {newReleases.map(item => (
              <li key={item.id}>
                <Link to={`/album/${item.id}`}>
                  <img src={item.images[0].url} alt="new release album" />
                  <p>{item.name}</p>
                </Link>
              </li>
            ))}
          </ul>
        )
      case apiStatusConstants.failure:
        return renderNewReleasesFailureView()
      default:
        return null
    }
  }

  return (
    <div className="home-container">
      <aside className="sidebar">
        <Link to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/spotify-logo-img.png"
            alt="website logo"
          />
        </Link>
        <button type="button" className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </aside>

      <main className="main-content">
        <h1>Editors Picks</h1>
        {renderFeaturedSection()}

        <h1>Genres & Moods</h1>
        {renderCategoriesSection()}

        <h1>New Releases</h1>
        {renderNewReleasesSection()}
      </main>
    </div>
  )
}

export default Home
