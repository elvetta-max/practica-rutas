import React from 'react'
import { useAuth } from './UserProvider'
import { Navigate } from 'react-router-dom'

export const RequireAdmin = ({ children }) => {

    const { user } = useAuth()
    const { isLoggedin, isAdmin } = user

    if (!isLoggedin || !isAdmin) {

        return <Navigate to='/login' />

    }
    return (
        <>
            {children}
        </>
    )
}