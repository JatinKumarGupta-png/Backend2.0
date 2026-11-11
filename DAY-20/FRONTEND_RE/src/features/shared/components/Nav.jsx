import React from 'react'
import "../Nav.scss"
import { useNavigate } from 'react-router-dom'

const Nav = () => {
  const navigate = useNavigate()
  return (
    <Nav className='nav-bar'>
      <p>Insta</p>
      <button
      onClick={()=>{navigate("/Create-Post")}}
      className='button primary-button'>
        New Post
        </button>
    </Nav>
  )
}

export default Nav