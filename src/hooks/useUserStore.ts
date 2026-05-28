import { useState, useCallback, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { UserState, UserInfo } from '../types/user'
import { setUserStorage, getUserStorage, clearUserStorage, isLoginExpired } from '../utils/storage'
import { generateOpenid, wxLogin } from '../utils/auth'

// 初始状态
const initialState: UserState = {
  isLogin: false,
  openid: '',
  nickName: '',
  avatarUrl: '',
  loginTime: 0
}

export const useUserStore = () => {
  const [userState, setUserState] = useState<UserState>(initialState)

  // 初始化：检查本地存储的登录状态
  useEffect(() => {
    const storedData = getUserStorage()
    if (storedData) {
      // 检查是否过期
      if (isLoginExpired(storedData.loginTime)) {
        // 已过期，清除登录状态
        clearUserStorage()
        setUserState(initialState)
      } else {
        // 未过期，恢复登录状态
        setUserState({
          isLogin: true,
          openid: storedData.openid,
          nickName: storedData.nickName,
          avatarUrl: storedData.avatarUrl,
          loginTime: storedData.loginTime
        })
      }
    }
  }, [])

  // 登录
  const login = useCallback(async (): Promise<boolean> => {
    try {
      // 调用微信登录
      const code = await wxLogin()
      
      // 生成 openid
      const openid = generateOpenid(code)
      
      // 默认用户信息
      const defaultUserInfo = {
        nickName: '微信用户',
        avatarUrl: ''
      }
      
      const loginTime = Date.now()
      
      // 存储到本地
      setUserStorage({
        openid,
        nickName: defaultUserInfo.nickName,
        avatarUrl: defaultUserInfo.avatarUrl,
        loginTime
      })
      
      // 更新状态
      setUserState({
        isLogin: true,
        openid,
        nickName: defaultUserInfo.nickName,
        avatarUrl: defaultUserInfo.avatarUrl,
        loginTime
      })
      
      return true
    } catch (error) {
      console.error('登录失败:', error)
      Taro.showToast({ title: '登录失败，请重试', icon: 'none' })
      return false
    }
  }, [])

  // 退出登录
  const logout = useCallback(() => {
    clearUserStorage()
    setUserState(initialState)
    Taro.showToast({ title: '已退出登录', icon: 'success' })
  }, [])

  // 检查登录状态
  const checkLoginStatus = useCallback((): boolean => {
    if (!userState.isLogin) {
      return false
    }
    
    // 检查是否过期
    if (isLoginExpired(userState.loginTime)) {
      clearUserStorage()
      setUserState(initialState)
      return false
    }
    
    return true
  }, [userState.isLogin, userState.loginTime])

  // 更新用户信息
  const updateUserInfo = useCallback((info: UserInfo) => {
    if (!userState.isLogin) {
      return
    }
    
    // 更新存储
    setUserStorage({
      openid: userState.openid,
      nickName: info.nickName,
      avatarUrl: info.avatarUrl,
      loginTime: userState.loginTime
    })
    
    // 更新状态
    setUserState(prev => ({
      ...prev,
      nickName: info.nickName,
      avatarUrl: info.avatarUrl
    }))
  }, [userState.isLogin, userState.openid, userState.loginTime])

  return {
    ...userState,
    login,
    logout,
    checkLoginStatus,
    updateUserInfo
  }
}
