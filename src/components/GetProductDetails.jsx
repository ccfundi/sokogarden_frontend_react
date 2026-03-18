import React, { useState,useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const GetProductDetails = () => {

  const [loading,setLoading]=useState("")
  const [error,setError]=useState("")
  const [products,setProducts]=useState([])

  const navigate=useNavigate()

  // Variable to store images

  const image_url="http://chriscollins.alwaysdata.net/static/images/"

  // Create a function to get our products from the API

  const fetchproducts =async()=>{
    setLoading("Please wait as we retrieve your products")

    try {
      const response=await axios.get("http://chriscollins.alwaysdata.net/api/getproductdetails")
      setProducts(response.data)
      console.log("The response is",response);
      

      setLoading("")
      
    } catch (error) {
      setLoading("")
      setError(error.message)
      
    }
 }
//  End of function to call the useEffect
useEffect(()=>{
  fetchproducts()
},[])

  return (
    <div className='row'>
      <h1>Available Products</h1>

      <p className='text-warning'>{loading}</p>
      <p className='text-danger'>{error}</p>

      {/* Loop through our product */}
      {products.map((product)=>(

      

      <div className='col-md-3 justify-content-center'>
        <div className='card shadow m-2'>
          <img src={image_url + product.product_photo} alt="cake" className='product_img mt-3'/>

          <div className='card-body'>
            <h4 className='text-success'>{product.product_name}</h4>
            <p className='text-secondary'>{product.product_description}</p>
            <p className='text-warning'>Ksh {product.product_cost}</p>
            <input type="button" className='btn btn-secondary w-100' value="Purchase Now" onClick={()=>navigate("/mpesa",{state:{product}})}/>

          </div>
        </div>

      </div>
      ))}
        
    </div>
  )
}

export default GetProductDetails