import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import 'bootstrap-icons/font/bootstrap-icons.css'
import Home from './pages/Home'
import Collection from './pages/Collection'
import About from './pages/About'
import Notfound from './pages/Notfound'; 
import CardDetail from './pages/CardDetail'
import CollectionDetail from './pages/CollectionDetail'

const App = () => {
  return (
    <>
      <Router>
        <div className='flex flex-col min-h-screen'>
          <Header />

          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/collection' element={<Collection/>} />
            <Route path='/about' element={<About/>} />
            <Route path='/card_detail/:id' element={<CardDetail/>} />
            <Route path="/collection/:id" element={<CollectionDetail />} />
            <Route path='*' element={<Notfound/>} />
          </Routes>
        </div>
      </Router>
    </>
  )
}

export default App