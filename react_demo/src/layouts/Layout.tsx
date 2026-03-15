import React from 'react';

import { LaptopOutlined, NotificationOutlined, UserOutlined, SearchOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Breadcrumb, Layout, Menu, theme,message } from 'antd';
// import type { subType } from '@/types';
import { Outlet,useNavigate, useLocation } from 'react-router-dom';



const { Header, Sider } = Layout;

const items2= [
  {key:'/',label:'首页'},
  {
    key:'/account',
    icon: <UserOutlined />,
    label: '账号管理',
    children: [
      { key: '/account/cq', label: '长期账号' },
      { key: '/account/ls', label: '临时账号' } ]
  },
  {
    key:'/user',
    icon: <LaptopOutlined />,
    label: '人员管理',
    children: [
      { key: '/user/hz', label: '合作人员' },
      { key: '/user/zy', label: '自有人员' } ]
  },
  {
    key:'/option',
    icon: <NotificationOutlined />,
    label: '人员管理',
    children: [
      { key: '/option/bg', label: '变更单号' },
      { key: '/option/wt', label: '问题单号' } ]
  },
  {
    key:'/sr',
    icon: <SearchOutlined />,
    label: '风险管理',
  },
]

const items1: MenuProps['items'] = ['首页', '用户设置'].map((key) => ({
  key,
  label: `${key}`,
}));

const App: React.FC = () => {
  const {
    token: { colorBgContainer },
  } = theme.useToken();
const navigate = useNavigate()
const location = useLocation()

const logout = () => {
  localStorage.clear()
  navigate('/login')
  message.success('退出成功')
}

  return (
    <Layout>
      <Header style={{ display: 'flex', alignItems: 'center' }}>
        <div className="demo-logo" />
        <Menu
          theme="dark"
          mode="horizontal"
          defaultSelectedKeys={['2']}
          items={items1}
          style={{ flex: 1, minWidth: 0 }}
          
        />
        <div style={{color:'#fff'}} onClick={logout}>退出登录</div>
      </Header>
      <Layout>
        <Sider width={200} style={{ background: colorBgContainer }}>
          <Menu
            mode="inline"
            defaultSelectedKeys={['1']}
            defaultOpenKeys={['sub1']}
            style={{ height: '100%', borderInlineEnd: 0 }}
            items={items2}
            selectedKeys={[location.pathname]}
            onClick={({ key }) => navigate(key)}
          />
        </Sider>
        <Layout style={{ padding: '0 24px 24px' }}>
          <Breadcrumb
            items={[{ title: 'Home' }, { title: 'List' }, { title: 'App' }]}
            style={{ margin: '16px 0' }}
          />
          <div
            style={{
              padding: 24,
              margin: 0,
              minHeight: 280,
              background: '#fff',
            }}
          >
            {/* 把样式写在 div 上，Outlet 放里面 */}
            <Outlet />
          </div>
        </Layout>
      </Layout>
    </Layout>
  );
};

export default App;