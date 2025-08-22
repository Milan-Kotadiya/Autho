import React from 'react'
import LoginButton from '../components/LoginButton'


export default function Home() {
    return (
        <div style={{ textAlign: 'center' }}>
            <img alt="Cruise Ship" src="/cruise-ship-logo.png" style={{ height: 80 }} />
            <h1>Welcome Aboard.</h1>
            <p>Log in to book your travel with Cruise0.</p>
            <LoginButton />
        </div>
    )
}