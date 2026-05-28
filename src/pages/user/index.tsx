import { useState } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Image } from '@tarojs/components'
import { Cell, Icon, Badge, Button, Avatar } from '@nutui/nutui-react-taro'
import './index.scss'

const orderMenu = [
  { id: 1, name: '待付款', icon: 'https://img11.360buyimg.com/jdphoto/s40x40_jfs/t1/122016/33/6657/2752/5f0692aaE870bf6af/2bd3e9c240c73a94.png', badge: 2 },
  { id: 2, name: '待发货', icon: 'https://img11.360buyimg.com/jdphoto/s40x40_jfs/t1/122016/33/6657/2752/5f0692aaE870bf6af/2bd3e9c240c73a94.png', badge: 0 },
  { id: 3, name: '待收货', icon: 'https://img11.360buyimg.com/jdphoto/s40x40_jfs/t1/122016/33/6657/2752/5f0692aaE870bf6af/2bd3e9c240c73a94.png', badge: 1 },
  { id: 4, name: '待评价', icon: 'https://img11.360buyimg.com/jdphoto/s40x40_jfs/t1/122016/33/6657/2752/5f0692aaE870bf6af/2bd3e9c240c73a94.png', badge: 0 },
  { id: 5, name: '退款/售后', icon: 'https://img11.360buyimg.com/jdphoto/s40x40_jfs/t1/122016/33/6657/2752/5f0692aaE870bf6af/2bd3e9c240c73a94.png', badge: 0 },
]

const serviceMenu = [
  { id: 1, name: '我的收藏', icon: 'star', color: '#ff6b6b' },
  { id: 2, name: '我的足迹', icon: 'clock', color: '#4ecdc4' },
  { id: 3, name: '地址管理', icon: 'location', color: '#45b7d1' },
  { id: 4, name: '客服中心', icon: 'service', color: '#96ceb4' },
  { id: 5, name: '优惠券', icon: 'coupon', color: '#ffeaa7' },
  { id: 6, name: '账户安全', icon: 'shield', color: '#dfe6e9' },
  { id: 7, name: '设置', icon: 'setting', color: '#74b9ff' },
  { id: 8, name: '关于我们', icon: 'info', color: '#a29bfe' },
]

export default function User() {
  const [isLogin, setIsLogin] = useState(false)
  const [userInfo, setUserInfo] = useState({
    nickName: '微信用户',
    avatarUrl: 'https://img11.360buyimg.com/jdphoto/s120x120_jfs/t1/122016/33/6657/2752/5f0692aaE870bf6af/2bd3e9c240c73a94.png'
  })

  const handleLogin = () => {
    Taro.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        setUserInfo(res.userInfo)
        setIsLogin(true)
        Taro.showToast({ title: '登录成功', icon: 'success' })
      },
      fail: () => {
        Taro.showToast({ title: '登录失败', icon: 'none' })
      }
    })
  }

  const handleMenuClick = (name: string) => {
    Taro.showToast({ title: `点击了${name}`, icon: 'none' })
  }

  return (
    <View className='user-page'>
      {/* 用户信息区域 */}
      <View className='user-header'>
        <View className='user-info'>
          <Avatar
            size='large'
            url={userInfo.avatarUrl}
            onClick={() => !isLogin && handleLogin()}
          />
          <View className='user-detail'>
            {isLogin ? (
              <>
                <Text className='user-name'>{userInfo.nickName}</Text>
                <Text className='user-level'>普通会员</Text>
              </>
            ) : (
              <Button
                type='primary'
                size='small'
                onClick={handleLogin}
              >
                立即登录
              </Button>
            )}
          </View>
        </View>
        <View className='user-stats'>
          <View className='stat-item'>
            <Text className='stat-num'>12</Text>
            <Text className='stat-label'>收藏</Text>
          </View>
          <View className='stat-item'>
            <Text className='stat-num'>5</Text>
            <Text className='stat-label'>足迹</Text>
          </View>
          <View className='stat-item'>
            <Text className='stat-num'>3</Text>
            <Text className='stat-label'>优惠券</Text>
          </View>
        </View>
      </View>

      {/* 订单区域 */}
      <View className='order-section'>
        <Cell
          title='我的订单'
          isLink
          linkSlot={<Text className='view-all'>查看全部 &gt;</Text>}
          onClick={() => handleMenuClick('我的订单')}
        />
        <View className='order-menu'>
          {orderMenu.map((item) => (
            <View
              key={item.id}
              className='order-item'
              onClick={() => handleMenuClick(item.name)}
            >
              <Badge value={item.badge} max={99}>
                <Image className='order-icon' src={item.icon} mode='aspectFit' />
              </Badge>
              <Text className='order-name'>{item.name}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 服务功能区域 */}
      <View className='service-section'>
        <View className='section-title'>我的服务</View>
        <View className='service-grid'>
          {serviceMenu.map((item) => (
            <View
              key={item.id}
              className='service-item'
              onClick={() => handleMenuClick(item.name)}
            >
              <View
                className='service-icon'
                style={{ backgroundColor: item.color }}
              >
                <Icon name={item.icon} size='20' color='#fff' />
              </View>
              <Text className='service-name'>{item.name}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 推荐卡片 */}
      <View className='recommend-card'>
        <View className='card-header'>
          <Text className='card-title'>会员特权</Text>
          <Text className='card-more'>了解更多 &gt;</Text>
        </View>
        <View className='privilege-list'>
          <View className='privilege-item'>
            <Icon name='discount' size='24' color='#fa2c19' />
            <Text className='privilege-name'>专属折扣</Text>
          </View>
          <View className='privilege-item'>
            <Icon name='gift' size='24' color='#fa2c19' />
            <Text className='privilege-name'>生日礼包</Text>
          </View>
          <View className='privilege-item'>
            <Icon name='diamond' size='24' color='#fa2c19' />
            <Text className='privilege-name'>积分翻倍</Text>
          </View>
        </View>
      </View>
    </View>
  )
}
