import React from 'react'
import './Footer.css'
import twitter_icon from '../../assets/twitter_icon.png'
import youtube_icon from '../../assets/youtube_icon.png'

import instagram_icon from '../../assets/instagram_icon.png'
import facebook_icon from '../../assets/facebook_icon.png'



const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-icon">
        <img src={twitter_icon} alt=''/>
          <img src={youtube_icon} alt=''/>
            <img src={instagram_icon} alt=''/>
              <img src={facebook_icon} alt=''/>
      </div>
      <ul>
        <li>Audio Description</li>
        <li>Help Center</li>
        <li>Gift Cards</li>
        <li>Media Center</li>
        <li>Investor Rdelations</li>
        <li>Jobs</li>
        <li>Terms Of Use</li>
        <li>Privacy</li>
        <li>Legal Notices</li>
        <li>cookie Preferences</li>
        <li>Contact Us</li>
      </ul>
      <p className='copyright-text'> 1997-2025 Netflicx,Inc.</p>
    </div>
  )
}

export default Footer
