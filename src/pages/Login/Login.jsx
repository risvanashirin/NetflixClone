import React, { useState } from 'react'
import './login.css'
import Logo from '../../assets/logo.png'
import { login, signup } from '../../firebase'
import Netflix_spinner from '../../assets/netflix_spinner.gif'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const navigate = useNavigate()

  const [signState,setSignState]=useState('Sign In') 
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [loading,setLoading]=useState(false)

  const user_auth = async (event)=>{
  event.preventDefault()
  setLoading(true)

  let success = false

  if(signState === 'Sign In'){
    success = await login(email,password)
  }else{
    success = await signup(name,email,password)
  }

  setLoading(false)

  if(success){
    navigate('/')
  }
}

  return (
    loading ? 
    <div className="loading-spinner">
      <img src={Netflix_spinner} alt="" />
    </div>
    :
    <div className='login'>
      <img src={Logo} className='login-logo' alt="" />

      <div className="login-form">
        <h1>{signState}</h1>

        <form>
          {signState === 'Sign Up' ? 
          <input 
            value={name} 
            onChange={(e)=>setName(e.target.value)} 
            type="text" 
            placeholder='Your name'
          /> : null}

          <input  
            value={email} 
            onChange={(e)=>setEmail(e.target.value)} 
            type="email" 
            placeholder='Email'
          />

          <input 
            value={password} 
            onChange={(e)=>setPassword(e.target.value)} 
            type="password" 
            placeholder='Password'
          />

          <button onClick={user_auth} type='submit'>
            {signState}
          </button>

          <div className="form-help">
            <div className="remember">
              <input type="checkbox"/>
              <label>Remember Me</label>
            </div>
            <p>Need Help?</p>
          </div>

        </form>

        <div className="form-switch">
          {signState === 'Sign In' ?
          <p>New to Netflix? 
            <span onClick={()=>setSignState('Sign Up')}> Sign Up Now</span>
          </p>
          :
          <p>Already have account? 
            <span onClick={()=>setSignState('Sign In')}> Sign In Now</span>
          </p>
          }
        </div>

      </div>
    </div>
  )
}

export default Login









