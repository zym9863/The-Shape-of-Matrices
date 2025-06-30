[English Version](README_EN.md) | [中文版](README.md)

# 矩阵之形 (The Shape of Matrices)

一个交互式的三维二次曲面可视化工具，帮助理解矩阵的几何形状和数学性质。

## 🌟 项目简介

这个项目通过3D可视化的方式展示二次型矩阵的几何意义，让抽象的线性代数概念变得直观易懂。用户可以实时调整矩阵参数，观察不同类型的二次曲面（椭球面、双曲面、抛物面等），并查看相应的数学分析。

## ✨ 主要功能

### 🎮 交互式参数控制
- **对角元素调节**：实时调整矩阵主对角线元素 (a₁₁, a₂₂, a₃₃)
- **非对角元素调节**：控制矩阵的非对角元素 (a₁₂, a₁₃, a₂₃)
- **显示控制**：缩放、线框模式、坐标轴显示切换

### 📊 数学分析面板
- **特征值计算**：实时显示矩阵的特征值
- **正定性判断**：自动判断矩阵的正定、负定、不定或半定性质
- **矩阵形式显示**：展示当前的矩阵形式

### 🎯 预设模板
- **椭球面**：正定矩阵示例
- **双曲面**：不定矩阵示例  
- **马鞍面**：经典的马鞍形曲面

## 🛠️ 技术栈

- **前端框架**：TypeScript + Vite
- **3D渲染**：Three.js
- **数学计算**：Math.js
- **UI控制**：lil-gui
- **样式**：CSS3 (现代暗色主题)

## 📁 项目结构

```
src/
├── main.ts                      # 应用入口点
├── SimpleMatrixVisualization.ts # 主要的可视化类
├── MatrixAnalyzer.ts           # 矩阵分析工具
├── MatrixVisualization.ts      # 矩阵可视化基类
├── QuadricSurfaceRenderer.ts   # 二次曲面渲染器
├── InfoPanel.ts                # 信息面板组件
└── style.css                   # 样式文件
```

### 核心文件说明

#### `SimpleMatrixVisualization.ts`
- 主要的可视化引擎
- 处理3D场景初始化、相机控制、光照设置
- 实现矩阵参数到几何变换的映射
- 管理GUI控制面板

#### `MatrixAnalyzer.ts`  
- 矩阵数学分析工具
- 计算特征值和特征向量
- 判断矩阵的正定性
- 提供标准形式转换

#### `QuadricSurfaceRenderer.ts`
- 专门的二次曲面渲染器
- 实现各种二次曲面的参数化表示
- 优化渲染性能

## 🚀 快速开始

### 环境要求
- Node.js 16+ 
- pnpm (推荐) 或 npm

### 安装依赖
```bash
pnpm install
```

### 开发模式
```bash
pnpm dev
```

### 构建项目
```bash
pnpm build
```

### 预览构建结果
```bash
pnpm preview
```

## 🎯 使用指南

1. **启动应用**：运行开发服务器后，在浏览器中打开应用
2. **调整参数**：使用右侧的控制面板调整矩阵参数
3. **观察变化**：实时观察3D曲面的形状变化
4. **查看分析**：在左侧信息面板查看数学分析结果
5. **使用预设**：尝试不同的预设模板快速了解典型曲面

## 📐 数学原理

### 二次型矩阵
对于3×3对称矩阵 A：
```
A = [a  d  e]
    [d  b  f]
    [e  f  c]
```

对应的二次型为：`f(x,y,z) = ax² + by² + cz² + 2dxy + 2exz + 2fyz`

### 几何意义
- **正定矩阵**：椭球面（所有特征值 > 0）
- **负定矩阵**：无实数解集（所有特征值 < 0）
- **不定矩阵**：双曲面（特征值有正有负）
- **半定矩阵**：退化曲面（存在零特征值）

## 🎨 界面设计

- **现代暗色主题**：护眼的深色背景
- **实时反馈**：参数调整即时生效
- **直观配色**：
  - 正特征值：绿色
  - 负特征值：红色  
  - 零特征值：橙色

## 🔧 自定义开发

### 添加新的曲面类型
1. 在 `QuadricSurfaceRenderer.ts` 中添加新的渲染方法
2. 在 `SimpleMatrixVisualization.ts` 中添加对应的预设
3. 更新GUI控制选项

### 扩展数学分析
1. 在 `MatrixAnalyzer.ts` 中添加新的分析方法
2. 更新信息面板显示逻辑
3. 添加相应的样式

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 这个仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开一个 Pull Request

## 📄 许可证

本项目采用 MIT 许可证。详见 `LICENSE` 文件。

## 🙏 致谢

- [Three.js](https://threejs.org/) - 强大的3D渲染库
- [Math.js](https://mathjs.org/) - 数学计算工具
- [lil-gui](https://lil-gui.georgealways.com/) - 轻量级GUI控制
- [Vite](https://vitejs.dev/) - 快速的构建工具

---

如果这个项目对你有帮助，请给个 ⭐ 支持一下！
