import axios from 'axios'

const request = axios.create({
  baseURL: '/api',
  timeout: 10000,
})

// 请求拦截器
request.interceptors.request.use(config => {
  // 加token
  return config
})

// 响应拦截器
request.interceptors.response.use(res => {
  return res.data
})

export default request