import React, { useEffect, useState } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import AxiosInstance from './AxiosInstance'


export default function Profile() {
    const { user, getAccessTokenSilently, isAuthenticated } = useAuth0()
    const [serverData, setServerData] = useState(null)


    useEffect(() => {
        (async () => {
            if (!isAuthenticated) return
            const token = await getAccessTokenSilently({
                audience: process.env.REACT_APP_AUTH0_AUDIENCE,
                scope: "openid profile email offline_access",
            })
            const res = await AxiosInstance.get('/profile', {
                headers: { Authorization: `Bearer ${token}` },
            })
            setServerData(res.data)
        })()
    }, [isAuthenticated, getAccessTokenSilently])


    if (!user) return null


    const countryFromIdToken = user['country']


    return (
        <div>
            <h2>Welcome, {user.name || user.email}</h2>
            <p>Email: {user.email}</p>
            <p>Email Verified: {String(user.email_verified)}</p>
            <p>Country (ID Token claim): {countryFromIdToken || 'N/A'}</p>

        </div>
    )
}