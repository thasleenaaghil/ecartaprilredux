import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCartShopping } from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'
import { faInstagram,faTwitter,faFacebook,faLinkedin } from '@fortawesome/free-brands-svg-icons'

function Footer() {
  return (
    <>
   <div className='d-flex justify-content-center align-items-center w-100 bg-warning p-3'>
      <div className="row ">
     
     <div className="col-md-4 text-light">
      <h3 className='mb-3' style={{overflowY:'hidden'}}><FontAwesomeIcon icon={faCartShopping} />E-Cart</h3>
      <p style={{textAlign:'justify'}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, doloremque porro suscipit vero 
         quaerat quo unde labore neque  aliquid. Ad, quo.</p>
     </div>
  <div className="col-md-1"></div>
     <div className="col-md-2 text-light" >
      <h3 className='mb-3' style={{overflowY:'hidden'}}>Links</h3>
      <Link to={'/'} style={{textDecoration:'none',color:'white'}}><p>Home Page</p></Link>
   <Link to={'/wishlist'} style={{textDecoration:'none',color:'white'}}>   <p>Wishlist</p></Link>
     <Link to={'/cart'} style={{textDecoration:'none',color:'white'}}> <p>Cart</p></Link>
     </div>
    
     <div className="col-md-2 text-light" >
      <h3 className='mb-3'style={{overflowY:'hidden'}} >Guides</h3>
      <p>React</p>
      <p>React Bootstrap</p>
      <p>Bootswatch</p>
     </div>
    
     <div className="col-md-3 text-light">
      <h3 className='mb-3' style={{overflowY:'hidden'}}>Contact Us</h3>
      <div className='d-flex '>
        <input type="text" className='form-control  w-75' placeholder='Enter your Email Id'/>
        <button className='btn btn-dark ms-2'>Subscribe</button>
      </div>
      <div className='d-flex justify-content-evenly   mt-4'>
        <div><FontAwesomeIcon icon={faInstagram} className='fs-3' /></div>
        <FontAwesomeIcon icon={faTwitter} className='fs-3'/>
        <FontAwesomeIcon icon={faLinkedin} className='fs-3' />
        <FontAwesomeIcon icon={faFacebook} className='fs-3' />
  
      </div>
     </div>
    
  
  
  
  
      </div>
   </div>
    
    
    
    </>
  )
}

export default Footer