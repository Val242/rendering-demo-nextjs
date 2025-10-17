import NavLinks from './nav-links'

import React from 'react'
import NavSearch from './nav-search'

export const Navbar= () => {
    console.log("Navbar rendered")
  return (
    <div>
        <NavLinks></NavLinks>
        <NavSearch></NavSearch>
        
        
        </div>
  )
}

