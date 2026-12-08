
import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import MovieDetails from './pages/MovieDetails'
import Actors from './pages/Actors'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movie/:id" element={<MovieDetails />} />
      <Route path="/actors" element={<Actors />} />
    </Routes>
  )
}

export default App
