import axios from "axios"
const instance = axios.create({
    baseURL: 'http://pcapi-xiaotuxian-front-devtest.itheima.net', // Replace with your API base URL
    timeout: 5000, // Request timeout
})
instance.interceptors.request.use(config => {
    // You can add headers or other configurations here
    return config
}, error => {
    return Promise.reject(error)
})

instance.interceptors.response.use(response => {
    return response.data
}, error => {
    return Promise.reject(error)
})
export default instance
