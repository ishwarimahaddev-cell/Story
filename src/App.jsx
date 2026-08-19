import React from 'react'
import Movie from './Movie'
import './App.css'
import About from './About'
import { Route,Routes } from 'react-router-dom'
const App = () => {
  return (
    <div>
      <Routes>
          <Route path='/'element={<Movie></Movie>}></Route>
          <Route path='/About'element={<About></About>}></Route>
         
          
        </Routes>
    </div>
  )
}

export default App
