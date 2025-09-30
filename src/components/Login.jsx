import React from 'react'
import {useNavigate} from 'react-router-dom'

function Login() {
    const navigate = useNavigate()
    const handleSubmite = (event) => {
        event.preventDefault();
       navigate('/home');

    }
     
  return (
    <div>
       <h2>Login Page</h2> 
       <form onSubmit={handleSubmite}>
        <input type ="type" placeholder="Username" />
        <input type="password" placeholder="Password"/>
        <button type="submit">Login</button>
       </form>
    </div>
  )
}

export default Login