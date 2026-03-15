import { Form, Input, Button, Card, message } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { loginApi } from '@/mock/login'
import './login.css'

const Login = () => {
  const navigate = useNavigate()

  // 登录提交
  const onFinish = async (values: { username: string; password: string }) => {
    const res = await loginApi(values)
    if (res.code === 200) {
      message.success('登录成功')
      // 保存 token + 用户信息
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('userInfo', JSON.stringify(res.data))
      // 跳首页
      navigate('/')
    } else {
      message.error(res.msg)
    }
  }

  return (
    <div className="login-page">
      <Card className="login-card">
        <h2 className="title">企业后台管理系统</h2>
        <Form onFinish={onFinish} autoComplete="off">
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入账号' }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="账号：admin"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="密码：123456"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large">
              登录
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default Login