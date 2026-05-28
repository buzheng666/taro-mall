import { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import { Price, Tag, Button, Swiper, SwiperItem, Icon } from '@nutui/nutui-react-taro'
import './index.scss'

const goodsDetail = {
  id: 1,
  title: 'Apple iPhone 14 Pro Max 256GB 暗紫色',
  subtitle: 'A16仿生芯片 | 4800万像素主摄 | 灵动岛',
  price: 8999,
  originalPrice: 9999,
  sales: 10000,
  stock: 999,
  images: [
    'https://img10.360buyimg.com/n1/s450x450_jfs/t1/196317/32/13733/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg',
    'https://img11.360buyimg.com/n1/s450x450_jfs/t1/208649/30/15644/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg',
    'https://img12.360buyimg.com/n1/s450x450_jfs/t1/131027/4/23790/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg',
  ],
  specs: [
    { name: '颜色', options: ['暗紫色', '深空黑色', '银色', '金色'] },
    { name: '存储容量', options: ['128GB', '256GB', '512GB', '1TB'] },
  ],
  services: ['7天无理由退货', '官方正品保证', '顺丰包邮'],
}

export default function GoodsDetail() {
  const [selectedSpecs, setSelectedSpecs] = useState<Record<string, string>>({
    '颜色': '暗紫色',
    '存储容量': '256GB',
  })
  const [num, setNum] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)

  useEffect(() => {
    const id = Taro.getCurrentInstance().router?.params?.id
    console.log('商品ID:', id)
  }, [])

  const selectSpec = (specName: string, option: string) => {
    setSelectedSpecs({ ...selectedSpecs, [specName]: option })
  }

  const addToCart = () => {
    Taro.showToast({ title: '已加入购物车', icon: 'success' })
  }

  const buyNow = () => {
    Taro.showToast({ title: '立即购买', icon: 'none' })
  }

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite)
    Taro.showToast({ title: isFavorite ? '取消收藏' : '收藏成功', icon: 'none' })
  }

  return (
    <View className='goods-detail-page'>
      <ScrollView scrollY className='content-scroll'>
        {/* 商品轮播图 */}
        <View className='goods-swiper'>
          <Swiper height={375} autoPlay loop indicator>
            {goodsDetail.images.map((image, index) => (
              <SwiperItem key={index}>
                <Image className='swiper-image' src={image} mode='aspectFill' />
              </SwiperItem>
            ))}
          </Swiper>
        </View>

        {/* 价格信息 */}
        <View className='price-section'>
          <View className='price-row'>
            <Price price={goodsDetail.price} size='large' needSymbol thousands />
            <Text className='original-price'>¥{goodsDetail.originalPrice}</Text>
            <Tag type='danger'>热销</Tag>
          </View>
          <View className='sales-info'>
            <Text className='sales-text'>已售 {goodsDetail.sales}+</Text>
            <Text className='stock-text'>库存 {goodsDetail.stock}</Text>
          </View>
        </View>

        {/* 商品标题 */}
        <View className='goods-info-section'>
          <Text className='goods-title'>{goodsDetail.title}</Text>
          <Text className='goods-subtitle'>{goodsDetail.subtitle}</Text>
        </View>

        {/* 服务说明 */}
        <View className='service-section'>
          <View className='service-list'>
            {goodsDetail.services.map((service, index) => (
              <View key={index} className='service-item'>
                <Icon name='checklist' size='12' color='#fa2c19' />
                <Text className='service-text'>{service}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 规格选择 */}
        <View className='spec-section'>
          {goodsDetail.specs.map((spec) => (
            <View key={spec.name} className='spec-row'>
              <Text className='spec-name'>{spec.name}</Text>
              <View className='spec-options'>
                {spec.options.map((option) => (
                  <View
                    key={option}
                    className={`spec-option ${selectedSpecs[spec.name] === option ? 'active' : ''}`}
                    onClick={() => selectSpec(spec.name, option)}
                  >
                    <Text className='option-text'>{option}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}

          {/* 数量选择 */}
          <View className='spec-row'>
            <Text className='spec-name'>数量</Text>
            <View className='num-control'>
              <Text
                className='num-btn'
                onClick={() => num > 1 && setNum(num - 1)}
              >-</Text>
              <Text className='num-value'>{num}</Text>
              <Text
                className='num-btn'
                onClick={() => num < 99 && setNum(num + 1)}
              >+</Text>
            </View>
          </View>
        </View>

        {/* 商品详情 */}
        <View className='detail-section'>
          <View className='section-title'>商品详情</View>
          <View className='detail-content'>
            <Image
              className='detail-image'
              src='https://img10.360buyimg.com/imgzone/jfs/t1/196317/32/13733/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg'
              mode='widthFix'
            />
          </View>
        </View>
      </ScrollView>

      {/* 底部操作栏 */}
      <View className='bottom-bar'>
        <View className='action-icons'>
          <View className='action-item' onClick={() => Taro.switchTab({ url: '/pages/index/index' })}>
            <Icon name='home' size='20' color='#666' />
            <Text className='action-text'>首页</Text>
          </View>
          <View className='action-item' onClick={() => Taro.switchTab({ url: '/pages/cart/index' })}>
            <Icon name='cart' size='20' color='#666' />
            <Text className='action-text'>购物车</Text>
          </View>
          <View className='action-item' onClick={toggleFavorite}>
            <Icon name={isFavorite ? 'star-fill' : 'star'} size='20' color={isFavorite ? '#fa2c19' : '#666'} />
            <Text className='action-text'>收藏</Text>
          </View>
        </View>
        <View className='action-btns'>
          <Button
            type='warning'
            className='cart-btn'
            onClick={addToCart}
          >
            加入购物车
          </Button>
          <Button
            type='primary'
            className='buy-btn'
            onClick={buyNow}
          >
            立即购买
          </Button>
        </View>
      </View>
    </View>
  )
}
