import React from 'react'
import Home from './pages/Home'
import Details from './Components/Details/Details'
import { Route, Routes } from 'react-router-dom'
import MyAds from './pages/MyAds'

const App = () => {
  return (
   <>
   <Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/details' element={<Details/>}/>
    <Route path='/myads' element={<MyAds/>}/>
   </Routes>
   </>
  )
}

export default App
