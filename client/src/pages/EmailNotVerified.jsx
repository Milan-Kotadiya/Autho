import React from 'react'
import { useAuth0 } from '@auth0/auth0-react'


export default function EmailNotVerified() {
    const { user } = useAuth0()
    return (
        <div style={{ textAlign: 'center' }}>
            <h2>Email verification required</h2>
            <p>
                We sent a verification link to <strong>{user?.email}</strong>. Please verify your email and then log in again.
            </p>
        </div>
    )
}