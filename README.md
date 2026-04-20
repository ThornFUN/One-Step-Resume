# One-Step Resume

[中文文档](./README.zh-CN.md)

A lightweight, browser-based resume generator that allows you to create, preview, and export professional resumes in real-time. No backend required, no complex dependencies - just open and use.

## ✨ Features

- 📝 **Real-time Preview**: Edit on the left, preview on the right - see changes instantly
- 🎨 **Clean Design**: Professional resume layout optimized for readability
- 💾 **Auto-save**: All data automatically saved to browser localStorage
- 📄 **PDF Export**: One-click export to PDF via browser print (vector text, perfect quality)
- 🚀 **Zero Dependencies**: Single HTML file - double-click to open in any browser
- 🌐 **Fully Client-side**: No server, no installation, works completely offline
- 📱 **Multi-page Support**: Automatically handles content spanning multiple pages

## 🖼️ Screenshots

### Editor Interface
![Editor Interface](./docs/screenshots/editor.png)

### Resume Preview
![Resume Preview](./docs/screenshots/preview.png)

*Note: Add your own screenshots to `docs/screenshots/` directory*

## 🛠️ Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Hooks (useState)
- **Packaging**: vite-plugin-singlefile (bundles everything into one HTML file)

## 🚀 Quick Start

### Development Mode

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/one-step-resume.git
   cd one-step-resume
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Production Build

Build a single, self-contained HTML file:

```bash
npm run build
```

The output file `dist/index.html` contains everything you need. Simply:
- Double-click `index.html` to open in your default browser
- Or share this single file with others
- Works completely offline, no server required

## 📖 Usage Guide

### Editing Your Resume

The editor panel on the left has 5 tabs:

1. **基本信息 (Personal Info)**: Name, phone, email, GitHub, Zhihu, and avatar
2. **教育背景 (Education)**: Add your educational background
3. **自我介绍 (Summary)**: Brief introduction about yourself
4. **工作经历 (Work Experience)**: Add work history with bullet points
5. **项目经验 (Projects)**: Showcase your projects with tags and descriptions

### Uploading Avatar

Click "Choose File" in the Personal Info tab to upload your photo. It will be converted to base64 and stored locally.

### Exporting to PDF

1. Click the **"导出 PDF"** button in the top-right corner
2. Your browser's print dialog will open
3. Select "Save as PDF" as the destination
4. Adjust settings if needed (margins, scale)
5. Click "Save"

The exported PDF maintains perfect text quality (vector text, not images) and preserves all styling.

## 📁 Project Structure

```
src/
├── components/
│   ├── editor/              # Form components for editing
│   │   ├── EditorPanel.tsx
│   │   ├── PersonalInfoForm.tsx
│   │   ├── EducationForm.tsx
│   │   ├── SummaryForm.tsx
│   │   ├── WorkExperienceForm.tsx
│   │   └── ProjectForm.tsx
│   └── preview/             # Resume preview components
│       ├── ResumePreview.tsx
│       ├── PersonalInfoSection.tsx
│       ├── EducationSection.tsx
│       ├── SummarySection.tsx
│       ├── WorkExperienceSection.tsx
│       ├── ProjectSection.tsx
│       └── SectionTitle.tsx
├── data/
│   └── defaultData.ts       # Default resume data
├── types/
│   └── resume.ts            # TypeScript interfaces
├── styles/
│   └── index.css            # Global styles + print styles
├── App.tsx                  # Main application layout
└── main.tsx                 # Application entry point
```

## 🎯 Design Philosophy

This project prioritizes:

- **Simplicity**: Minimal dependencies, straightforward code
- **Portability**: Single HTML file that works anywhere
- **Privacy**: All data stays in your browser, nothing sent to servers
- **Accessibility**: Clean, semantic HTML structure
- **Print-first**: Optimized for PDF export quality

## 🔧 Development

### Adding New Sections

1. Define the data structure in `src/types/resume.ts`
2. Add default data in `src/data/defaultData.ts`
3. Create a form component in `src/components/editor/`
4. Create a preview component in `src/components/preview/`
5. Wire them up in `EditorPanel.tsx` and `ResumePreview.tsx`

### Customizing Styles

- Edit `src/styles/index.css` for global styles
- Modify Tailwind classes in components for layout changes
- Adjust print styles in the `@media print` section

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for any purpose.

## 🙏 Acknowledgments

- Inspired by the need for a simple, privacy-focused resume builder
- Built with modern web technologies for maximum compatibility

---

**Made with ❤️ for job seekers everywhere**
