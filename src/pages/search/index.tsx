import { useState, useEffect } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import { SearchBar, Price, Tag, Button, Empty } from '@nutui/nutui-react-taro'
import './index.scss'

const hotSearch = ['iPhone 14', '小米13', '华为Mate60', 'AirPods', 'iPad', '戴森吸尘器']

const historySearch = ['手机', '耳机', '笔记本电脑']

const searchResults = [
  { id: 1, title: 'Apple iPhone 14 Pro Max 256GB 暗紫色', price: 8999, originalPrice: 9999, image: 'https://img10.360buyimg.com/n1/s450x450_jfs/t1/196317/32/13733/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg', tag: '热销', sales: 10000 },
  { id: 2, title: '小米13 Pro 12GB+256GB 陶瓷白', price: 4999, originalPrice: 5499, image: 'https://img11.360buyimg.com/n1/s450x450_jfs/t1/208649/30/15644/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg', tag: '新品', sales: 5000 },
  { id: 3, title: '华为Mate 60 Pro 12GB+512GB 雅川青', price: 6999, originalPrice: 7999, image: 'https://img12.360buyimg.com/n1/s450x450_jfs/t1/131027/4/23790/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg', tag: '爆款', sales: 8000 },
]

export default function Search() {
  const [searchValue, setSearchValue] = useState('')
  const [hasSearched, setHasSearched] = useState(false)
  const [history, setHistory] = useState<string[]>(historySearch)

  useEffect(() => {
    const keyword = Taro.getCurrentInstance().router?.params?.keyword
    if (keyword) {
      setSearchValue(keyword)
      handleSearch(keyword)
    }
  }, [])

  const handleSearch = (value: string) => {
    if (!value.trim()) return
    setHasSearched(true)
    if (!history.includes(value)) {
      setHistory([value, ...history].slice(0, 10))
    }
  }

  const clearHistory = () => {
    Taro.showModal({
      title: '提示',
      content: '确定清空搜索历史吗？',
      success: (res) => {
        if (res.confirm) {
          setHistory([])
        }
      }
    })
  }

  const goToDetail = (id: number) => {
    Taro.navigateTo({
      url: `/pages/goods-detail/index?id=${id}`
    })
  }

  return (
    <View className='search-page'>
      {/* 搜索栏 */}
      <View className='search-header'>
        <SearchBar
          value={searchValue}
          placeholder='搜索商品'
          onChange={(value) => setSearchValue(value)}
          onSearch={handleSearch}
          onClear={() => {
            setSearchValue('')
            setHasSearched(false)
          }}
        />
      </View>

      {!hasSearched ? (
        <ScrollView scrollY className='search-content'>
          {/* 热门搜索 */}
          <View className='search-section'>
            <View className='section-header'>
              <Text className='section-title'>热门搜索</Text>
            </View>
            <View className='tag-list'>
              {hotSearch.map((item, index) => (
                <View
                  key={index}
                  className='tag-item hot'
                  onClick={() => {
                    setSearchValue(item)
                    handleSearch(item)
                  }}
                >
                  <Text className='tag-text'>{item}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* 搜索历史 */}
          {history.length > 0 && (
            <View className='search-section'>
              <View className='section-header'>
                <Text className='section-title'>搜索历史</Text>
                <Text className='clear-btn' onClick={clearHistory}>清空</Text>
              </View>
              <View className='tag-list'>
                {history.map((item, index) => (
                  <View
                    key={index}
                    className='tag-item'
                    onClick={() => {
                      setSearchValue(item)
                      handleSearch(item)
                    }}
                  >
                    <Text className='tag-text'>{item}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}
        </ScrollView>
      ) : (
        <View className='result-content'>
          {searchResults.length > 0 ? (
            <View className='goods-list'>
              {searchResults.map((item) => (
                <View key={item.id} className='goods-item' onClick={() => goToDetail(item.id)}>
                  <Image className='goods-image' src={item.image} mode='aspectFill' />
                  <View className='goods-info'>
                    <Tag type='danger'>{item.tag}</Tag>
                    <Text className='goods-title'>{item.title}</Text>
                    <View className='goods-price-row'>
                      <Price price={item.price} size='normal' needSymbol thousands />
                      <Text className='goods-original'>¥{item.originalPrice}</Text>
                    </View>
                    <Text className='goods-sales'>已售 {item.sales}+</Text>
                  </View>
                </View>
              ))}
            </View>
          ) : (
            <Empty description='暂无搜索结果' />
          )}
        </View>
      )}
    </View>
  )
}
