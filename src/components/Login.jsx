import React from 'react'
import { useAuth } from './UserProvider'
import { useNavigate } from 'react-router-dom'

export const Login = () => {

    const { login } = useAuth()
    const navigate = useNavigate()


    const handleLogin = (e) => {
        e.preventDefault()

        const isAdmin = e.target.admin.checked
        
        const user = {
            isAdmin,
            isLoggedin: true
        }

        login(user)
        navigate('/')
    }

    return (
        <div>
            <h2>Login Page</h2>
            <form onSubmit={handleLogin}>
                <label>Admin</label>
                <input type='checkbox' name='admin' /><br />
                <input type='submit' value='Login' />
            </form>
        </div>
    )
}