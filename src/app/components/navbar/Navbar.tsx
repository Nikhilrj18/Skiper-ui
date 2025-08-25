import React from 'react'
import Navpart1 from './Navpart1'
import Navpart2 from './Navpart2'

const Navbar = () => {
  return (
    <div style={{display: 'flex', justifyContent: 'space-between',alignItems : "center", padding :"10px" }}>
        <Navpart1 />
        <Navpart2 />
    </div>
  )
}

export default Navbar