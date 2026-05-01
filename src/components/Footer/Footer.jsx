
import React from 'react'
import './Footer.css'
import Youtube_icon from '../../assets/youtube_icon.png'
import Twitter_icon from '../../assets/Twitter_icon.png'
import Instagram_icon from '../../assets/Instagram_icon.png'
import Facebook_icon from '../../assets/Facebook_icon.png'
const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-icons">
        <img src={Facebook_icon} alt="" />
        <img src={Instagram_icon} alt="" />
        <img src={Twitter_icon} alt="" />
        <img src={Youtube_icon} alt="" />
      </div>
      <ul>
        <li>Audio Description</li>
        <li>Help Center</li>
        <li>Gift Cards</li>
        <li>Media Center</li>
        <li>Investor Relations</li>
        <li>Jobs</li>
        <li>Terms of Use</li>
        <li>Privacy</li>
        <li>Legal Notices</li>
        <li>Cookie Preferences</li>
        <li>Corporate Informations</li>
        <li>Contact Us</li>
      </ul>
      <p className='copyright-text'>© 1997-2023 Netflix, Inc.</p>
    </div>
  )
}

export default Footer

