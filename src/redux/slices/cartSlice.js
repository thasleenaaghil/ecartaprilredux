import { createSlice } from "@reduxjs/toolkit";



const cartSlice = createSlice({
    name:'cartlist',
    initialState:[],
    reducers:{
        //to add to cart
        addCartItem:(state,actions)=>{
            state.push(actions.payload)
        },

        //remove cart item
        removeCartItem:(state,actions)=>{
          return     state.filter((item)=>item.id!=actions.payload)
        },
          //for checkout
        emptycart:(state)=>{
          return  state=[]
        }
    }
})

export const {addCartItem,removeCartItem,emptycart} = cartSlice.actions
export default cartSlice.reducer