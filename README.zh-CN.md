# 一步简历 One-Step Resume

[English Documentation](./README.md)

一款轻量级、纯浏览器端的简历生成工具，支持实时编辑预览和一键导出 PDF。无需后端、无需安装，双击即用。

## ✨ 功能特性

- 📝 **实时预览**：左侧编辑，右侧即时预览，所见即所得
- 🎨 **简洁设计**：专业简历排版，清晰易读
- 💾 **自动保存**：数据自动存储至浏览器 localStorage，刷新不丢失
- 📄 **PDF 导出**：一键调用浏览器打印导出 PDF，矢量文字，质量完美
- 🚀 **零依赖运行**：构建产物为单个 HTML 文件，双击即可在浏览器中使用
- 🌐 **纯客户端**：无服务器、无需联网，完全离线可用
- 📱 **多页支持**：内容超出一页时自动延伸，预览区显示分页线

## 🖼️ 效果截图

### 编辑界面
![编辑界面](./docs/screenshots/editor.png)

### 简历预览
![简历预览](./docs/screenshots/preview.png)

*截图请放置于 `docs/screenshots/` 目录*

## 🛠️ 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 18 + TypeScript |
| 构建工具 | Vite |
| 样式 | Tailwind CSS |
| 图标 | Lucide React |
| 状态管理 | React Hooks（useState） |
| 打包方案 | vite-plugin-singlefile（所有资源内联为单 HTML） |

## 🚀 快速开始

### 直接使用（推荐）

从 [Releases](https://github.com/yourusername/one-step-resume/releases) 下载最新的 `index.html`，双击用浏览器打开即可。

### 本地开发

1. **克隆仓库**
   ```bash
   git clone https://github.com/yourusername/one-step-resume.git
   cd one-step-resume
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **启动开发服务器**
   ```bash
   npm run dev
   ```

4. **打开浏览器**
   访问 `http://localhost:5173`

### 构建单文件产物

```bash
npm run build
```

构建完成后，`dist/index.html` 即为完整的独立文件：
- 双击直接在浏览器中打开
- 可直接分享给他人使用
- 完全离线，无需服务器

## 📖 使用说明

### 编辑简历

左侧编辑面板分为 5 个 Tab：

| Tab | 说明 |
|-----|------|
| 基本信息 | 姓名、电话、邮箱、GitHub、知乎、头像 |
| 教育背景 | 学校、专业、学历、在读时间 |
| 自我介绍 | 个人简介、技能亮点 |
| 工作经历 | 公司、职位、时间段、工作内容（支持多条） |
| 项目经验 | 项目名、标签、时间段、项目描述 |

### 上传头像

在「基本信息」Tab 中点击文件选择按钮，上传图片后自动转为 base64 存储在本地，不会上传至任何服务器。

### 导出 PDF

1. 点击右上角 **「导出 PDF」** 按钮
2. 浏览器打印对话框弹出
3. 目标打印机选择 **「另存为 PDF」**
4. 根据需要调整边距、缩放比例
5. 点击保存

导出的 PDF 文字为矢量格式，可复制、可搜索，质量与预览完全一致。

### 数据持久化

所有编辑内容自动保存至浏览器 localStorage，关闭页面后重新打开数据依然存在。数据仅存储在本地，不会发送至任何服务器。

## 📁 项目结构

```
src/
├── components/
│   ├── editor/              # 编辑表单组件
│   │   ├── EditorPanel.tsx      # 编辑面板容器（Tab 切换）
│   │   ├── PersonalInfoForm.tsx # 基本信息表单
│   │   ├── EducationForm.tsx    # 教育背景表单
│   │   ├── SummaryForm.tsx      # 自我介绍表单
│   │   ├── WorkExperienceForm.tsx # 工作经历表单
│   │   └── ProjectForm.tsx      # 项目经验表单
│   └── preview/             # 简历预览组件
│       ├── ResumePreview.tsx    # 预览容器（A4 比例）
│       ├── PersonalInfoSection.tsx
│       ├── EducationSection.tsx
│       ├── SummarySection.tsx
│       ├── WorkExperienceSection.tsx
│       ├── ProjectSection.tsx
│       └── SectionTitle.tsx     # 节标题（含分隔线）
├── data/
│   └── defaultData.ts       # 默认示例数据
├── types/
│   └── resume.ts            # TypeScript 类型定义
├── styles/
│   └── index.css            # 全局样式 + 打印样式
├── App.tsx                  # 主布局（左右分栏）
└── main.tsx                 # 应用入口
```

## 🎯 设计理念

- **极简依赖**：只引入必要的库，降低维护成本
- **可移植性**：单 HTML 文件，随处可用
- **隐私优先**：所有数据留在本地，不经过任何服务器
- **打印优先**：样式针对 PDF 导出质量专项优化

## 🔧 二次开发

### 新增简历模块

1. 在 `src/types/resume.ts` 中定义数据结构
2. 在 `src/data/defaultData.ts` 中补充示例数据
3. 在 `src/components/editor/` 中创建表单组件
4. 在 `src/components/preview/` 中创建预览组件
5. 在 `EditorPanel.tsx` 和 `ResumePreview.tsx` 中接入

### 自定义样式

- 全局样式和打印样式：`src/styles/index.css`
- 组件布局：修改各组件中的 Tailwind 类名
- 简历整体尺寸：调整 `ResumePreview.tsx` 中的 `width` 和 `padding`

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 开源协议

MIT License，可自由用于任何用途。

---

**为每一位求职者而做 ❤️**