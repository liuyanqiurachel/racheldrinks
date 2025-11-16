# 饮品配方手册 ☕

一个精美的响应式网站，展示咖啡与特调饮品的配方手册。基于 Material Design 设计规范，提供优质的移动端和PC端体验。

## ✨ 功能特性

- 📱 **完美响应式设计** - 自适应移动端和PC端
- 🎨 **优雅的UI设计** - 遵循 Material Design 规范
- 🔄 **流畅的交互体验** - 分类切换、详情弹窗、冰热切换
- 📖 **完整配方信息** - 详细的原料清单和制作步骤
- 🚀 **无需服务器** - 纯静态网站，即开即用
- 💾 **易于扩展** - 简单的数据结构，方便添加新饮品

## 📂 项目结构

```
微信小程序/
├── index.html      # 主页面
├── styles.css      # 样式文件
├── script.js       # 交互逻辑
├── data.js         # 饮品数据
└── README.md       # 说明文档
```

## 🚀 快速开始

### 方法一：直接打开（推荐）

1. 双击打开 `index.html` 文件
2. 网站将在默认浏览器中打开

### 方法二：使用本地服务器

```bash
# 使用 Python 3
python -m http.server 8000

# 使用 Python 2
python -m SimpleHTTPServer 8000

# 使用 Node.js (需安装 http-server)
npx http-server -p 8000
```

然后在浏览器中访问：`http://localhost:8000`

## 📤 分享给朋友

### 方法一：直接发送文件

1. 将整个项目文件夹压缩成 ZIP 文件
2. 通过微信、QQ、邮件等方式发送给朋友
3. 朋友解压后打开 `index.html` 即可查看

### 方法二：部署到网络（推荐）

#### 使用 GitHub Pages（免费）

1. 创建 GitHub 账号（如果还没有）
2. 创建新仓库，上传所有文件
3. 在仓库设置中启用 GitHub Pages
4. 分享生成的链接，例如：`https://yourusername.github.io/drinks-menu/`

#### 使用 Vercel（免费）

1. 访问 [vercel.com](https://vercel.com)
2. 连接 GitHub 账号并导入项目
3. 自动部署完成，获得永久链接
4. 分享链接给朋友

#### 使用 Netlify（免费）

1. 访问 [netlify.com](https://netlify.com)
2. 拖拽项目文件夹到网站
3. 获得永久链接
4. 分享链接给朋友

### 方法三：生成二维码

1. 将网站部署到网络后
2. 使用在线二维码生成器（如：草料二维码）
3. 生成网址二维码
4. 朋友扫描二维码即可访问

## 🎨 自定义内容

### 添加新饮品

编辑 `data.js` 文件，在 `drinks` 数组中添加新对象：

```javascript
{
    id: 9,  // 唯一ID
    categoryId: 'iced-coffee',  // 所属分类
    title: '你的饮品名称',
    subtitle: 'YOUR DRINK NAME',
    description: '饮品描述...',
    price: 45,
    image: '图片链接',
    hasTemperature: true,  // 是否有冰热选项
    recipe: {
        hot: {
            ingredients: ['原料1', '原料2'],
            steps: ['步骤1', '步骤2']
        },
        iced: {
            ingredients: ['原料1', '原料2'],
            steps: ['步骤1', '步骤2']
        }
    }
}
```

### 修改颜色主题

编辑 `styles.css` 文件的 `:root` 部分：

```css
:root {
    --color-background: #F7F7F7;  /* 背景色 */
    --color-surface: #FFFFFF;      /* 卡片色 */
    --color-primary-text: #2C3E50; /* 主要文字 */
    --color-accent: #34495E;       /* 强调色 */
}
```

### 更换图片

1. 将图片放到项目文件夹中
2. 在 `data.js` 中修改图片路径，例如：`image: './images/latte.jpg'`

或使用在线图片链接（如 Unsplash）

## 💡 使用建议

- **移动端**：点击饮品卡片查看详情，从底部滑出弹窗
- **PC端**：点击饮品卡片，弹出居中详情窗口
- **冰热切换**：在详情页面可切换查看不同温度的配方
- **分类浏览**：点击顶部标签切换不同分类

## 🛠️ 技术栈

- HTML5
- CSS3 (Flexbox, Grid, Animations)
- Vanilla JavaScript (ES6+)
- Material Design 设计规范

## 📱 浏览器兼容性

- ✅ Chrome / Edge (推荐)
- ✅ Safari (iOS / macOS)
- ✅ Firefox
- ✅ 微信内置浏览器
- ✅ 移动端各主流浏览器

## 📄 许可证

本项目仅供个人学习和分享使用。

## 🤝 贡献

欢迎提出建议和改进意见！

---

**制作于 2025年** ❤️ 享受你的饮品配方手册！

