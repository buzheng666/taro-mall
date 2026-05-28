import { Component } from 'react'
import Taro from '@tarojs/taro'
import './app.scss'

class App extends Component {
  componentDidMount () {
    console.log('App launched')
  }

  componentDidShow () {}

  componentDidHide () {}

  render() {
    return this.props.children
  }
}

export default App
