import { useState } from 'react'
import Taro from '@tarojs/taro'
import { View, Text, Image, Checkbox } from '@tarojs/components'
import { Button, Price, Empty, Swipe } from '@nutui/nutui-react-taro'
import './index.scss'

interface CartItem {
  id: number
  title: string
  spec: string
  price: number
  num: number
  image: string
  selected: boolean
}

const mockCartData: CartItem[] = [
  {
    id: 1,
    title: 'Apple iPhone 14 Pro Max 256GB 暗紫色',
    spec: '暗紫色, 256GB',
    price: 8999,
    num: 1,
    image: 'https://img10.360buyimg.com/n1/s450x450_jfs/t1/196317/32/13733/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg',
    selected: false,
  },
  {
    id: 2,
    title: '小米13 Pro 12GB+256GB 陶瓷白',
    spec: '陶瓷白, 12GB+256GB',
    price: 4999,
    num: 2,
    image: 'https://img11.360buyimg.com/n1/s450x450_jfs/t1/208649/30/15644/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg',
    selected: false,
  },
  {
    id: 3,
    title: '索尼WH-1000XM5 头戴式降噪耳机',
    spec: '黑色',
    price: 2499,
    num: 1,
    image: 'https://img13.360buyimg.com/n1/s450x450_jfs/t1/110520/15/24683/148238/60f4ea28Edd97bfa8/1e114fda9c7e417b.jpg',
    selected: false,
  },
]

export default function Cart() {
  const [cartList, setCartList] = useState<CartItem[]>(mockCartData)
  const [isEdit, setIsEdit] = useState(false)

  const selectedItems = cartList.filter(item => item.selected)
  const isAllSelected = cartList.length > 0 && cartList.every(item => item.selected)
  const totalPrice = selectedItems.reduce((sum, item) => sum + item.price * item.num, 0)
  const totalCount = selectedItems.reduce((sum, item) => sum + item.num, 0)

  const toggleSelectAll = () => {
    const newSelected = !isAllSelected
    setCartList(cartList.map(item => ({ ...item, selected: newSelected })))
  }

  const toggleSelectItem = (id: number) => {
    setCartList(cartList.map(item =>
      item.id === id ? { ...item, selected: !item.selected } : item
    ))
  }

  const updateNum = (id: number, num: number) => {
    setCartList(cartList.map(item =>
      item.id === id ? { ...item, num } : item
    ))
  }

  const deleteItem = (id: number) => {
    setCartList(cartList.filter(item => item.id !== id))
    Taro.showToast({ title: '删除成功', icon: 'success' })
  }

  const handleCheckout = () => {
    if (selectedItems.length === 0) {
      Taro.showToast({ title: '请选择商品', icon: 'none' })
      return
    }
    Taro.showToast({ title: `结算 ${totalCount} 件商品`, icon: 'none' })
  }

  const handleDeleteSelected = () => {
    if (selectedItems.length === 0) {
      Taro.showToast({ title: '请选择要删除的商品', icon: 'none' })
      return
    }
    Taro.showModal({
      title: '提示',
      content: `确定删除选中的 ${selectedItems.length} 件商品吗？`,
      success: (res) => {
        if (res.confirm) {
          setCartList(cartList.filter(item => !item.selected))
          Taro.showToast({ title: '删除成功', icon: 'success' })
        }
      }
    })
  }

  if (cartList.length === 0) {
    return (
      <View className='cart-page'>
        <Empty
          description='购物车是空的'
        >
          <Button
            type='primary'
            size='small'
            onClick={() => Taro.switchTab({ url: '/pages/index/index' })}
          >
            去逛逛
          </Button>
        </Empty>
      </View>
    )
  }

  return (
    <View className='cart-page'>
      {/* 编辑按钮 */}
      <View className='cart-header'>
        <Text className='cart-title'>购物车({cartList.length})</Text>
        <Text className='edit-btn' onClick={() => setIsEdit(!isEdit)}>
          {isEdit ? '完成' : '编辑'}
        </Text>
      </View>

      {/* 商品列表 */}
      <View className='cart-list'>
        {cartList.map((item) => (
          <Swipe
            key={item.id}
            rightAction={
              <View
                className='delete-btn'
                onClick={() => deleteItem(item.id)}
              >
                删除
              </View>
            }
          >
            <View className='cart-item'>
              <View
                className={`checkbox ${item.selected ? 'selected' : ''}`}
                onClick={() => toggleSelectItem(item.id)}
              >
                {item.selected && <Text className='check-icon'>✓</Text>}
              </View>
              <Image className='item-image' src={item.image} mode='aspectFill' />
              <View className='item-info'>
                <Text className='item-title'>{item.title}</Text>
                <Text className='item-spec'>{item.spec}</Text>
                <View className='item-bottom'>
                  <Price price={item.price} size='normal' needSymbol thousands />
                  <View className='num-control'>
                    <Text
                      className='num-btn'
                      onClick={() => item.num > 1 && updateNum(item.id, item.num - 1)}
                    >-</Text>
                    <Text className='num-value'>{item.num}</Text>
                    <Text
                      className='num-btn'
                      onClick={() => item.num < 99 && updateNum(item.id, item.num + 1)}
                    >+</Text>
                  </View>
                </View>
              </View>
            </View>
          </Swipe>
        ))}
      </View>

      {/* 底部结算栏 */}
      <View className='cart-footer'>
        <View className='select-all' onClick={toggleSelectAll}>
          <View className={`checkbox ${isAllSelected ? 'selected' : ''}`}>
            {isAllSelected && <Text className='check-icon'>✓</Text>}
          </View>
          <Text className='select-text'>全选</Text>
        </View>

        {isEdit ? (
          <Button
            type='danger'
            className='delete-selected-btn'
            onClick={handleDeleteSelected}
          >
            删除({selectedItems.length})
          </Button>
        ) : (
          <>
            <View className='total-section'>
              <Text className='total-label'>合计:</Text>
              <Price price={totalPrice} size='large' needSymbol thousands />
            </View>
            <Button
              type='primary'
              className='checkout-btn'
              disabled={selectedItems.length === 0}
              onClick={handleCheckout}
            >
              结算({totalCount})
            </Button>
          </>
        )}
      </View>
    </View>
  )
}
