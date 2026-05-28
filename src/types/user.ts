// 用户信息接口
export interface UserInfo {
  nickName: string
  avatarUrl: string
}

// 用户状态接口
export interface UserState {
  isLogin: boolean
  openid: string
  nickName: string
  avatarUrl: string
  loginTime: number
}

// 登录响应接口
export interface LoginResponse {
  code: string
  errMsg?: string
}

// 存储的用户数据
export interface StoredUserData {
  openid: string
  nickName: string
  avatarUrl: string
  loginTime: number
}
