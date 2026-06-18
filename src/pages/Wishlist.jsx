import React from 'react'
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartArrowDown, faTrash, faArrowLeft } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { removewishlistItem } from '../redux/slices/wishlistSlice';
import { addCartItem } from '../redux/slices/cartSlice';

function Wishlist() {
  const wishlistArray = useSelector((state) => state.wishlistReducer)
  console.log(wishlistArray);
  
const dispatch = useDispatch()

const handleAdd=(product)=>{
       dispatch(addCartItem(product))
       dispatch(removewishlistItem(product.id))
}

  return (
    <>
      <div className='container my-5  '>
        <div className='row ms-2 mt-5'>
          {wishlistArray?.length > 0 ?
            wishlistArray.map((product) => (<div className="col-md-3 col-sm-12 col-lg-4 col-xl-3 mt-md-3 ">
              <Card style={{ width: '100%' }} className='shadow rounded border-1'>
                <Card.Img variant="top" src={product.thumbnail} height={'200px'} />
                <Card.Body>
                  <Card.Title style={{ overflowY: 'hidden' }}>{product.title.slice(0, 15)}</Card.Title>
                  <Card.Text>

                    {`${product.description.slice(0, 30)}....`}
                    <b> <p className='fs-5'>Price:₹{product.price}</p></b>
                  </Card.Text>

                  <div className='d-flex align-items-center justify-content-between'>
                    <Button className='border-danger bg-light  btn rounded' onClick={()=>dispatch(removewishlistItem(product.id))} ><FontAwesomeIcon icon={faTrash} style={{ color: "rgb(255, 0, 61)", }} /></Button>
                   <Button className='border-success bg-light  btn rounded' onClick={()=>handleAdd(product)}><FontAwesomeIcon icon={faCartArrowDown} style={{ color: "rgb(7, 100, 58)", }} /></Button>
                  </div>

                </Card.Body>




              </Card>
            </div>))
            :

            <div className='d-flex justify-content-center align-items-center w-100 my-5 flex-column' >
              <img src="https://media.lordicon.com/icons/wired/flat/148-trolley-cross.gif" alt="empty-cart" />
              <h3 className='mt-2' style={{ overflowY: 'hidden', color: 'red' }}>Your wishlist is empty</h3>
              <Link to={'/home'}><Button className=' btn btn-success mt-2'><FontAwesomeIcon icon={faArrowLeft} className='me-2' />Back to home</Button></Link>

            </div>}



        </div>



      </div>


    </>
  )
}

export default Wishlist