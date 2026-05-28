import { useState } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import { SideNavBar, SideNavBarItem, Price, Tag } from '@nutui/nutui-react-taro'
import './index.scss'

const categoryData = [
  {
    id: 1,
    name: '手机数码',
    children: [
      { id: 11, name: '手机', image: 'https://img10.360buyimg.com/focus/s140x140_jfs/t1/213455/16/15257/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 12, name: '平板电脑', image: 'https://img11.360buyimg.com/focus/s140x140_jfs/t1/208649/30/15644/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 13, name: '耳机', image: 'https://img12.360buyimg.com/focus/s140x140_jfs/t1/131027/4/23790/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 14, name: '智能手表', image: 'https://img13.360buyimg.com/focus/s140x140_jfs/t1/110520/15/24683/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 15, name: '充电器', image: 'https://img10.360buyimg.com/focus/s140x140_jfs/t1/213455/16/15257/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 16, name: '数据线', image: 'https://img11.360buyimg.com/focus/s140x140_jfs/t1/208649/30/15644/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
    ]
  },
  {
    id: 2,
    name: '电脑办公',
    children: [
      { id: 21, name: '笔记本电脑', image: 'https://img12.360buyimg.com/focus/s140x140_jfs/t1/131027/4/23790/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 22, name: '台式机', image: 'https://img13.360buyimg.com/focus/s140x140_jfs/t1/110520/15/24683/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 23, name: '显示器', image: 'https://img10.360buyimg.com/focus/s140x140_jfs/t1/213455/16/15257/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 24, name: '键盘鼠标', image: 'https://img11.360buyimg.com/focus/s140x140_jfs/t1/208649/30/15644/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 25, name: '打印机', image: 'https://img12.360buyimg.com/focus/s140x140_jfs/t1/131027/4/23790/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 26, name: '路由器', image: 'https://img13.360buyimg.com/focus/s140x140_jfs/t1/110520/15/24683/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
    ]
  },
  {
    id: 3,
    name: '家用电器',
    children: [
      { id: 31, name: '电视', image: 'https://img10.360buyimg.com/focus/s140x140_jfs/t1/213455/16/15257/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 32, name: '空调', image: 'https://img11.360buyimg.com/focus/s140x140_jfs/t1/208649/30/15644/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 33, name: '冰箱', image: 'https://img12.360buyimg.com/focus/s140x140_jfs/t1/131027/4/23790/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 34, name: '洗衣机', image: 'https://img13.360buyimg.com/focus/s140x140_jfs/t1/110520/15/24683/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 35, name: '吸尘器', image: 'https://img10.360buyimg.com/focus/s140x140_jfs/t1/213455/16/15257/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 36, name: '空气净化器', image: 'https://img11.360buyimg.com/focus/s140x140_jfs/t1/208649/30/15644/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
    ]
  },
  {
    id: 4,
    name: '服饰内衣',
    children: [
      { id: 41, name: '男装', image: 'https://img12.360buyimg.com/focus/s140x140_jfs/t1/131027/4/23790/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 42, name: '女装', image: 'https://img13.360buyimg.com/focus/s140x140_jfs/t1/110520/15/24683/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 43, name: '童装', image: 'https://img10.360buyimg.com/focus/s140x140_jfs/t1/213455/16/15257/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 44, name: '内衣', image: 'https://img11.360buyimg.com/focus/s140x140_jfs/t1/208649/30/15644/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 45, name: '配饰', image: 'https://img12.360buyimg.com/focus/s140x140_jfs/t1/131027/4/23790/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 46, name: '箱包', image: 'https://img13.360buyimg.com/focus/s140x140_jfs/t1/110520/15/24683/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
    ]
  },
  {
    id: 5,
    name: '美妆护肤',
    children: [
      { id: 51, name: '面部护肤', image: 'https://img10.360buyimg.com/focus/s140x140_jfs/t1/213455/16/15257/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 52, name: '彩妆', image: 'https://img11.360buyimg.com/focus/s140x140_jfs/t1/208649/30/15644/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 53, name: '香水', image: 'https://img12.360buyimg.com/focus/s140x140_jfs/t1/131027/4/23790/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 54, name: '美发护发', image: 'https://img13.360buyimg.com/focus/s140x140_jfs/t1/110520/15/24683/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 55, name: '身体护理', image: 'https://img10.360buyimg.com/focus/s140x140_jfs/t1/213455/16/15257/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 56, name: '美容仪器', image: 'https://img11.360buyimg.com/focus/s140x140_jfs/t1/208649/30/15644/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
    ]
  },
  {
    id: 6,
    name: '运动户外',
    children: [
      { id: 61, name: '运动鞋包', image: 'https://img12.360buyimg.com/focus/s140x140_jfs/t1/131027/4/23790/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 62, name: '运动服饰', image: 'https://img13.360buyimg.com/focus/s140x140_jfs/t1/110520/15/24683/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 63, name: '健身器材', image: 'https://img10.360buyimg.com/focus/s140x140_jfs/t1/213455/16/15257/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 64, name: '户外装备', image: 'https://img11.360buyimg.com/focus/s140x140_jfs/t1/208649/30/15644/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 65, name: '骑行运动', image: 'https://img12.360buyimg.com/focus/s140x140_jfs/t1/131027/4/23790/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 66, name: '游泳用品', image: 'https://img13.360buyimg.com/focus/s140x140_jfs/t1/110520/15/24683/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
    ]
  },
  {
    id: 7,
    name: '食品生鲜',
    children: [
      { id: 71, name: '水果', image: 'https://img10.360buyimg.com/focus/s140x140_jfs/t1/213455/16/15257/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 72, name: '蔬菜', image: 'https://img11.360buyimg.com/focus/s140x140_jfs/t1/208649/30/15644/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 73, name: '肉禽蛋品', image: 'https://img12.360buyimg.com/focus/s140x140_jfs/t1/131027/4/23790/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 74, name: '海鲜水产', image: 'https://img13.360buyimg.com/focus/s140x140_jfs/t1/110520/15/24683/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 75, name: '休闲食品', image: 'https://img10.360buyimg.com/focus/s140x140_jfs/t1/213455/16/15257/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 76, name: '饮料冲调', image: 'https://img11.360buyimg.com/focus/s140x140_jfs/t1/208649/30/15644/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
    ]
  },
  {
    id: 8,
    name: '家居日用',
    children: [
      { id: 81, name: '家纺', image: 'https://img12.360buyimg.com/focus/s140x140_jfs/t1/131027/4/23790/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 82, name: '灯具', image: 'https://img13.360buyimg.com/focus/s140x140_jfs/t1/110520/15/24683/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 83, name: '生活日用', image: 'https://img10.360buyimg.com/focus/s140x140_jfs/t1/213455/16/15257/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 84, name: '收纳用品', image: 'https://img11.360buyimg.com/focus/s140x140_jfs/t1/208649/30/15644/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 85, name: '清洁用品', image: 'https://img12.360buyimg.com/focus/s140x140_jfs/t1/131027/4/23790/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
      { id: 86, name: '厨具', image: 'https://img13.360buyimg.com/focus/s140x140_jfs/t1/110520/15/24683/6709/6231e6a2Edd97bfa8/1e114fda9c7e417b.png' },
    ]
  },
]

const recommendGoods = [
  { id: 1, title: 'Apple iPhone 14 Pro Max', price: 8999, image: 'https://img10.360buyimg.com/n1/s450x450_jfs/t1/196317/32/13733/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg', tag: '热销' },
  { id: 2, title: '小米13 Pro 12GB+256GB', price: 4999, image: 'https://img11.360buyimg.com/n1/s450x450_jfs/t1/208649/30/15644/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg', tag: '新品' },
  { id: 3, title: '华为Mate 60 Pro', price: 6999, image: 'https://img12.360buyimg.com/n1/s450x450_jfs/t1/131027/4/23790/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg', tag: '爆款' },
  { id: 3, title: '索尼WH-1000XM5', price: 2499, image: 'https://img13.360buyimg.com/n1/s450x450_jfs/t1/110520/15/24683/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg', tag: '特惠' },
]

export default function Category() {
  const [activeId, setActiveId] = useState(1)

  const currentCategory = categoryData.find(item => item.id === activeId)

  const goToSearch = (categoryName: string) => {
    Taro.navigateTo({
      url: `/pages/search/index?keyword=${categoryName}`
    })
  }

  return (
    <View className='category-page'>
      <View className='category-layout'>
        {/* 左侧导航 */}
        <View className='left-nav'>
          <ScrollView scrollY className='nav-scroll'>
            {categoryData.map((item) => (
              <View
                key={item.id}
                className={`nav-item ${activeId === item.id ? 'active' : ''}`}
                onClick={() => setActiveId(item.id)}
              >
                <Text className='nav-text'>{item.name}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* 右侧内容 */}
        <View className='right-content'>
          <ScrollView scrollY className='content-scroll'>
            {/* 子分类 */}
            <View className='sub-category'>
              <View className='category-title'>{currentCategory?.name}</View>
              <View className='sub-grid'>
                {currentCategory?.children.map((child) => (
                  <View
                    key={child.id}
                    className='sub-item'
                    onClick={() => goToSearch(child.name)}
                  >
                    <Image className='sub-image' src={child.image} mode='aspectFit' />
                    <Text className='sub-name'>{child.name}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* 推荐商品 */}
            <View className='recommend-section'>
              <View className='section-title'>热门推荐</View>
              <View className='goods-list'>
                {recommendGoods.map((goods) => (
                  <View key={goods.id} className='goods-item'>
                    <Image className='goods-image' src={goods.image} mode='aspectFill' />
                    <View className='goods-info'>
                      <Tag type='danger'>{goods.tag}</Tag>
                      <Text className='goods-title'>{goods.title}</Text>
                      <Price price={goods.price} size='normal' needSymbol thousands />
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </View>
  )
}
