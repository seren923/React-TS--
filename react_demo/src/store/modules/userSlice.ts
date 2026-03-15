// import { createSlice } from '@reduxjs/toolkit';

// // 类型定义
// interface UserState {
//   token: string | null;
//   userInfo: {
//     id?: number;
//     username?: string;
//     role?: string;
//   } | null;
// }

// // 初始状态
// const initialState: UserState = {
//   token: localStorage.getItem('token') || null,
//   userInfo: JSON.parse(localStorage.getItem('userInfo') || 'null'),
// };

// const userSlice = createSlice({
//   name: 'user',
//   initialState,
//   reducers: {
//     // 登录成功设置用户信息
//     setUserInfo: (state, action: PayloadAction<UserState>) => {
//       state.token = action.payload.token;
//       state.userInfo = action.payload.userInfo;

//       // 持久化
//       localStorage.setItem('token', state.token || '');
//       localStorage.setItem('userInfo', JSON.stringify(state.userInfo));
//     },
//     // 退出登录
//     logout: (state) => {
//       state.token = null;
//       state.userInfo = null;
//       localStorage.clear();
//     },
//   },
// });

// // 导出方法
// export const { setUserInfo, logout } = userSlice.actions;
// export default userSlice.reducer;