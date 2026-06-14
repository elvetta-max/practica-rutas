import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from './UserProvider'

export const Navbar = () => {

    const { user, logout } = useAuth()

    return (
        <nav>
            <Link to='/' >Home</Link>
            {user.isLoggedin && user.isAdmin && <Link to='/dashboard'>Dashboard</Link>}


            {user.isLoggedin ?
                <button onClick={() => logout()}>
                    <Link to='/logout'>Logout</Link>
                </button>
                : <Link to='/login'>Login</Link>}


        </nav>
    )
}