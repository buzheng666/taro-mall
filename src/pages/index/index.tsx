import { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import {
  SearchBar,
  Swiper,
  SwiperItem,
  Grid,
  GridItem,
  Price,
  Tag,
  Button
} from '@nutui/nutui-react-taro'
import './index.scss'

// 模拟数据
const bannerList = [
  { id: 1, image: 'https://img10.360buyimg.com/babel/s700x360_jfs/t1/213455/16/15257/223191/6231e60dEdd97bfa8/1e114fda9c7e417b.jpg!q70!cc_1x1' },
  { id: 2, image: 'https://img11.360buyimg.com/pop/s700x360_jfs/t1/208649/30/15644/223185/6231e62dE8b4d8a0f/3c3c5b6e9c7e417b.jpg!q70!cc_1x1' },
  { id: 3, image: 'https://img12.360buyimg.com/pop/s700x360_jfs/t1/110520/15/24683/223191/6231e60dEdd97bfa8/1e114fda9c7e417b.jpg!q70!cc_1x1' },
]

const categoryList = [
  { id: 1, name: '手机数码', icon: 'https://img11.360buyimg.com/focus/s140x140_jfs/t1/131027/4/23790/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
  { id: 2, name: '电脑办公', icon: 'https://img13.360buyimg.com/focus/s140x140_jfs/t1/110520/15/24683/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
  { id: 3, name: '家用电器', icon: 'https://img10.360buyimg.com/focus/s140x140_jfs/t1/213455/16/15257/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
  { id: 4, name: '服饰内衣', icon: 'https://img11.360buyimg.com/focus/s140x140_jfs/t1/208649/30/15644/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
  { id: 5, name: '美妆护肤', icon: 'https://img12.360buyimg.com/focus/s140x140_jfs/t1/131027/4/23790/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
  { id: 6, name: '运动户外', icon: 'https://img13.360buyimg.com/focus/s140x140_jfs/t1/110520/15/24683/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
  { id: 7, name: '食品生鲜', icon: 'https://img10.360buyimg.com/focus/s140x140_jfs/t1/213455/16/15257/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
  { id: 8, name: '家居日用', icon: 'https://img11.360buyimg.com/focus/s140x140_jfs/t1/208649/30/15644/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
]

const goodsList = [
  { id: 1, title: 'Apple iPhone 14 Pro Max 256GB 暗紫色', price: 8999, originalPrice: 9999, image: 'https://img10.360buyimg.com/n1/s450x450_jfs/t1/196317/32/13733/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg', tag: '热销' },
  { id: 2, title: '小米13 Pro 12GB+256GB 陶瓷白', price: 4999, originalPrice: 5499, image: 'https://img11.360buyimg.com/n1/s450x450_jfs/t1/208649/30/15644/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg', tag: '新品' },
  { id: 3, title: '华为Mate 60 Pro 12GB+512GB 雅川青', price: 6999, originalPrice: 7999, image: 'https://img12.360buyimg.com/n1/s450x450_jfs/t1/131027/4/23790/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg', tag: '爆款' },
  { id: 4, title: '索尼WH-1000XM5 头戴式降噪耳机', price: 2499, originalPrice: 2999, image: 'https://img13.360buyimg.com/n1/s450x450_jfs/t1/110520/15/24683/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg', tag: '特惠' },
  { id: 5, title: '戴森V15 Detect Fluffy无绳吸尘器', price: 4990, originalPrice: 5990, image: 'https://img10.360buyimg.com/n1/s450x450_jfs/t1/196317/32/13733/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg', tag: '推荐' },
  { id: 6, title: 'Nintendo Switch OLED版 游戏机', price: 2099, originalPrice: 2599, image: 'https://img11.360buyimg.com/n1/s450x450_jfs/t1/208649/30/15644/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg', tag: '热销' },
]

export default function Index() {
  const [searchValue, setSearchValue] = useState('')

  useEffect(() => {
    Taro.setNavigationBarTitle({ title: '商城首页' })
  }, [])

  const onSearch = (value: string) => {
    Taro.navigateTo({
      url: `/pages/search/index?keyword=${value}`
    })
  }

  const goToDetail = (id: number) => {
    Taro.navigateTo({
      url: `/pages/goods-detail/index?id=${id}`
    })
  }

  const goToCategory = (id: number) => {
    Taro.switchTab({
      url: '/pages/category/index'
    })
  }

  return (
    <View className='index-page'>
      {/* 搜索栏 */}
      <View className='search-header'>
        <SearchBar
          value={searchValue}
          placeholder='搜索商品'
          onChange={(value) => setSearchValue(value)}
          onSearch={onSearch}
        />
      </View>

      <ScrollView scrollY className='content-scroll'>
        {/* 轮播图 */}
        <View className='banner-section'>
          <Swiper
            height={150}
            autoPlay
            loop
            indicator
          >
            {bannerList.map((item) => (
              <SwiperItem key={item.id}>
                <Image
                  className='banner-image'
                  src={item.image}
                  mode='aspectFill'
                />
              </SwiperItem>
            ))}
          </Swiper>
        </View>

        {/* 分类入口 */}
        <View className='category-section'>
          <Grid columns={4}>
            {categoryList.map((item) => (
              <GridItem
                key={item.id}
                text={item.name}
                onClick={() => goToCategory(item.id)}
              >
                <Image className='category-icon' src={item.icon} mode='aspectFit' />
              </GridItem>
            ))}
          </Grid>
        </View>

        {/* 秒杀专区 */}
        <View className='section flash-sale'>
          <View className='section-header'>
            <Text className='section-title'>限时秒杀</Text>
            <Text className='section-more'>更多 ></Text>
          </View>
          <ScrollView scrollX className='flash-list'>
            {goodsList.slice(0, 4).map((item) => (
              <View key={item.id} className='flash-item' onClick={() => goToDetail(item.id)}>
                <Image className='flash-image' src={item.image} mode='aspectFill' />
                <Price price={item.price} size='small' needSymbol thousands />
                <Text className='flash-original'>¥{item.originalPrice}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* 推荐商品 */}
        <View className='section goods-section'>
          <View className='section-header'>
            <Text className='section-title'>为你推荐</Text>
          </View>
          <View className='goods-grid'>
            {goodsList.map((item) => (
              <View key={item.id} className='goods-item' onClick={() => goToDetail(item.id)}>
                <Image className='goods-image' src={item.image} mode='aspectFill' />
                <View className='goods-info'>
                  <Tag type='danger' size='small'>{item.tag}</Tag>
                  <Text className='goods-title'>{item.title}</Text>
                  <View className='goods-price-row'>
                    <Price price={item.price} size='normal' needSymbol thousands />
                    <Text className='goods-original'>¥{item.originalPrice}</Text>
                  </View>
                  <Button
                    type='primary'
                    size='small'
                    className='add-cart-btn'
                    onClick={(e) => {
                      e.stopPropagation()
                      Taro.showToast({ title: '已加入购物车', icon: 'success' })
                    }}
                  >
                    加入购物车
                  </Button>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  )
}
