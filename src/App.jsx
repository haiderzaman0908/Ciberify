import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Loader from './Components/Loader'
import Header from './Components/Navigation/Header'
import Home from './Pages/Home'
import FooterTop from './Components/Footer/FooterTop'

const App = () => {
  const [Loading, setLoading] = useState(true);
  useEffect(()=>{
    setTimeout(()=>{
      setLoading(false);
    }, 2000);
  }, [])
  return Loading ? <Loader /> : (
    <div>
      <Header />
      
      <Routes>
        <Route path='/' element={<Home />} />
      </Routes>

      <FooterTop />
    </div>
  )
}

export default App
