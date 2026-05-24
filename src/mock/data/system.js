// Mock系统、等级、公告、经验、API密钥、权限数据 - 扩充版

export const mockSystemInfo = {
  version: '1.0.4',
  os: 'Mock Mode',
  php_version: 'N/A',
  database: 'Mock',
  upload_max: '10MB',
  run_time: '0 days'
}

export const mockLevels = [
  { id: 1, name: 'Lv.1 新手', min_exp: 0, max_exp: 100 },
  { id: 2, name: 'Lv.2 初学者', min_exp: 100, max_exp: 500 },
  { id: 3, name: 'Lv.3 进阶者', min_exp: 500, max_exp: 1500 },
  { id: 4, name: 'Lv.4 高手', min_exp: 1500, max_exp: 5000 },
  { id: 5, name: 'Lv.5 大师', min_exp: 5000, max_exp: 15000 },
  { id: 6, name: 'Lv.6 专家', min_exp: 15000, max_exp: 35000 },
  { id: 7, name: 'Lv.7 宗师', min_exp: 35000, max_exp: 70000 },
  { id: 8, name: 'Lv.8 传说', min_exp: 70000, max_exp: 150000 },
  { id: 9, name: 'Lv.9 神话', min_exp: 150000, max_exp: 300000 },
  { id: 10, name: 'Lv.10 至臻', min_exp: 300000, max_exp: 999999 },
  { id: 11, name: 'Lv.11 超凡', min_exp: 1000000, max_exp: 2000000 },
  { id: 12, name: 'Lv.12 至尊', min_exp: 2000000, max_exp: 99999999 }
]

export const mockPlacards = [
  { id: 1, title: '欢迎来到博客', content: '这是一个使用 Mock 数据运行的前端演示模式。', type: 'info', is_top: 1, create_time: '2024-06-01 00:00:00' },
  { id: 2, title: '系统维护通知', content: '本站将于本周日凌晨 2:00-4:00 进行例行维护，届时部分功能可能不可用。', type: 'warning', is_top: 1, create_time: '2024-06-15 00:00:00' },
  { id: 3, title: '新功能上线', content: '暗黑模式已正式上线！点击右上角主题切换按钮即可体验。', type: 'success', is_top: 0, create_time: '2024-07-01 00:00:00' },
  { id: 4, title: '文章征集活动', content: '本月将举办技术文章征集活动，欢迎踊跃投稿！优秀作品将获得首页推荐机会。', type: 'info', is_top: 0, create_time: '2024-07-15 00:00:00' },
  { id: 5, title: '安全提醒', content: '请定期更换登录密码，不要使用过于简单的密码。建议开启两步验证增强账户安全。', type: 'danger', is_top: 1, create_time: '2024-08-01 00:00:00' },
  { id: 6, title: '社区活动公告', content: '下周五将举办线上技术沙龙，主题为"AI 赋能前端开发"，欢迎大家参加！', type: 'info', is_top: 0, create_time: '2024-08-15 00:00:00' },
  { id: 7, title: '版本更新 v1.0.4', content: '修复了若干已知问题，优化了移动端适配体验，新增了 Markdown 编辑器组件。', type: 'success', is_top: 0, create_time: '2024-09-01 00:00:00' },
  { id: 8, title: '友链交换说明', content: '欢迎优质站点申请友链交换，要求站点稳定运行超过3个月，内容健康积极。', type: 'info', is_top: 0, create_time: '2024-09-15 00:00:00' },
  { id: 9, title: '节日祝福', content: '祝大家节日快乐！感谢一路以来的支持和陪伴，我们会继续努力提供更好的内容。', type: 'success', is_top: 1, create_time: '2024-10-01 00:00:00' },
  { id: 10, title: '评论功能优化', content: '评论系统已升级，新增了表情包支持和楼层回复功能，快去试试吧！', type: 'success', is_top: 0, create_time: '2024-10-15 00:00:00' },
  { id: 11, title: '搜索功能升级', content: '搜索功能支持全文检索和多关键词筛选，查找文章更加方便快捷。', type: 'info', is_top: 0, create_time: '2024-11-01 00:00:00' },
  { id: 12, title: '年度回顾', content: '又到了一年的尾声，感谢每一位读者的支持！新年新气象，敬请期待更多精彩内容。', type: 'success', is_top: 1, create_time: '2024-12-01 00:00:00' }
]

const ak = (id, name, key, status) => ({
  id, name, key, status,
  create_time: `2024-${String((id % 12) + 1).padStart(2, '0')}-${String((id % 28) + 1).padStart(2, '0')} 00:00:00`
})

export const mockApiKeys = [
  ak(1, 'Default Key', 'mock-api-key-000', 1),
  ak(2, 'Mobile App Key', 'mock-api-key-mob-001', 1),
  ak(3, 'Third-party Integration', 'mock-api-key-3rd-002', 1),
  ak(4, 'Internal Service Key', 'mock-api-key-int-003', 1),
  ak(5, 'Test Environment Key', 'mock-api-key-tst-004', 0),
  ak(6, 'Webhook Callback Key', 'mock-api-key-web-005', 1),
  ak(7, 'Data Export Key', 'mock-api-key-exp-006', 1),
  ak(8, 'Admin Dashboard Key', 'mock-api-key-adm-007', 1),
  ak(9, 'Public API Key', 'mock-api-key-pub-008', 1),
  ak(10, 'Staging Server Key', 'mock-api-key-stg-009', 1),
  ak(11, 'CDN Cache Key', 'mock-api-key-cdn-010', 0),
  ak(12, 'Analytics Service Key', 'mock-api-key-ana-011', 1)
]

export const mockAuthPages = [
  { id: 1, name: '仪表盘', path: '/admin/index', icon: 'house', svg: '', size: '', hash: 'dashboard' },
  { id: 2, name: '文章管理', path: '/admin/article', icon: 'file-text', svg: '', size: '', hash: 'article' },
  { id: 3, name: '用户管理', path: '/admin/users', icon: 'people', svg: '', size: '', hash: 'users' },
  { id: 4, name: '评论管理', path: '/admin/comment', icon: 'chat', svg: '', size: '', hash: 'comment' },
  { id: 5, name: '系统配置', path: '/admin/system', icon: 'gear', svg: '', size: '', hash: 'system' },
  { id: 6, name: '页面管理', path: '/admin/pages', icon: 'file-earmark-text', svg: '', size: '', hash: 'pages' },
  { id: 7, name: '友链管理', path: '/admin/links', icon: 'link-45deg', svg: '', size: '', hash: 'links' },
  { id: 8, name: '轮播图管理', path: '/admin/banner', icon: 'image', svg: '', size: '', hash: 'banner' },
  { id: 9, name: '标签管理', path: '/admin/tags', icon: 'tags', svg: '', size: '', hash: 'tags' },
  { id: 10, name: '公告管理', path: '/admin/placard', icon: 'megaphone', svg: '', size: '', hash: 'placard' },
  { id: 11, name: '等级管理', path: '/admin/level', icon: 'bar-chart', svg: '', size: '', hash: 'level' },
  { id: 12, name: '权限管理', path: '/admin/auth-pages', icon: 'shield-lock', svg: '', size: '', hash: 'auth-pages' }
]

export const mockAuthRules = [
  { id: 1, name: '文章-查看', method: 'GET', route: '/api/article/all', hash: 'article-view' },
  { id: 2, name: '文章-创建', method: 'POST', route: '/api/article/create', hash: 'article-create' },
  { id: 3, name: '文章-编辑', method: 'PUT', route: '/api/article/update', hash: 'article-edit' },
  { id: 4, name: '文章-删除', method: 'DELETE', route: '/api/article/delete', hash: 'article-delete' },
  { id: 5, name: '用户-查看', method: 'GET', route: '/api/users/all', hash: 'users-view' },
  { id: 6, name: '用户-创建', method: 'POST', route: '/api/users/create', hash: 'users-create' },
  { id: 7, name: '用户-编辑', method: 'PUT', route: '/api/users/update', hash: 'users-edit' },
  { id: 8, name: '用户-删除', method: 'DELETE', route: '/api/users/delete', hash: 'users-delete' },
  { id: 9, name: '评论-查看', method: 'GET', route: '/api/comment/all', hash: 'comment-view' },
  { id: 10, name: '评论-删除', method: 'DELETE', route: '/api/comment/delete', hash: 'comment-delete' },
  { id: 11, name: '配置-查看', method: 'GET', route: '/api/config/one', hash: 'config-view' },
  { id: 12, name: '配置-保存', method: 'POST', route: '/api/config/save', hash: 'config-save' },
  { id: 13, name: '页面-查看', method: 'GET', route: '/api/pages/all', hash: 'pages-view' },
  { id: 14, name: '标签-查看', method: 'GET', route: '/api/tags/all', hash: 'tags-view' },
  { id: 15, name: '友链-查看', method: 'GET', route: '/api/links/all', hash: 'links-view' }
]