import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'

function AlbumDetails(props) {
  const {match, history} = props
  const {id: albumId} = match.params

  const [albumDetails, setAlbumDetails] = useState({})
  const [tracks, setTracks] = useState([])

  useEffect(() => {
    const token = Cookies.get('jwt_token')
    if (!token) {
      history.replace('/login')
      return
    }

    async function fetchAlbum() {
      const res = await fetch(
        `https://apis2.ccbp.in/spotify-clone/album-details/${albumId}`,
        {headers: {Authorization: `Bearer ${token}`}},
      )

      if (res.ok) {
        const data = await res.json()
        setAlbumDetails({name: data.name, imageUrl: data.images[0].url})
        setTracks(
          data.tracks.items.map(t => ({
            id: t.id,
            name: t.name,
            artist: t.artists[0].name,
            durationMs: t.duration_ms,
            previewUrl: t.preview_url,
          })),
        )
      }
    }

    fetchAlbum()
  }, [albumId, history])

  const goBack = () => history.goBack()

  return (
    <div className="album-details-route-container">
      <button type="button" className="back-btn" onClick={goBack}>
        &larr; Back
      </button>

      <div className="album-header-container">
        <img
          src={albumDetails.imageUrl}
          alt="album"
          className="album-main-img"
        />
        <div className="album-info-text">
          <p className="album-label">ALBUM</p>
          <h1 className="album-title">{albumDetails.name}</h1>
        </div>
      </div>

      <div className="tracks-table-container">
        <div className="table-header-row">
          <p className="column-label track-name-col">Track</p>
          <p className="column-label time-col">Time</p>
          <p className="column-label artist-col">Artist</p>
        </div>
        <hr className="separator" />
        <ul className="tracks-list">
          {tracks.map(track => (
            <li key={track.id} className="track-item">
              <div className="track-name-col">
                <p className="track-name">{track.name}</p>
              </div>
              <p className="time-col">
                {Math.floor(track.durationMs / 60000)}:
                {String(Math.floor((track.durationMs % 60000) / 1000)).padStart(
                  2,
                  '0',
                )}
              </p>
              <p className="artist-col">{track.artist}</p>
              {track.previewUrl && (
                <audio controls className="custom-audio">
                  <source src={track.previewUrl} />
                  {/* ADD THIS LINE BELOW */}
                  <track kind="captions" />
                </audio>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default AlbumDetails

/*

import {useState, useEffect} from 'react'
import Cookies from 'js-cookie'

function AlbumDetails(props) {
  const {match, history} = props
  const {id: albumId} = match.params

  const [albumDetails, setAlbumDetails] = useState({})
  const [tracks, setTracks] = useState([])

  useEffect(() => {
    const token = Cookies.get('jwt_token')
    if (!token) {
      history.replace('/login')
      return
    }

    async function fetchAlbum() {
      const res = await fetch(
        `https://apis2.ccbp.in/spotify-clone/album-details/${albumId}`,
        {headers: {Authorization: `Bearer ${token}`}},
      )

      if (res.ok) {
        const data = await res.json()
        setAlbumDetails({name: data.name, imageUrl: data.images[0].url})
        setTracks(
          data.tracks.items.map(t => ({
            id: t.id,
            name: t.name,
            artist: t.artists[0].name,
            durationMs: t.duration_ms,
            previewUrl: t.preview_url,
          })),
        )
      }
    }

    fetchAlbum()
  }, [albumId, history])

  const goBack = () => history.goBack()

  return (
    <div>
      <button type="button" onClick={goBack}>
        Back
      </button>

      <div>
        <img src={albumDetails.imageUrl} alt="album" />
        <h1>{albumDetails.name}</h1>
      </div>

      <ul>
        <li>
          <p>Track</p>
          <p>Time</p>
          <p>Artist</p>
        </li>
        {tracks.map(track => (
          <li key={track.id}>
            <p>{track.name}</p>
            <p>
              {Math.floor(track.durationMs / 60000)}:
              {String(Math.floor((track.durationMs % 60000) / 1000)).padStart(
                2,
                '0',
              )}
            </p>
            <p>{track.artist}</p>
            {track.previewUrl && (
              <audio controls>
                <source src={track.previewUrl} />
                <track kind="captions" />
              </audio>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default AlbumDetails
*/
