import Taro from '@tarojs/taro'
import { View, Text, Image } from '@tarojs/components'
import { Cell, Icon, Badge, Button, Avatar, Dialog } from '@nutui/nutui-react-taro'
import { useUserStore } from '../../hooks/useUserStore'
import './index.scss'

const orderMenu = [
  { id: 1, name: '待付款', icon: require('../../assets/images/user/order-icon.png'), badge: 2 },
  { id: 2, name: '待发货', icon: require('../../assets/images/user/order-icon.png'), badge: 0 },
  { id: 3, name: '待收货', icon: require('../../assets/images/user/order-icon.png'), badge: 1 },
  { id: 4, name: '待评价', icon: require('../../assets/images/user/order-icon.png'), badge: 0 },
  { id: 5, name: '退款/售后', icon: require('../../assets/images/user/order-icon.png'), badge: 0 },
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
  const { isLogin, nickName, avatarUrl, logout } = useUserStore()

  // 处理登录
  const handleLogin = () => {
    Taro.navigateTo({
      url: '/pages/login/index'
    })
  }

  // 处理退出登录
  const handleLogout = () => {
    Dialog.open('logout-dialog', {
      title: '确认退出',
      content: '退出后需要重新登录',
      onConfirm: () => {
        logout()
        Dialog.close('logout-dialog')
      },
      onCancel: () => {
        Dialog.close('logout-dialog')
      }
    })
  }

  const handleMenuClick = (name: string) => {
    Taro.showToast({ title: `点击了${name}`, icon: 'none' })
  }

  // 默认头像
  const defaultAvatar = require('../../assets/images/user/avatar.png')

  return (
    <View className='user-page'>
      {/* 用户信息区域 */}
      <View className='user-header'>
        <View className='user-info'>
          <Avatar
            size='large'
            url={avatarUrl || defaultAvatar}
            onClick={() => !isLogin && handleLogin()}
          />
          <View className='user-detail'>
            {isLogin ? (
              <>
                <Text className='user-name'>{nickName || '微信用户'}</Text>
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

      {/* 退出登录按钮 */}
      {isLogin && (
        <View className='logout-section'>
          <Button
            className='logout-btn'
            onClick={handleLogout}
          >
            退出登录
          </Button>
        </View>
      )}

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

      {/* 退出确认对话框 */}
      <Dialog id='logout-dialog' />
    </View>
  )
}
