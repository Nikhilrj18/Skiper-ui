import { m } from 'framer-motion'
import React from 'react'

const Navpart1 = () => {
  return (
    <div style={{display : "flex"}}>
        <a href="https://skiper-ui.com/" style={{display : "flex",gap : "13px",}}>
            <svg width="62" height="62" viewBox="0 0 62 62" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-6"><ellipse cx="30.882" cy="30.803" rx="30.3097" ry="30.2769" fill="url(#paint0_radial_36_64)"></ellipse><defs><radialGradient id="paint0_radial_36_64" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(0.572266 0.526062) rotate(44.969) scale(85.6825 85.6824)"><stop offset="0.352001" stopColor="#090909"></stop><stop offset="0.591494" stopColor="#2770EA"></stop><stop offset="0.793825" stopColor="#FF7E97"></stop><stop offset="0.972489" stopColor="#FF9203"></stop></radialGradient></defs></svg>
        <h4>Skiper/Ui</h4>
        </a>
        <div style={{display : "flex", gap : "20px", marginLeft : "20px", fontSize : "18px", listStyle : "none", }}>
        <li style={{color : "rgba(83, 82, 82, 0.69)"}}>Comantents</li>
        <li style={{color : "rgba(90, 87, 87, 0.69)"}}>pricinng</li>
        <li style={{color : "rgba(100, 95, 95, 0.69)"}}>Newsletter</li>
        </div>
    </div>
  )
}

export default Navpart1