import axios from "axios";


const api = axios.create({
    baseURL: process.env.BASE_URL,
    withCredentials: true, //to sends and receives HTTP-only JWT cookies
    headers: {
        "Content-Type": "application/json"
    }
})

export default api;