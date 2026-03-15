import axios from 'axios'
import { message } from 'antd'
import { useNavigate } from 'react-router-dom'

// 创建 axios 实例
const request = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api', // 接口基础路径
  timeout: 15000, // 超时时间
  maxRedirects: 5,
})

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    // 每次请求自动带上 token
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器（最核心）
request.interceptors.response.use(
  (response) => {
    // 直接返回 data，页面不用每次解构
    return response.data
  },
  (error) => {
    // 统一错误处理
    const status = error.response?.status
    const navigate = useNavigate()

    switch (status) {
      case 401:
        // token 过期 → 跳登录
        message.error('登录已过期，请重新登录')
        localStorage.clear()
        navigate('/login')
        break
      case 403:
        message.error('没有权限')
        break
      case 500:
        message.error('服务器错误')
        break
      default:
        message.error(error.message || '请求失败')
    }

    return Promise.reject(error)
  }
)

export default request