import React from 'react'
import {useNavigate} from 'react-router-dom'

function Registration() {
    const navigate = useNavigate()
    const handleSubmite=(e)=> {
      e.preventDefault()
      navigate('/login')
    }
  return (
    <div>
        <h2>Registration Page</h2>
        <form onSubmit={handleSubmite}>
          <input type="text" placeholder="Username"/>
          <input type="password" placeholder='Password'/>
          <button type= "submit">Register</button>
        </form>
    </div>
  )
}

export default Registration