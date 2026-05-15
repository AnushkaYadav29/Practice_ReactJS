import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import EvenOdd from './components/EvenOdd'
import Stopwatch from './components/StopWatch'
import JokeApp from './components/JokeApp'
import Login from './components/Login'

const App = () => {
  return (
    
    <BrowserRouter>
    <div>
      <EvenOdd />
      <Stopwatch/>
      <JokeApp/>
      <Login/>
    </div>
      <Routes>
      </Routes>
    </BrowserRouter>
  )
}

export default App