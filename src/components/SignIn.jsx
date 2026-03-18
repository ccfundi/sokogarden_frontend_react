import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

const SignIn = () => {

  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const [loading,setLoading]=useState("");
  const [success,setSuccess]=useState("");
  const [error,setError]=useState("");

  const navigate = useNavigate();

  const submit=async (e) => {
    e.preventDefault()
    setLoading("Please wait as we upload your data")    
    

  try {
    const data=new FormData()

    data.append("email",email)
    data.append("password",password)

    const response=await axios.post("http://chriscollins.alwaysdata.net/api/signin",data)

    setLoading("")

    // Check if response has user item

    if (response.data.user){
      // If found, store user details on localStorage
      localStorage.setItem("user",JSON.stringify(response.data.user));
      setSuccess(response.data.message)
    

    // Redirect to /getproduct Compunent

      setTimeout(()=>{

        navigate("/")
      },2000)
  }
  else{
    // User Not Found, Show Error message
    setError(response.data.message);
  }    
    
  } catch (error) {
    setLoading("")
    setError(error.data.message);
    
  }
}

  return (
    <div className='row justify-content-center'>
      <div className='col-md-6 card shadow'>
        <h1>Sign In</h1>

        <form action="" onSubmit={submit}>

          <p className='text-warning'>{loading}</p>
          <p className='text-success'>{success}</p>
          <p className='text-danger'>{error}</p>

        <input type="email" placeholder='Email' className='form-control' value={email} onChange={(e)=>setEmail(e.target.value)} required/>
        <br /><br />

        <input type="password" placeholder='Password' className='form-control' value={password} onChange={(e)=>setPassword(e.target.value)} required/>
        <br /><br />

        <button type="submit" className='btn btn-primary w-100 text-white'>Sign In</button>
        <br /><br />
        

        <p>Do not have an account? <Link to="/signup">Sign Up</Link></p>

        </form>

      </div>
       
    </div>
  )
}

export default SignIn