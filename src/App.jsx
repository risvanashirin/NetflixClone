import React from 'react'
import Home from './pages/Home/Home'
import Login from './pages/Login/Login'
import Player from './pages/Player/Player'
import MovieDetail from './pages/MovieDetail/MovieDetail'
import { Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Watchlist from './pages/Watchlist/Watchlist'

const App = () => {
  return (
    <div>
      <ToastContainer theme='dark'/>

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/player/:id' element={<Player/>}/>
        <Route path='/movie/:id' element={<MovieDetail/>}/>
        <Route path='/watchlist' element={<Watchlist />} />
      </Routes>

    </div>
  )
}

export default App