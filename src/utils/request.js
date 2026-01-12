import axios from "axios"
import { ElMessage } from "element-plus"
import { useUserStore } from "@/stores/user"
import router from '@/router/index'
const instance = axios.create({
    baseURL: 'http://pcapi-xiaotuxian-front-devtest.itheima.net', // Replace with your API base URL
    timeout: 5000, // Request timeout
})
//请求拦截器
instance.interceptors.request.use(config => {
    const userStore = useUserStore()
    const token = userStore.userinfo.token
    if(token){
      config.headers.Authorization = `Bearer ${token}`
    }
    // You can add headers or other configurations here
    return config
}, error => {
    return Promise.reject(error)
})
//响应拦截器
instance.interceptors.response.use(response => {

    return response.data
}, async error => {
  const userStore = useUserStore()
  ElMessage({
    type:'warning',
    message:error.response.data.message
  })
  if(error.response.status === 401){
    userStore.clearUserInfo()
        try {
                // 确保跳转到登录页
                await router.push('/login')
                // 强制刷新页面，确保状态被清空
                window.location.reload()
            } catch (routerError) {
                console.error('路由跳转失败:', routerError)
                // 如果路由跳转失败，直接修改URL
                window.location.href = '/login'
            }
  }
    return Promise.reject(error)
})
export default instance
