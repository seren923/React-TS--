import { Navigate } from 'react-router-dom'

interface Props {
  children: React.ReactNode
}

// 路由守卫：未登录 → 跳登录
const AuthGuard = ({ children }: Props) => {
  const token = localStorage.getItem('token')

  // 没token 去登录
  if (!token) {
    return <Navigate to="/login" replace />
  }

  // 有token 放行
  return children
}

export default AuthGuard