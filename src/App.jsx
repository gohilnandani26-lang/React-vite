
import React from 'react'
import Home from './Pages/Home'
import { Routes,Route } from 'react-router'
import About from './Pages/About'
import Shop from './Pages/Shop'
import Contant from './Pages/Contant'
import Login from './Pages/Login'


const App = () => {
  return (
    <>
      <Routes>
        <Route path='/'element={<Home />} />
        <Route path='/Shop'element={<Shop />} />
        <Route path='/About'element={<About />} />
        <Route path='/Contant'element={<Contant />} />
        <Route path='/Login'element={<Login />} />
         


      </Routes>
    
    </>
  )
}
export default App
