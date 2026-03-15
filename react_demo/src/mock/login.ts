// 模拟用户信息类型
export interface LoginParams {
  username: string
  password: string
}

export interface UserInfo {
  id: number
  username: string
  token: string
  role: 'admin' | 'user'
}

// 模拟登录请求
export const loginApi = (params: LoginParams): Promise<{ code: number; data: UserInfo; msg: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // 模拟账号密码验证
      if (params.username === 'admin' && params.password === '123456') {
        resolve({
          code: 200,
          data: {
            id: 1,
            username: 'admin',
            token: 'TOKEN-ADMIN-123456',
            role: 'admin',
          },
          msg: '登录成功',
        })
      } else {
        resolve({
          code: 500,
          data: {} as UserInfo,
          msg: '账号或密码错误',
        })
      }
    }, 300)
  })
}