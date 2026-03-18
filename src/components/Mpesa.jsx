import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const Mpesa = () => {
  //  Recieve the parsed data from Get procucts
  const{product} = useLocation().state || {}
  const [loading,setLoading]=useState("")
  const [success,setSuccess]=useState("")
  const [error,setError]=useState("")

  const [phone,setPhone]=useState("")

  const submit=async(e)=>{
    setLoading("Please wait .............")

    error.preventDefault()

    try {
      const data =new FormData()
      
      data.append("amount",product.product_cost)
      data.append("phone",phone)

      const response=await axios.post("http://chriscollins.alwaysdata.net/api/mpesa_payment",data)

      console.log("The response is",response)

      setSuccess(response.data)
      setLoading("")
      
    } catch (error) {
      setLoading("")
      setError(error.message)
      
    }
  }

  return (
    <div className='row justify-content-center'>
        <h1>Make payments-Lipa na mpesa</h1>

        <p className='text-warning'>{loading}</p>
        <p className='text-success'>{success}</p>
        <p className='text-danger'>{error}</p>

        <p className='text-success'>{product.product_name}</p>
        <p className='text-warning'>{product.product_cost}</p>
        <br /><br />

        <div className='col-md-6 mt-4'>

          <form action="" onSubmit={submit}>

          <input type="tel" placeholder='Enter your number starting with 254' className='form-control' onChange={(e)=>setPhone(e.target.value)}/>

          </form>
          <br />
          <br />
          <button className='btn btn-secondary form-control'>Make payments</button>

        </div>
    </div>
  )
}

export default Mpesa