import React from 'react'
import { useAuth } from './UserProvider'
import { Navigate } from 'react-router-dom'

export const RequireAuth = ({ children }) => {

    const { user } = useAuth()
    const { isLoggedin } = user

    if (!isLoggedin) {

        return <Navigate to='/login' />
    }
    
    return (
        <>
            {children}
        </>
    )
}