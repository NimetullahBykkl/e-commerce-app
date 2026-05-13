import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { setSelectedProduct } from '../redux/slices/productSlice'
import { CiCirclePlus } from "react-icons/ci";
import { CiCircleMinus } from "react-icons/ci";
import { addToBasket, calculateBasket } from '../redux/slices/basketSlice';



function ProductDetails() {
    const {id} = useParams()
    const {products, selectedProduct} = useSelector((store)=> store.product)
    const {price, image, title, description} = selectedProduct
    const dispatch = useDispatch()

    const[count, setCount] = useState(0)

    const increment = ()=>{
        setCount(count+1)
    }
    const decrement = ()=>{
        setCount(count-1)
    }
    const addBasket = ()=> {
      const  payload = {
        id,
        title,
        price,
        image,
        description,
        count
      }

      dispatch(addToBasket(payload))
      dispatch(calculateBasket())
    }

    useEffect(()=>{
        getProductById()
    }, [])

    const getProductById = ()=>{
       products && products.map((product)=>{
        if(product.id == id){
            dispatch(setSelectedProduct(product))
        }
       })
    }
  return (
    <div style={{marginTop:'30px', display:'flex', flexDirection: 'row', justifyContent:'center' }}>
       <div style={{marginRight:'50px'}}>
         <img src={image} width={300} height={500} alt="" />
       </div>
       <div>
        <h2 style={{fontFamily:'arial',}}>{title}</h2>
        <p style={{fontFamily:'arial', fontSize:'20px'}}>{description}</p>
        <h1 style={{fontSize:'50px', fontFamily:'arial', fontWeight:'bold', color:'red', textAlign: 'end', marginRight:'25px'}}>{price} ₺</h1>
        <div style={{display:'flex', alignItems:'center'}}>
            <CiCirclePlus onClick={increment} style={{fontSize:'50px'}}/>
            <span style={{fontSize:'40px', margin:'10px'}}>{count}</span>
            <CiCircleMinus onClick={decrement} style={{fontSize:'50px'}}/>
        </div>
        <div>
            <button onClick={addBasket} style={{
                    border: 'none',
                    padding:'15px',
                    borderRadius: '10px',
                    backgroundColor:' rgb(232, 177, 110)',
                    color: '#fff',
                    marginTop:'25px',
                    marginLeft:'20px'

            }}>Sepete Ekle</button>
        </div>
       </div>
    </div>
  )
}

export default ProductDetails