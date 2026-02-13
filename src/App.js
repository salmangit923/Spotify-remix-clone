// src/App.js

import {Switch, Route} from 'react-router-dom'

import Login from './components/Login'
import Home from './components/Home'
import PlaylistDetails from './components/PlaylistDetails'
import CategoryPlaylists from './components/CategoryPlaylists'
import AlbumDetails from './components/AlbumDetails'
import NotFound from './components/NotFound'

import ProtectedRoute from './routes/ProtectedRoute'

const App = () => (
  <Switch>
    <Route path="/login" component={Login} />
    <ProtectedRoute path="/" exact component={Home} />
    <ProtectedRoute path="/playlist/:id" component={PlaylistDetails} />
    <ProtectedRoute
      path="/category/:id/playlists"
      component={CategoryPlaylists}
    />
    <ProtectedRoute path="/album/:id" component={AlbumDetails} />
    <Route component={NotFound} />
  </Switch>
)

export default App
