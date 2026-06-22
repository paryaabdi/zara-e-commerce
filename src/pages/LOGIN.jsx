import React from 'react'
import {Link} from 'react-router-dom'
import './Login.css'
import { useState } from 'react'
import { supabase } from '../components/Supabes'

function LOGIN() {
  const [userEmail, setUserEmail] = useState('')
  const [userPassword, setUserPassword] = useState('')
  const [error, setError] = useState(null)  
  const [success, setSuccess] = useState(false)

 


  const handleSignIn = async (e)=>{
    e.preventDefault()

    if(!userEmail || !userPassword){
      setError('invalid Password or Email')
      return
    }

    const {data, error} = await supabase.auth.signInWithPassword({
      email:userEmail,
      password:userPassword
    })


    if(data?.user){
      setSuccess(true)
      setError(null)
      setTimeout(() => {
        setSuccess(false)
        window.location.href = '/'
      },3000);
    }


    if(error){
      setError(error.message)
      setSuccess(false)
      setTimeout(() => {
        setError(null)
      },3000);
    }

    
  }


  return (
    <div className='container-login'>
      <form action="#" className='loginForm'>
        <h3 className='title-login'>LOGIN</h3>
        <input type="email" placeholder='Email'  className='inputStyle' required    onChange={(e) => setUserEmail(e.target.value)}/>
        <input type="password" placeholder='Password' className='inputStyle'  required    onChange={(e) => setUserPassword(e.target.value)}/>
        <div className='container-links'>
          <Link to={'/forgotpassword'}>FORGOT PASSWORD</Link>
          <Link to={'/signup'}>CREATE ACCOUNT</Link>
        </div>
        <button className='button-signIn' onClick={handleSignIn}>sign in</button>
      </form>
      {success && (
        <p>wellcome</p>
      )}

      {error && (
        <p>{error}</p>
      )}
    </div>
  )
}

export default LOGIN