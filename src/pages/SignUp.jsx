import React, { useState } from 'react'
import './SignUp.css'
import { Link } from 'react-router-dom'
import { supabase } from '../components/Supabes'


function SignUp() {
  const [userName, setUserName] = useState('')
  const [userEmail, setUserEmail] = useState('')
  const [userPassword, setUserPassword] = useState('')
  const [error, setError] = useState(null)  
  const [success, setSuccess] = useState(false)

  const handleSignUp = async (e) => {
    e.preventDefault()

   
    if (!userName || !userEmail || !userPassword) {
      setError("Please fill all fields!")  // پیغام خطا برای پر نکردن فیلدها
      return
    }

    
    const { data, error } = await supabase.auth.signUp({
      email: userEmail,
      password: userPassword
    })

    if (data) {
      setSuccess(true)
      setError(null)  

      
      setTimeout(() => {
        setSuccess(false)
      }, 3000)
    }

    if (error) {
      setSuccess(false)  
      setError(error.message)  
      setTimeout(() => {
        setError(null)  
      }, 3000)
    }
  }

  return (
    <div className='container-signUp'>
      <form action="#" className='signUpForm'>
        <h3 className='title-signUp'>SIGN UP</h3>
        <input
          type="text"
          placeholder='Name'
          className='inputStyle'
          required
          onChange={(e) => setUserName(e.target.value)}
          autoComplete='true'
        />
        <input
          type="email"
          placeholder='Email'
          className='inputStyle'
          required
          onChange={(e) => setUserEmail(e.target.value)}
          autoComplete='true'
        />
        <input
          type="password"
          placeholder='Password'
          className='inputStyle'
          required
          onChange={(e) => setUserPassword(e.target.value)}
          autoComplete='true'
        />
        <div className='container-links'>
          <Link to={'/forgotpassword'}>FORGOT PASSWORD</Link>
          <Link to={'/login'}>LOGIN HERE</Link>
        </div>
        <button className='button-signUp' onClick={handleSignUp}>Sign Up</button>
      </form>

      
      {success && <p>Welcome!</p>}
      {error && <p>{error}</p>}  
    </div>
  )
}

export default SignUp


