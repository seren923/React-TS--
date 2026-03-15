import request from '@/utils/request'

// 长期账号
export const cqList = () => {
  return request.get('/1780940-1688889/demo/user/list')
}

// 临时账号
// export const lsList = (data: any) => {
//   return request.post('/user/login', data)
// }