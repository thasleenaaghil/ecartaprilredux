import React, { useEffect, useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTrash } from '@fortawesome/free-solid-svg-icons'
import {  faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import Button from 'react-bootstrap/Button';
import { emptycart, removeCartItem } from '../redux/slices/cartSlice';

function Cart() {
const[total,setTotal]=useState(0)
const cartArray = useSelector((state)=>state.cartReducer)
console.log(cartArray);
const navigate = useNavigate()
const dispatch = useDispatch()


//to get total value

const getTotal=()=>{

  if(cartArray.length>0){
        
       setTotal(cartArray.map(item=>item.price).reduce((p1,p2)=>p1+p2))
  }else{
    setTotal(0)
  }
}
useEffect(()=>{
  getTotal()
},cartArray)

const handleCheckOut=()=>{
  alert('Order placed Successfully')
  dispatch(emptycart())
  navigate('/')
}
  return (
    <div className='container my-5'>

 {cartArray?.length>0? <div className="row mt-5">


<div className="col-md-7 mt-5 mb-5" style={{overflowX:'auto',marginTop:'100px'}} >
<table className='table shadow w-100' >
  <thead>

    <tr>
      <th>#</th>
      <th>Product</th>
      <th>Image</th>
      <th>Price</th>
      <th>Action</th>
    </tr>
  </thead>
  <tbody>
{cartArray.map((item,index)=>(<tr>
<td>{index+1}</td>
<td>{item.title.slice(0,15)}</td>
<td><img src={item.thumbnail} alt="" width={'150px'} height={'150px'} /></td>
<td>₹{item.price}</td>
<td><button className='btn btn-outline-danger rounded ' onClick={()=>dispatch(removeCartItem(item.id))}><FontAwesomeIcon icon={faTrash}   /></button></td>

</tr>))}

  </tbody>


</table>

</div>
<div className="col-md-1"></div>


<div className="col-md-4">
  <div className='shadow rounded p-4 mt-5 ' >
    <h2 className='text-primary mb-3' style={{overflowY:'hidden'}}>Cart Summary</h2>
    <h4 style={{overflowY:'hidden'}}>Total no of products : <span className='text-warning'>{cartArray?.length}</span></h4>
    <h4 style={{overflowY:'hidden'}}>Total Price: <span className='text-warning'>₹ {total}</span></h4>
    <button className='btn btn-success round w-100 rounded my-3' onClick={handleCheckOut}>Check Out</button>

  </div>

</div>


  </div>:
 <div className='d-flex justify-content-center align-items-center w-100 my-5 flex-column' >
          <img src="https://media.lordicon.com/icons/wired/flat/148-trolley-cross.gif" alt="empty-cart" />
          <h3 className='mt-2' style={{overflowY:'hidden',color:'red'}}>Your Cart is empty</h3>
          <Link to={'/home'}><Button className=' btn btn-success mt-2'><FontAwesomeIcon icon={faArrowLeft} className='me-2' />Back to home</Button></Link>

        </div> }


    </div>
  )
}

export default Cart