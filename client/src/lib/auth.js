import { createContext, useContext } from 'react'

export const AuthContext = createContext(null)

export const useAuth = () => useContext(AuthContext)

export const homePathFor = (role) => (role === 'ADMIN' ? '/admin' : role === 'EMPLOYEE' ? '/employee' : '/customer')
