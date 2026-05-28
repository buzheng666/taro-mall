# Taro Mall - 商城小程序

基于 Taro 3.5.7 + React + NutUI 开发的商城小程序。

## 技术栈

- **Taro 3.5.7** - 多端统一开发框架
- **React 18** - 前端框架
- **TypeScript** - 类型安全
- **NutUI React Taro** - 京东风格的移动端组件库
- **SCSS** - CSS 预处理器

## 功能特性

### 已实现功能

- **首页**
  - 搜索栏
  - 轮播图
  - 分类入口
  - 限时秒杀
  - 商品推荐

- **分类页**
  - 左侧分类导航
  - 子分类展示
  - 热门推荐

- **购物车**
  - 商品列表
  - 数量调整
  - 全选/单选
  - 删除商品
  - 结算功能

- **个人中心**
  - 用户信息
  - 订单状态
  - 服务功能
  - 会员特权

- **搜索页**
  - 热门搜索
  - 搜索历史
  - 搜索结果

- **商品详情**
  - 商品轮播图
  - 规格选择
  - 数量调整
  - 加入购物车
  - 立即购买

## 项目结构

```
taro-mall/
├── config/                 # 配置文件
├── src/
│   ├── assets/            # 静态资源
│   ├── pages/             # 页面
│   │   ├── index/         # 首页
│   │   ├── category/      # 分类页
│   │   ├── cart/          # 购物车
│   │   ├── user/          # 个人中心
│   │   ├── search/        # 搜索页
│   │   └── goods-detail/  # 商品详情
│   ├── app.config.ts      # 全局配置
│   ├── app.scss           # 全局样式
│   └── app.ts             # 入口文件
├── types/                 # 类型定义
├── package.json
└── README.md
```

## 安装运行

```bash
# 安装依赖
yarn install

# 开发模式（微信小程序）
yarn dev:weapp

# 构建（微信小程序）
yarn build:weapp

# 开发模式（H5）
yarn dev:h5

# 构建（H5）
yarn build:h5
```

## 小程序预览

1. 运行 `yarn dev:weapp` 编译项目
2. 打开微信开发者工具
3. 导入项目，选择 `dist` 目录
4. 使用微信扫码预览

## 截图

（待添加）

## License

MIT
