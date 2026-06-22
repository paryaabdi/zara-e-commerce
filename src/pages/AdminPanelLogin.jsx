import React, { useState } from 'react'
import './AdminPanelLogin.css'
import { useNavigate } from 'react-router-dom'

function AdminPanelLogin() {
    const [adminPanelEmail, setAdminPanelEmail] = useState('')
    const [adminPanelPassword, setAdminPanelPassword] = useState('')
    const navigater = useNavigate()


    const handleAdminPanelLogin = ((e)=>{
        e.preventDefault()
        const adminEmail = 'paryaabdi.me@gmail.com'
        const password = '123'

        if(adminPanelEmail == adminEmail && adminPanelPassword == password){
            navigater('/ADMINPANEL')
        }else {
            alert('Email or password wrong')
        }
    })



  return (
    <div className='container-AdminPanelLogin'>
        <form action='#' className='form-AdminPanelLogin' onSubmit={handleAdminPanelLogin}>
            <h3>Admin Panel</h3>
            <p>Email</p>
            <input type="email" placeholder='Email' value={adminPanelEmail} className='input-adminPanel' onChange={(e)=>setAdminPanelEmail(e.target.value)}/>
            <p>Password</p>
            <input type="password"  placeholder='Password'  value={adminPanelPassword} className='input-adminPanel'  onChange={(e)=>setAdminPanelPassword(e.target.value)}/>
            <button type='submit' className='login-btn'>Login</button>
        </form>
    </div>
  )
}

export default AdminPanelLogin