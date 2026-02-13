import {useState, useEffect} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'

import Loader from '../Loader'
import './index.css'

function PlaylistDetails(props) {
  const {match, history} = props
  const {id: playlistId} = match.params

  const [playlist, setPlaylist] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTrackUrl, setActiveTrackUrl] = useState('') // FIX: State for playing song

  useEffect(() => {
    const token = Cookies.get('jwt_token')
    if (!token) {
      history.replace('/login')
      return
    }

    async function fetchPlaylist() {
      setLoading(true)
      try {
        const res = await fetch(
          `https://apis2.ccbp.in/spotify-clone/playlists-details/${playlistId}`,
          {headers: {Authorization: `Bearer ${token}`}},
        )
        if (res.ok) {
          const data = await res.json()
          setPlaylist(data)
          setLoading(false)
        }
      } catch (err) {
        console.error(err)
      }
    }

    fetchPlaylist()
  }, [playlistId, history])

  const onLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  // FIX: Loader with data-testid
  if (loading) {
    return (
      <div className="bg-container">
        <aside className="sidebar">
          <Link to="/">
            <img
              src="https://assets.ccbp.in/frontend/react-js/spotify-logo-img.png"
              alt="website logo"
            />
          </Link>
        </aside>
        <div data-testid="loader" className="loader-container">
          <Loader />
        </div>
      </div>
    )
  }

  const tracks =
    playlist.tracks && playlist.tracks.items ? playlist.tracks.items : []

  return (
    <div className="playlist-details-container">
      <aside className="sidebar">
        <Link to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/spotify-logo-img.png"
            alt="website logo"
          />
        </Link>
        <button type="button" onClick={onLogout}>
          Logout
        </button>
      </aside>

      <div className="playlist-content">
        <button
          type="button"
          className="back-btn"
          onClick={() => history.goBack()}
        >
          Back
        </button>

        <div className="playlist-header">
          <img
            src={playlist.images[0].url}
            alt="playlist"
            className="playlist-img"
          />
          <div className="playlist-info">
            <p className="playlist-type">Playlist</p>
            <h1>{playlist.name}</h1>
            {playlist.description && <p>{playlist.description}</p>}
          </div>
        </div>

        <ul className="tracks-list-container">
          <li className="list-header">
            <p className="header-item">Track</p>
            <p className="header-item">Album</p>
            <p className="header-item">Time</p>
            <p className="header-item">Artist</p>
            <p className="header-item">Added</p>
          </li>

          {tracks.map(item => (
            <li
              key={item.track.id}
              className="track-item"
              // FIX: Click handler to play the song
              onClick={() => setActiveTrackUrl(item.track.preview_url)}
            >
              <div className="track-name-column">
                <p>{item.track.name}</p>
              </div>
              <p>{item.track.album ? item.track.album.name : ''}</p>
              <p>
                {Math.floor(item.track.duration_ms / 60000)}:
                {String(
                  Math.floor((item.track.duration_ms % 60000) / 1000),
                ).padStart(2, '0')}
              </p>
              <p>{item.track.artists.map(a => a.name).join(', ')}</p>
              <p>
                {item.added_at
                  ? new Date(item.added_at).toLocaleDateString()
                  : ''}
              </p>
            </li>
          ))}
        </ul>

        {/* FIX: The Single Audio Player at the bottom for Test Case 80 */}
        {activeTrackUrl && (
          <div className="audio-player-wrapper">
            <audio
              src={activeTrackUrl}
              controls
              autoPlay
              className="audio-player"
            >
              <track kind="captions" />
            </audio>
          </div>
        )}
      </div>
    </div>
  )
}

export default PlaylistDetails
