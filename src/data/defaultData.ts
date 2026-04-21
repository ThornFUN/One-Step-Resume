import type { ResumeData } from '../types/resume'

export const defaultResumeData: ResumeData = {
  personalInfo: {
    name: '张伟',
    phone: '138xxxx0000',
    email: 'zhangwei@example.com',
    github: 'https://github.com/example',
    zhihu: '',
    avatar: '',
    age: '28',
    gender: '男',
    city: '北京',
    workYears: '5',
  },
  summary:
    '5 年前端开发经验，熟悉 React / Vue 技术栈，有大型 SaaS 产品从 0 到 1 的完整经历。\n1. 工程能力：主导过多个核心模块的架构设计与重构，关注性能优化与代码质量。\n2. 协作能力：有跨团队协作经验，能独立推进需求落地，与产品、设计高效对齐。',
  educations: [
    {
      id: '1',
      school: '北方工业大学',
      major: '软件工程',
      degree: '本科',
      startDate: '2015.09',
      endDate: '2019.06',
    },
  ],
  workExperiences: [
    {
      id: '1',
      company: '星辰网络科技',
      position: '高级前端工程师',
      startDate: '2021.07',
      endDate: '',
      isCurrent: true,
      bullets: [
        '负责公司核心 SaaS 产品的前端架构设计与迭代，支撑日活 10 万+ 用户',
        '主导组件库建设，沉淀 50+ 通用组件，提升团队研发效率约 30%',
        '推动前端工程化升级，引入 CI/CD 流程，构建耗时降低 40%',
      ],
    },
    {
      id: '2',
      company: '云帆信息技术',
      position: '前端工程师',
      startDate: '2019.07',
      endDate: '2021.06',
      isCurrent: false,
      bullets: [
        '参与电商平台 PC 端与移动端的功能开发与维护',
        '负责活动页低代码搭建平台的前端实现，支持运营自助配置上线',
      ],
    },
  ],
  projects: [
    {
      id: '1',
      name: '低代码搭建平台',
      startDate: '2022.03',
      endDate: '2023.06',
      isCurrent: false,
      tags: ['前端负责人'],
      description:
        '项目描述：面向运营和产品的可视化页面搭建工具，支持拖拽组件、配置数据源、一键发布，降低活动页开发成本。\n主要工作：\n1. 设计并实现核心渲染引擎与组件协议，支持嵌套布局与动态数据绑定\n2. 建立组件市场机制，支持第三方组件接入，扩展平台生态\n3. 优化编辑器交互体验，页面搭建效率提升 60%',
    },
    {
      id: '2',
      name: '智能运营看板',
      startDate: '2023.07',
      endDate: '',
      isCurrent: true,
      tags: ['核心开发'],
      description:
        '项目描述：企业级数据分析看板产品，支持多数据源接入、自定义图表配置与实时数据刷新。\n主要工作：\n1. 基于 ECharts 封装统一图表组件层，支持 20+ 图表类型\n2. 实现看板布局的拖拽排列与响应式适配\n3. 接入 WebSocket 实现数据实时推送，延迟控制在 200ms 以内',
    },
  ],
  jobTarget: {
    position: '高级前端工程师',
    city: '北京',
    salary: '25k-35k',
    availability: '1个月内',
    showSalary: true,
    showAvailability: true,
  },
  skills: [
    { id: '1', name: 'React / Next.js', level: 90 },
    { id: '2', name: 'TypeScript', level: 85 },
    { id: '3', name: 'Vue 3', level: 75 },
    { id: '4', name: 'Node.js', level: 65 },
    { id: '5', name: 'CSS / Tailwind', level: 80 },
  ],
  awards: [
    { id: '1', content: '2023年度优秀员工' },
    { id: '2', content: '全国大学生程序设计竞赛二等奖' },
  ],
  interests: ['开源贡献', '技术博客', '羽毛球', '摄影'],
  sectionVisibility: {
    jobTarget: true,
    summary: true,
    educations: true,
    workExperiences: true,
    projects: true,
    skills: true,
    awards: true,
    interests: true,
  },
}
