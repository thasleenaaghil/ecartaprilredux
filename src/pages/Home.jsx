import React, { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart,faCartArrowDown } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import usefetch from '../Hooks/usefetch';
import { useDispatch } from 'react-redux';
import { addWishlistItem } from '../redux/slices/wishlistSlice';
import { addCartItem } from '../redux/slices/cartSlice';

function Home() {

  const dispatch = useDispatch()
  
 

const data = usefetch('https://dummyjson.com/products')
console.log(data);





  return (
    <div className='container my-5  '>
      <div className='row ms-2 mt-5'>
     
      {data?.length>0?
      data?.map((product)=>(  <div className="col-md-3 col-sm-12 col-lg-4 col-xl-3 mt-md-0  ">
          <Card style={{ width: '100%' }} className='shadow rounded border-1 mt-5' >
      <Card.Img variant="top" src={product.thumbnail} height={'200px'} />
      <Card.Body>
        <Card.Title style={{overflowY:'hidden'}}>{product.title.slice(0,25)}</Card.Title>
        <Card.Text>
         {`${product.description.slice(0,30)}....`}
           <b> <p className='fs-5'>Price:₹{product.price}</p></b>
        </Card.Text>
      
         <div className='d-flex align-items-center justify-content-between'> 
         <Button className='border-danger bg-light  btn rounded' onClick={()=>dispatch(addWishlistItem(product))}><FontAwesomeIcon icon={faHeart}  style={{color: "rgb(255, 0, 61)",}}  /></Button>
      <Button  className='border-success bg-light  btn rounded'  onClick={()=>dispatch(addCartItem(product))}><FontAwesomeIcon icon={faCartArrowDown} style={{color: "rgb(7, 100, 58)",}}  /></Button>
       </div>

      </Card.Body>
       
    
     
     
          </Card>
        </div>))
    :
        
<p >Loading..........</p>}
       
     
     
      

      </div>
    


    </div>
  )
}

export default Home