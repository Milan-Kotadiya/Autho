const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { auth } = require('express-oauth2-jwt-bearer');
const geoip = require('geoip-lite');
const axios = require('axios')

dotenv.config();


const app = express();
app.use(cors());
app.use(express.json());


const PORT = process.env.PORT || 4000;
const AUTH0_DOMAIN = process.env.AUTH0_DOMAIN;
const AUTH0_AUDIENCE = process.env.AUTH0_AUDIENCE;

const checkJwt = auth({
    audience: AUTH0_AUDIENCE,
    issuerBaseURL: `https://${AUTH0_DOMAIN}/`,
    tokenSigningAlg: 'RS256',
});


// Routes
app.get('/', (req, res) => {
    res.json({ message: 'Cruise0 API is running' });
});


app.get('/public', (req, res) => {
    res.json({ message: 'This is a public endpoint accessible to everyone.' });
});


// app.get('/profile', checkJwt, (req, res) => {
//     const payload = req.auth?.payload || {};

//     console.log("=== Auth0 Payload ===");
//     console.log(payload);

//     // Get IP address (trusting reverse proxies if needed)
//     const ip =
//         req.headers['x-forwarded-for']?.split(',')[0] ||
//         req.connection?.remoteAddress ||
//         req.socket?.remoteAddress ||
//         null;

//     console.log("Detected IP:", ip);

//     // Lookup GeoIP country
//     let geoCountry = null;
//     if (ip) {
//         const geo = geoip.lookup(ip);
//         console.log("GeoIP Lookup Result:", geo);
//         geoCountry = geo?.country || null; // ISO country code (e.g., 'US', 'IN')
//     }

//     console.log("Final Country:", geoCountry);

//     res.json({
//         message: 'Secure profile data',
//         sub: payload.sub,
//         scopes: payload.scope,
//         country:  geoCountry || null,
//     });
// });
app.get("/profile", checkJwt, async (req, res) => {
    const payload = req.auth?.payload || {};

    try {
        // Use the Auth0 Management API to get full user profile
        const managementToken = await getManagementApiToken();

        const userInfo = await axios.get(
            `https://dev-lob3yudig02xwdpw.us.auth0.com/api/v2/users/${payload.sub}`,
            {
                headers: {
                    Authorization: `Bearer ${managementToken}`,
                },
            }
        );

        const country =
            userInfo.data.user_metadata?.country || null;

        res.json({
            message: "Secure profile data",
            sub: payload.sub,
            scopes: payload.scope,
            country,
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch user profile" });
    }
});

async function getManagementApiToken() {
    const res = await axios.post(
        `https://dev-lob3yudig02xwdpw.us.auth0.com/oauth/token`,
        {
            client_id: process.env.AUTH0_MGMT_CLIENT_ID,
            client_secret: process.env.AUTH0_MGMT_CLIENT_SECRET,
            audience: AUTH0_AUDIENCE,
            grant_type: "client_credentials"
        }
    );
    return res.data.access_token;
}

// Start server
app.listen(PORT, () => {
    console.log(`API listening on http://localhost:${PORT}`);
});