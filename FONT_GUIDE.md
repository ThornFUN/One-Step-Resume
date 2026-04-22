# 中文字体配置说明

## 当前配置

项目已配置使用 **Noto Sans SC**（思源黑体简体中文）字体，通过 jsDelivr CDN 加载。这是一个免费开源字体，支持完整的中文字符集。

字体配置文件：`src/utils/pdfFonts.ts`

## 在线字体（默认）

当前使用 jsDelivr CDN 加载字体：
- **优点**：无需下载，自动更新，国内访问稳定
- **缺点**：需要网络连接

CDN 地址：
- Regular: `https://cdn.jsdelivr.net/npm/@fontsource/noto-sans-sc@5.0.18/files/noto-sans-sc-chinese-simplified-400-normal.woff`
- Bold: `https://cdn.jsdelivr.net/npm/@fontsource/noto-sans-sc@5.0.18/files/noto-sans-sc-chinese-simplified-700-normal.woff`

## 切换到本地字体（离线使用）

如果需要离线使用或 CDN 不可用，可以切换到本地字体：

### 步骤 1：下载字体文件

从以下任一来源下载 Noto Sans SC 字体：

**选项 A：Google Fonts**
- 访问：https://fonts.google.com/noto/specimen/Noto+Sans+SC
- 下载 TTF 或 WOFF 格式

**选项 B：GitHub**
- 访问：https://github.com/notofonts/noto-cjk/releases
- 下载 `NotoSansSC-Regular.ttf` 和 `NotoSansSC-Bold.ttf`

**选项 C：使用系统字体**
- Windows: `C:\Windows\Fonts\` 中的 `SimSun.ttc`（宋体）或 `msyh.ttc`（微软雅黑）
- macOS: `/System/Library/Fonts/` 中的 `PingFang.ttc`（苹方）

### 步骤 2：放置字体文件

将字体文件放到项目的 `public/fonts/` 目录：

```
public/
└── fonts/
    ├── NotoSansSC-Regular.ttf
    └── NotoSansSC-Bold.ttf
```

### 步骤 3：修改字体配置

编辑 `src/utils/pdfFonts.ts`，将 CDN URL 替换为本地路径：

```typescript
Font.register({
  family: 'Noto Sans SC',
  fonts: [
    {
      src: '/fonts/NotoSansSC-Regular.ttf',  // 本地路径
      fontWeight: 'normal',
    },
    {
      src: '/fonts/NotoSansSC-Bold.ttf',     // 本地路径
      fontWeight: 'bold',
    },
  ],
})
```

### 步骤 4：重新构建

```bash
npm run build
```

## 使用其他中文字体

如果想使用其他中文字体（如思源宋体、微软雅黑等），只需：

1. 下载字体文件
2. 放到 `public/fonts/`
3. 修改 `src/utils/pdfFonts.ts` 中的 `family` 名称和 `src` 路径
4. 修改 `src/components/pdf/styles/pdfStyles.ts` 中的 `FONT_FAMILY` 常量

## 常见问题

### Q: PDF 中文字显示为方块或乱码？
A: 确保字体已正确注册，并且 `pdfStyles.ts` 中使用了正确的字体名称。

### Q: 字体加载失败？
A: 检查浏览器控制台是否有 CORS 错误。本地字体文件不会有此问题。

### Q: PDF 文件太大？
A: 中文字体文件通常较大（5-10MB）。可以使用字体子集化工具（如 `fonttools`）只保留需要的字符。

### Q: 支持繁体中文吗？
A: Noto Sans SC 主要支持简体中文。如需繁体中文，使用 Noto Sans TC 或 Noto Sans HK。

## 参考资源

- [@react-pdf/renderer 字体文档](https://react-pdf.org/fonts)
- [Noto Sans CJK GitHub](https://github.com/notofonts/noto-cjk)
- [jsDelivr CDN](https://www.jsdelivr.com/)
