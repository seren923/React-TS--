import { createBrowserRouter } from 'react-router-dom'
import AppLayout from '@/layouts/Layout'
import AuthGuard from './AuthGuard'
import Home from '@/pages/Home'
import User from '@/pages/user/User'
import Option from '@/pages/option/Option'
import SR from '@/pages/SR'
import Account from '@/pages/account/Account'
import Userzy from '@/pages/user/Userzy'
import Userhz from '@/pages/user/Userhz'
import Optionbg from '@/pages/option/Optionbg'
import Optionwt from '@/pages/option/Optionwt'
import Accountcq from '@/pages/account/Accountcq'
import Accountls from '@/pages/account/Accountls'
import Login from '@/pages/login/Login'

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/',
    element: (<AuthGuard>
        <AppLayout />
      </AuthGuard>),
    children: [
      { path: '/', element: <Home /> },
      {
        path: '/user',
        element: <User />,
        children: [
          { path: '/user/zy', element: <Userzy /> },
          { path: '/user/hz', element: <Userhz /> }
        ]
      },
      { 
        path: '/option', 
        element: <Option />,
        children: [
          { path: '/option/bg', element: <Optionbg /> },
          { path: '/option/wt', element: <Optionwt /> }
        ] 
      },
      { path: '/sr', element: <SR /> },
      { 
        path: '/account', 
        element: <Account />,
        children: [
          { path: '/account/cq', element: <Accountcq /> },
          { path: '/account/ls', element: <Accountls /> }
        ] 
       },
    ],
  },
])

export default router