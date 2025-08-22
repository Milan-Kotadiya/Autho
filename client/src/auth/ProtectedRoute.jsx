import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth0 } from '@auth0/auth0-react'


const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, isLoading, user } = useAuth0()


    if (isLoading) return <div>Loading...</div>
    if (!isAuthenticated) return <Navigate to="/" replace />


    // Enforce email verification at app level
    if (user && user.email && user.email_verified === false) {
        return <Navigate to="/email-not-verified" replace />
    }


    return children
}


export default ProtectedRoute