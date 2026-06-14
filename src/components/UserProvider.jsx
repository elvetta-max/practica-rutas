import { createContext, useContext, useState } from 'react'

export const UserContext = createContext(null)
export const useAuth = () => useContext(UserContext)

export const UserProvider = ({ children }) => {

    const [user, setUser] = useState({
        isLoggedin: false,
        isAdmin: false
    })

    const login = (user) => {
        setUser(user)
    }
    const logout = () => {
        setUser({
            isLoggedin: false,
            isAdmin: false
        })
    }

    return (
        <UserContext.Provider value={{ user, login, logout }} >
            {children}
        </UserContext.Provider>
    )
}