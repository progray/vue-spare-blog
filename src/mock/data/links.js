// Mock友链数据 - 30条，使列表出现分页
export const mockLinksGroups = [
  { id: 1, name: '技术博客', sort: 1 },
  { id: 2, name: '工具资源', sort: 2 },
  { id: 3, name: '社区论坛', sort: 3 },
  { id: 4, name: '开源项目', sort: 4 },
  { id: 5, name: '学习平台', sort: 5 }
]

const l = (id, name, url, desc, groupId, sort) => ({
  id, name, url, icon: '',
  description: desc, group_id: groupId, sort,
  create_time: `2024-${String((id % 12) + 1).padStart(2, '0')}-${String((id % 28) + 1).padStart(2, '0')} 10:00:00`
})

export const mockLinks = [
  l(1, 'Vue.js', 'https://vuejs.org', '渐进式 JavaScript 框架', 1, 1),
  l(2, 'Vite', 'https://vitejs.dev', '下一代前端构建工具', 2, 1),
  l(3, 'Pinia', 'https://pinia.vuejs.org', 'Vue.js 状态管理库', 2, 2),
  l(4, 'React', 'https://react.dev', '用于构建用户界面的 JavaScript 库', 1, 2),
  l(5, 'Node.js', 'https://nodejs.org', 'JavaScript 运行时环境', 1, 3),
  l(6, 'TypeScript', 'https://www.typescriptlang.org', 'JavaScript 的超集', 2, 3),
  l(7, 'Docker', 'https://www.docker.com', '容器化平台', 2, 4),
  l(8, 'VS Code', 'https://code.visualstudio.com', '轻量级代码编辑器', 2, 5),
  l(9, 'GitHub', 'https://github.com', '全球最大的代码托管平台', 3, 1),
  l(10, 'Stack Overflow', 'https://stackoverflow.com', '程序员问答社区', 3, 2),
  l(11, '掘金', 'https://juejin.cn', '开发者技术社区', 3, 3),
  l(12, 'V2EX', 'https://www.v2ex.com', '创意工作者社区', 3, 4),
  l(13, 'Element Plus', 'https://element-plus.org', 'Vue3 组件库', 4, 1),
  l(14, 'Ant Design', 'https://ant.design', '企业级 UI 设计语言', 4, 2),
  l(15, 'Tailwind CSS', 'https://tailwindcss.com', '实用类优先的 CSS 框架', 4, 3),
  l(16, 'Nuxt.js', 'https://nuxt.com', 'Vue.js 全栈框架', 4, 4),
  l(17, 'Next.js', 'https://nextjs.org', 'React 全栈框架', 4, 5),
  l(18, 'Rust', 'https://www.rust-lang.org', '系统编程语言', 1, 4),
  l(19, 'Go', 'https://go.dev', 'Google 开发的编程语言', 1, 5),
  l(20, 'MDN Web Docs', 'https://developer.mozilla.org', 'Web 开发文档', 5, 1),
  l(21, 'W3Schools', 'https://www.w3schools.com', 'Web 技术教程', 5, 2),
  l(22, 'FreeCodeCamp', 'https://www.freecodecamp.org', '免费编程学习平台', 5, 3),
  l(23, 'LeetCode', 'https://leetcode.cn', '算法刷题平台', 5, 4),
  l(24, 'ChatGPT', 'https://chat.openai.com', 'AI 对话助手', 2, 6),
  l(25, 'Postman', 'https://www.postman.com', 'API 开发测试工具', 2, 7),
  l(26, 'Figma', 'https://www.figma.com', '协作式 UI 设计工具', 2, 8),
  l(27, 'Linux Kernel', 'https://kernel.org', 'Linux 内核官网', 4, 6),
  l(28, 'Kubernetes', 'https://kubernetes.io', '容器编排平台', 4, 7),
  l(29, 'Nginx', 'https://nginx.org', '高性能 Web 服务器', 1, 6),
  l(30, 'MongoDB', 'https://www.mongodb.com', 'NoSQL 文档数据库', 2, 9)
]