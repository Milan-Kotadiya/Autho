import axios from "axios";

// Change to your backend URL
const API_BASE_URL = process.env.REACT_APP_SERVER_BASE_URL;

const AxiosInstance = axios.create({
    baseURL: API_BASE_URL,
});

export default AxiosInstance;