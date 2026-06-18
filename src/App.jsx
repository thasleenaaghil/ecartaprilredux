import './App.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse } from '@fortawesome/free-solid-svg-icons'
import Header from './components/Header'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import Wishlist from './pages/Wishlist'
import Cart from './pages/Cart'
import Footer from './components/Footer'

function App() {
 

  return (
    <>
            <Header/>
            <Routes>

              <Route path='/' element={<Home/>}/>
              <Route path='/wishlist' element={<Wishlist/>}/>
              <Route path='/cart' element={<Cart/>}/>
            </Routes>
            <Footer/>
    </>
  )
}

export default App
