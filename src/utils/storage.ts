import Taro from '@tarojs/taro'

const USER_STORAGE_KEY = 'user_info'
const LOGIN_EXPIRE_DAYS = 7

// 存储用户信息
export const setUserStorage = (data: {
  openid: string
  nickName: string
  avatarUrl: string
  loginTime: number
}): void => {
  try {
    Taro.setStorageSync(USER_STORAGE_KEY, data)
  } catch (error) {
    console.error('存储用户信息失败:', error)
  }
}

// 获取用户信息
export const getUserStorage = (): {
  openid: string
  nickName: string
  avatarUrl: string
  loginTime: number
} | null => {
  try {
    const data = Taro.getStorageSync(USER_STORAGE_KEY)
    return data || null
  } catch (error) {
    console.error('读取用户信息失败:', error)
    return null
  }
}

// 清除用户信息
export const clearUserStorage = (): void => {
  try {
    Taro.removeStorageSync(USER_STORAGE_KEY)
  } catch (error) {
    console.error('清除用户信息失败:', error)
  }
}

// 检查登录是否过期
export const isLoginExpired = (loginTime: number): boolean => {
  const now = Date.now()
  const expireTime = loginTime + LOGIN_EXPIRE_DAYS * 24 * 60 * 60 * 1000
  return now > expireTime
}
