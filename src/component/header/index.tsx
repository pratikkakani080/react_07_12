import React from 'react'
import { Link } from 'react-router'

function Header() {
  return (
    <div>
        {/* <a href='/'>to home</a> */}
        {/* <a href='/register'>to register</a> */}
        <Link to={'/'} >to Home</Link>
        <Link to={'/register'} >to Register</Link>
    </div>
  )
}

export default Header