import React from 'react'
import '../style/form.scss'
import { useState } from 'react'
import { Link, useNavigate } from "react-router-dom";
import Register from './register'
import { useAuth } from '../hooks/useAuth.js'


const Login = () => {
   const navigate = useNavigate();
  const {user, loding, handleLogin} = useAuth()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")

  
  const handleSubmit =  async(e) => {
    e.preventDefault()

    await handleLogin(username , password)
    
    navigate("/")

  }
  if(loding){
    return (<main>
      <h1>Loding....</h1>
    </main>)
  }
  return (
    <main>
      <div className='from-container'>
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
          <input
          onInput={(e)=>{setUsername(e.target.value)}}
           type='text'
            name='username'
             id='username' 
             placeholder='Enter username' />  
          <input 
          onInput={(e)=>{setPassword(e.target.value)}}
          type='password'
           name='password' 
           id='password' 
           placeholder='Enter password' />
          <button className='button primary-button'>Login</button>
        </form>
        <p>Don't have an account? <Link to={'/register'}>Create One.</Link></p>
      </div>
    </main>
  )
}

export default Login