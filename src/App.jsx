import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Register from './pages/Register';
import FavoriteGenres from './pages/FavoriteGenres';
import Home from './pages/Home';
import SongDetail from './pages/SongDetail';
import Chat from './pages/Chat';
import Events from './pages/Events';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/favorite-genres" element={<FavoriteGenres />} />
        <Route path="/home" element={<Home />} />
        <Route path="/song-detail" element={<SongDetail />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/events" element={<Events />} />
      </Routes>
    </Router>
  );
}

export default App;
