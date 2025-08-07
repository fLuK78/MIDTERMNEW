import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import 'bootstrap-icons/font/bootstrap-icons.css'
import Home from './pages/Home'
import Location from './pages/Location'
import Contact from './pages/Contact'
import Notfound from './pages/Notfound'; 
import CardDetail from './pages/CardDetail'
import LocationDetail from './pages/LocationDetail'
import Footer from './components/Footer'


const App = () => {
  return (
    <>
      <Router>
        <div className='flex flex-col min-h-screen'>
          <Header />

          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/location' element={<Location/>} />
            <Route path='/contact' element={<Contact/>} />
            <Route path='/card_detail/:id' element={<CardDetail/>} />
            <Route path="/location/:id" element={<LocationDetail />} />\
            <Route path='*' element={<Notfound/>} />
          </Routes>
        </div>
        <Footer/>
      </Router>
    </>
  )
}

export default App