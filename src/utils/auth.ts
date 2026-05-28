import Taro from '@tarojs/taro'

// 生成简单的 hash 作为 openid 模拟
export const generateOpenid = (code: string): string => {
  let hash = 0
  for (let i = 0; i < code.length; i++) {
    const char = code.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return `user_${Math.abs(hash).toString(16)}`
}

// 调用微信登录
export const wxLogin = (): Promise<string> => {
  return new Promise((resolve, reject) => {
    Taro.login({
      success: (res) => {
        if (res.code) {
          resolve(res.code)
        } else {
          reject(new Error(res.errMsg || '登录失败'))
        }
      },
      fail: (err) => {
        reject(err)
      }
    })
  })
}

// 检查登录状态
export const checkLoginStatus = async (): Promise<boolean> => {
  try {
    const res = await Taro.checkSession()
    return true
  } catch (error) {
    return false
  }
}
