import { useState } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Button, Input, Image } from '@tarojs/components'
import { useUserStore } from '../../hooks/useUserStore'
import './index.scss'

export default function Login() {
  const { login, updateUserInfo, isLogin } = useUserStore()
  const [nickName, setNickName] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')
  const [step, setStep] = useState<'login' | 'profile'>('login')

  // 处理微信登录
  const handleWxLogin = async () => {
    const success = await login()
    if (success) {
      setStep('profile')
    }
  }

  // 处理头像选择
  const onChooseAvatar = (e: any) => {
    const { avatarUrl } = e.detail
    setAvatarUrl(avatarUrl)
  }

  // 处理昵称输入
  const onNickNameChange = (e: any) => {
    setNickName(e.detail.value)
  }

  // 完成登录
  const handleComplete = () => {
    if (!nickName.trim()) {
      Taro.showToast({ title: '请输入昵称', icon: 'none' })
      return
    }

    updateUserInfo({
      nickName: nickName.trim(),
      avatarUrl
    })

    Taro.showToast({ title: '登录成功', icon: 'success' })
    
    // 延迟跳转
    setTimeout(() => {
      Taro.switchTab({ url: '/pages/user/index' })
    }, 1500)
  }

  // 跳过完善信息
  const handleSkip = () => {
    Taro.switchTab({ url: '/pages/user/index' })
  }

  return (
    <View className='login-page'>
      {step === 'login' ? (
        <View className='login-container'>
          <View className='login-header'>
            <Text className='login-title'>欢迎登录</Text>
            <Text className='login-subtitle'>登录后即可享受更多服务</Text>
          </View>

          <View className='login-content'>
            <Button
              className='wx-login-btn'
              type='primary'
              onClick={handleWxLogin}
            >
              <Text className='wx-icon'>💬</Text>
              <Text className='wx-text'>微信一键登录</Text>
            </Button>

            <View className='login-tips'>
              <Text className='tips-text'>登录即表示您同意《用户协议》和《隐私政策》</Text>
            </View>
          </View>
        </View>
      ) : (
        <View className='profile-container'>
          <View className='profile-header'>
            <Text className='profile-title'>完善个人信息</Text>
            <Text className='profile-subtitle'>选择头像，设置昵称</Text>
          </View>

          <View className='profile-form'>
            {/* 头像选择 */}
            <Button
              className='avatar-btn'
              openType='chooseAvatar'
              onChooseAvatar={onChooseAvatar}
            >
              {avatarUrl ? (
                <Image className='avatar-image' src={avatarUrl} mode='aspectFill' />
              ) : (
                <View className='avatar-placeholder'>
                  <Text className='avatar-icon'>📷</Text>
                  <Text className='avatar-text'>点击选择头像</Text>
                </View>
              )}
            </Button>

            {/* 昵称输入 */}
            <View className='nickname-section'>
              <Text className='nickname-label'>昵称</Text>
              <Input
                className='nickname-input'
                type='nickname'
                placeholder='请输入昵称'
                value={nickName}
                onInput={onNickNameChange}
              />
            </View>

            {/* 操作按钮 */}
            <Button
              className='complete-btn'
              type='primary'
              onClick={handleComplete}
            >
              完成
            </Button>

            <Button
              className='skip-btn'
              onClick={handleSkip}
            >
              跳过
            </Button>
          </View>
        </View>
      )}
    </View>
  )
}