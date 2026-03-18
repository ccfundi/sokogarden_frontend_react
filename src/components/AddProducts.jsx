import axios from 'axios'
import React, { useState } from 'react'


const AddProducts = () => {

  // Initialize our hooks

  const [product_name,setProduct_name]=useState("")
  const [product_description,setProduct_description]=useState("")
  const [product_cost,setProduct_cost]=useState("")
  const [product_photo,setProduct_photo]=useState("")

  const [loading,setLoading]=useState("")
  const [success,setSuccess]=useState("")
  const [error,setError]=useState("")

  const submit =async(e)=>{
    e.preventDefault()
    setLoading("Please wait as we upload your data")
  

  try {
    const data=new FormData()

    data.append("product_name",product_name)
    data.append("product_description",product_description)
    data.append("product_cost",product_cost)
    data.append("product_photo",product_photo)

    const response=await axios.post("http://chriscollins.alwaysdata.net/api/addproducts",data)

    setLoading("")
    setSuccess(response.data.message)

    setProduct_name("")
    setProduct_description("")
    setProduct_cost("")
    setProduct_photo("")
    
  } catch (error) {
    setLoading("")
    setError(error.message)

    
  }
}
  

  return (
    <div className='row justify-content-center'>
      <div className='col-md-6 card shadow'>
        <h1>Upload Products</h1>

        <form action="" onSubmit={submit}>

          <p className='text-warning'>{loading}</p>
          <p className='text-success'>{success}</p>
          <p className='text-danger'>{error}</p>

        <input type="text" placeholder='Enter Product Name' className='form-control' value={product_name} onChange={(e)=>setProduct_name(e.target.value)} required/>
        <br /><br />

        <textarea name="" id="" placeholder='Describe your Product' className='form-control' value={product_description} onChange={(e)=>setProduct_description(e.target.value)} required></textarea>
        <br /><br />

        <input type="number" placeholder='Enter Product Cost' className='form-control' value={product_cost} onChange={(e)=>setProduct_cost(e.target.value)} required/>
        <br />

        <h5>Upload Product photo</h5>

        <input type="file" accept='image/*' className='form-control w-100' onChange={(e)=>setProduct_photo(e.target.files[0])} required/>
        <br />

        <button type='submit' className='btn btn-primary w-100 text-white'>Upload Product</button>
        </form>
      </div>        
    </div>
  )
}

export default AddProducts