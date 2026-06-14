import React from 'react'
import { useAuth } from './UserProvider'

export const Home = () => {
    const { user } = useAuth()
    const { isLoggedin, isAdmin } = user

    return (
        <>
            <h2>Home</h2>
            <p>Welcome, {isAdmin ? 'Admin' : 'User'}</p>
        </>
    )
}