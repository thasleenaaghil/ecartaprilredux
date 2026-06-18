import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping } from '@fortawesome/free-solid-svg-icons';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import { faCartArrowDown } from '@fortawesome/free-solid-svg-icons';
import { Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
function Header() {

  const wishlistArray = useSelector((state)=>state.wishlistReducer)
  console.log(wishlistArray);

  const cartArray = useSelector((state)=>state.cartReducer)
  console.log(cartArray);
  
  return (
    <>
     <Navbar expand="lg" className="bg-warning w-100"  style={{position:'fixed',top:'0px',zIndex:'1'}}>
      <Container>
      <Navbar.Brand >
      <Link to={'/'} style={{textDecoration:'none',color:'white'}}>    <FontAwesomeIcon icon={faCartShopping} beat  className='me-2 text-light'/><b>E-Cart</b></Link></Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto ">
            <Nav.Link >
              <Link to={'/wishlist'} style={{textDecoration:'none'}} >
              <button className='btn btn-outline-light border rounded'><FontAwesomeIcon icon={faHeart} style={{color: "rgb(255, 0, 61)",}} className='me-2' />Wishlist<Badge bg="secondary" className='ms-2 border rounded  '>{wishlistArray?.length}</Badge></button></Link>
              </Nav.Link>
            <Nav.Link >
              <Link to={'/cart'}><button className='btn btn-outline-light border rounded'><FontAwesomeIcon icon={faCartArrowDown} style={{color: "rgb(255, 212, 59)",}} className='me-2' />Cart 
              <Badge bg="secondary" className='ms-1  border rounded'>{cartArray?.length}</Badge></button></Link>
              </Nav.Link>
           </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    
    
    
    
    
    </>
  )
}

export default Header