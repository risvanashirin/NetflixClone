import React, { useRef ,useEffect} from 'react'
import './Navbar.css'
import Logo from '../../assets/logo.png'
import Search_icon from '../../assets/search_icon.svg'
import Bell_icon from '../../assets/bell_icon.svg'
import Profile_img from '../../assets/profile_img.png'
import Caret_icon from '../../assets/caret_icon.svg'
import { logout } from '../../firebase'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { AuthContext } from '../../context/AuthContext'

const Navbar = () => {

  const { user } = useContext(AuthContext)
  const navRef = useRef()
  const navigate = useNavigate()
  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  useEffect(()=>{
    window.addEventListener('scroll',()=>{
      if(window.scrollY >=80){
        navRef.current.classList.add('nav-dark')
      }else{
        navRef.current.classList.remove('nav-dark')
      }
    })
  },[])

  return (
    <div ref={navRef} className='navbar'>

      <div className="navbar-left">
        <img src={Logo} alt="" />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li onClick={() => navigate('/watchlist')}>
           My List
           </li>
          <li>Browse by Languages</li>
        </ul>
      </div>

      <div className="navbar-right">
        <img src={Search_icon} alt="" className='icons' />
        <p>Children</p>
        <img src={Bell_icon} alt="" className='icons' />

        <div className="navbar-profile">
          <img src={Profile_img} alt="" className='profile' />
          <img src={Caret_icon} alt=""/>

          <div className='dropdown'>
            {user ? (
           <p onClick={handleLogout}>Sign Out of Netflix</p>
           ) : (
          <p onClick={()=>navigate('/login')}>Sign In to Netflix</p>
           )}
          </div>

        </div> 
      </div>

    </div>
  )
}

export default Navbar