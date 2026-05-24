/**
 * Mock数据统一拦截层
 * 当后端API不可用时（VITE_API_URI为空），所有请求走此mock层返回模拟数据
 * 使前端可独立运行，无需依赖后端服务
 */

import { mockUser, mockToken, mockUsers } from './data/users'
import { mockConfigMap, xiao_functions } from './data/config'
import { mockArticles, mockArticleGroups } from './data/articles'
import { mockPages } from './data/pages'
import { mockTags } from './data/tags'
import { mockComments } from './data/comments'
import { mockLinks, mockLinksGroups } from './data/links'
import { mockBanners } from './data/banner'
import {
  mockSystemInfo, mockLevels, mockPlacards, mockApiKeys,
  mockAuthPages, mockAuthRules
} from './data/system'

/**
 * 判断是否启用Mock模式
 * 当VITE_API_URI为空时自动启用，表示无后端可用
 */
export function isMockEnabled() {
  return !import.meta.env.VITE_API_URI
}

/**
 * 解析URL中的query参数
 */
function parseQuery(queryString) {
  if (!queryString) return {}
  const params = {}
  queryString.split('&').forEach(pair => {
    const [key, value] = pair.split('=')
    if (key) params[decodeURIComponent(key)] = value ? decodeURIComponent(value) : ''
  })
  return params
}

/**
 * 分页辅助函数
 */
function paginate(list, page = 1, limit = 10) {
  const p = Math.max(1, Number(page) || 1)
  const l = Math.max(1, Number(limit) || 10)
  const start = (p - 1) * l
  return {
    data: list.slice(start, start + l),
    count: list.length,
    page: Math.ceil(list.length / l) || 1
  }
}

/**
 * 成功响应的快捷构造
 */
function ok(data = {}) {
  return { code: 200, msg: 'ok', data }
}

/**
 * 处理 GET /api/config/one 请求
 * 根据key参数返回不同的配置项
 */
function handleConfigOne(params) {
  const key = params.key || ''
  if (key === 'xiao_functions') {
    return ok({ data: { json: xiao_functions } })
  }
  if (mockConfigMap[key] !== undefined) {
    return ok(mockConfigMap[key])
  }
  return ok({ value: '' })
}

/**
 * 处理文章列表请求，支持分组和分页
 */
function handleArticleAll(params) {
  let list = [...mockArticles]
  if (params.group_id) {
    list = list.filter(a => a.group?.id === Number(params.group_id))
  }
  if (params.tag_id) {
    list = list.filter(a => a.tags?.some(t => t.id === Number(params.tag_id)))
  }
  if (params.author_id) {
    list = list.filter(a => a.author?.id === Number(params.author_id))
  }
  if (params.order === 'views') {
    list.sort((a, b) => b.views - a.views)
  } else {
    list.sort((a, b) => new Date(b.create_time) - new Date(a.create_time))
  }
  return ok(paginate(list, params.page, params.limit || params.size))
}

/**
 * 处理单篇文章请求
 */
function handleArticleOne(params) {
  const id = Number(params.id)
  const article = mockArticles.find(a => a.id === id) || mockArticles[0]
  return ok(article)
}

/**
 * 处理评论列表请求（扁平化模式）
 */
function handleCommentFlat(params) {
  let list = [...mockComments]
  if (params.article_id) {
    list = list.filter(c => c.article_id === Number(params.article_id))
  }
  if (params.page_id) {
    list = list.filter(c => c.page_id === Number(params.page_id))
  }
  return ok(paginate(list, params.page, params.limit))
}

/**
 * 处理用户列表请求
 */
function handleUsersAll(params) {
  return ok(paginate(mockUsers, params.page, params.limit))
}

/**
 * 处理单个用户请求
 */
function handleUsersOne(params) {
  const id = Number(params.id)
  const user = mockUsers.find(u => u.id === id) || mockUsers[0]
  return ok(user)
}

/**
 * 处理搜索请求
 */
function handleSearch(params) {
  const keyword = (params.keyword || params.search || '').toLowerCase()
  if (!keyword) return ok({ data: [], count: 0 })
  const results = mockArticles.filter(a =>
    a.title.toLowerCase().includes(keyword) ||
    a.description.toLowerCase().includes(keyword)
  )
  return ok(paginate(results, params.page, params.limit))
}

/**
 * Mock路由主入口
 * 匹配请求方法和路径，返回对应的mock数据
 * @param {string} method - HTTP方法
 * @param {string} url - 请求URL（可能含query string）
 * @param {object} params - 请求参数（GET为params，POST为body）
 * @returns {object|null} mock响应数据
 */
export function mockHandler(method, url, params = {}) {
  // 分离路径和query参数
  const [path, queryString] = url.split('?')
  const query = parseQuery(queryString)
  const allParams = { ...query, ...(typeof params === 'object' ? params : {}) }
  const m = method.toUpperCase()

  // ==================== 认证相关 ====================
  // Mock模式: 任意账号密码都能登录成功，绕过后端认证校验
  if (m === 'POST' && path === '/api/comm/login') {
    return ok({ user: mockUser, token: mockToken })
  }
  if (m === 'POST' && path === '/api/comm/check-token') {
    return ok({ user: mockUser })
  }
  if (m === 'DELETE' && path === '/api/comm/logout') {
    return ok({})
  }
  if (m === 'POST' && path === '/api/comm/register') {
    return ok({ user: mockUser, token: mockToken })
  }
  if (m === 'POST' && path === '/api/comm/reset-password') {
    return ok({})
  }

  // ==================== 配置相关 ====================
  if (m === 'GET' && path === '/api/config/one') {
    return handleConfigOne(allParams)
  }
  if (m === 'POST' && path === '/api/config/save') {
    return ok({})
  }

  // ==================== 文章相关 ====================
  if (m === 'GET' && path === '/api/article/all') {
    return handleArticleAll(allParams)
  }
  if (m === 'GET' && path === '/api/article/one') {
    return handleArticleOne(allParams)
  }
  if (m === 'GET' && path === '/api/article/count') {
    let count = mockArticles.length
    if (allParams.group_id) {
      count = mockArticles.filter(a => a.group?.id === Number(allParams.group_id)).length
    }
    if (allParams.author_id) {
      count = mockArticles.filter(a => a.author?.id === Number(allParams.author_id)).length
    }
    return ok(count)
  }
  if (m === 'POST' && path === '/api/article/create') {
    return ok({ id: Date.now() })
  }
  if (m === 'PUT' && path === '/api/article/update') {
    return ok({})
  }
  if (m === 'DELETE' && (path === '/api/article/remove' || path === '/api/article/delete' || path === '/api/article/clear')) {
    return ok({})
  }
  if (m === 'PUT' && path === '/api/article/restore') {
    return ok({})
  }

  // ==================== 文章分组 ====================
  if (m === 'GET' && path === '/api/article-group/all') {
    return ok(paginate(mockArticleGroups, allParams.page, allParams.limit || 100))
  }
  if (m === 'GET' && path === '/api/article-group/column') {
    return ok(mockArticleGroups)
  }
  if (m === 'GET' && path === '/api/article-group/tree') {
    return ok(mockArticleGroups)
  }
  if (m === 'GET' && path === '/api/article-group/count') {
    return ok(mockArticleGroups.length)
  }
  if (m === 'POST' && path === '/api/article-group/create') {
    return ok({ id: Date.now() })
  }
  if (m === 'PUT' && path === '/api/article-group/update') {
    return ok({})
  }
  if (m === 'DELETE' && (path === '/api/article-group/remove' || path === '/api/article-group/delete' || path === '/api/article-group/clear')) {
    return ok({})
  }
  if (m === 'PUT' && path === '/api/article-group/restore') {
    return ok({})
  }

  // ==================== 页面相关 ====================
  if (m === 'GET' && path === '/api/pages/all') {
    return ok(paginate(mockPages, allParams.page, allParams.limit || 100))
  }
  if (m === 'GET' && path === '/api/pages/column') {
    return ok(mockPages)
  }
  if (m === 'GET' && path === '/api/pages/one') {
    const id = Number(allParams.id)
    const key = allParams.key
    let page = mockPages[0]
    if (id) page = mockPages.find(p => p.id === id) || mockPages[0]
    if (key) page = mockPages.find(p => p.key === key) || mockPages[0]
    return ok(page)
  }
  if (m === 'GET' && path === '/api/pages/count') {
    return ok(mockPages.length)
  }
  if (m === 'POST' && path === '/api/pages/create') {
    return ok({ id: Date.now() })
  }
  if (m === 'PUT' && path === '/api/pages/update') {
    return ok({})
  }
  if (m === 'DELETE' && (path === '/api/pages/remove' || path === '/api/pages/delete' || path === '/api/pages/clear')) {
    return ok({})
  }
  if (m === 'PUT' && path === '/api/pages/restore') {
    return ok({})
  }

  // ==================== 用户相关 ====================
  if (m === 'GET' && path === '/api/users/all') {
    return handleUsersAll(allParams)
  }
  if (m === 'GET' && path === '/api/users/one') {
    return handleUsersOne(allParams)
  }
  if (m === 'PUT' && (path === '/api/users/update' || path === '/api/users/status' || path === '/api/users/email' || path === '/api/users/phone')) {
    return ok({})
  }
  if (m === 'DELETE' && (path === '/api/users/remove' || path === '/api/users/delete' || path === '/api/users/clear')) {
    return ok({})
  }
  if (m === 'PUT' && path === '/api/users/restore') {
    return ok({})
  }

  // ==================== 标签相关 ====================
  if (m === 'GET' && path === '/api/tags/all') {
    return ok(paginate(mockTags, allParams.page, allParams.limit || 100))
  }
  if (m === 'GET' && path === '/api/tags/column') {
    return ok(mockTags)
  }
  if (m === 'GET' && path === '/api/tags/count') {
    return ok(mockTags.length)
  }
  if (m === 'POST' && path === '/api/tags/save') {
    return ok({ id: Date.now() })
  }
  if (m === 'DELETE' && (path === '/api/tags/remove' || path === '/api/tags/delete' || path === '/api/tags/clear')) {
    return ok({})
  }
  if (m === 'PUT' && path === '/api/tags/restore') {
    return ok({})
  }

  // ==================== 评论相关 ====================
  if (m === 'GET' && path === '/api/comment/all') {
    return ok(paginate(mockComments, allParams.page, allParams.limit))
  }
  if (m === 'GET' && path === '/api/comment/flat') {
    return handleCommentFlat(allParams)
  }
  if (m === 'GET' && path === '/api/comment/count') {
    let count = mockComments.length
    if (allParams.article_id) {
      count = mockComments.filter(c => c.article_id === Number(allParams.article_id)).length
    }
    return ok(count)
  }
  if (m === 'POST' && path === '/api/comment/create') {
    return ok({ id: Date.now() })
  }

  // ==================== 友链相关 ====================
  if (m === 'GET' && path === '/api/links/all') {
    return ok(paginate(mockLinks, allParams.page, allParams.limit || 100))
  }
  if (m === 'GET' && path === '/api/links/column') {
    return ok(mockLinks)
  }
  if (m === 'GET' && path === '/api/links/count') {
    return ok(mockLinks.length)
  }
  if (m === 'POST' && path === '/api/links/create') {
    return ok({ id: Date.now() })
  }
  if (m === 'PUT' && path === '/api/links/update') {
    return ok({})
  }
  if (m === 'DELETE' && (path === '/api/links/remove' || path === '/api/links/delete' || path === '/api/links/clear')) {
    return ok({})
  }
  if (m === 'PUT' && path === '/api/links/restore') {
    return ok({})
  }

  // ==================== 友链分组 ====================
  if (m === 'GET' && path === '/api/links-group/all') {
    return ok(paginate(mockLinksGroups, allParams.page, allParams.limit || 100))
  }
  if (m === 'GET' && path === '/api/links-group/column') {
    return ok(mockLinksGroups)
  }
  if (m === 'GET' && path === '/api/links-group/count') {
    return ok(mockLinksGroups.length)
  }
  if (m === 'POST' && path === '/api/links-group/create') {
    return ok({ id: Date.now() })
  }
  if (m === 'PUT' && path === '/api/links-group/update') {
    return ok({})
  }
  if (m === 'DELETE' && (path === '/api/links-group/remove' || path === '/api/links-group/delete' || path === '/api/links-group/clear')) {
    return ok({})
  }
  if (m === 'PUT' && path === '/api/links-group/restore') {
    return ok({})
  }

  // ==================== 轮播图 ====================
  if (m === 'GET' && path === '/api/banner/all') {
    return ok(paginate(mockBanners, allParams.page, allParams.limit || 100))
  }
  if (m === 'GET' && path === '/api/banner/column') {
    return ok(mockBanners)
  }
  if (m === 'GET' && path === '/api/banner/count') {
    return ok(mockBanners.length)
  }
  if (m === 'POST' && path === '/api/banner/create') {
    return ok({ id: Date.now() })
  }
  if (m === 'PUT' && path === '/api/banner/update') {
    return ok({})
  }
  if (m === 'DELETE' && (path === '/api/banner/remove' || path === '/api/banner/delete' || path === '/api/banner/clear')) {
    return ok({})
  }
  if (m === 'PUT' && path === '/api/banner/restore') {
    return ok({})
  }

  // ==================== 经验/互动 ====================
  if (m === 'POST' && (path === '/api/exp/like' || path === '/api/exp/share' || path === '/api/exp/collect')) {
    return ok({ status: true })
  }
  if (m === 'POST' && path === '/api/exp/check-in') {
    return ok({ exp: 10, continuous: 1 })
  }
  if (m === 'GET' && path === '/api/exp/check-in/status') {
    return ok({ checked: false, continuous: 0 })
  }
  if (m === 'GET' && path === '/api/exp/count') {
    return ok(5)
  }
  if (m === 'GET' && path === '/api/exp/one') {
    return ok({ liked: false, shared: false, collected: false })
  }

  // ==================== 搜索 ====================
  if (m === 'GET' && (path === '/api/search/article' || path === '/api/search/pages' || path === '/api/search/tags')) {
    return handleSearch(allParams)
  }

  // ==================== 文件上传 ====================
  if (m === 'POST' && path === '/api/file/upload') {
    return ok({ url: '/mock/uploaded-file.png', name: 'uploaded-file.png' })
  }

  // ==================== 系统信息 ====================
  if (m === 'GET' && path === '/api/system/info') {
    return ok(mockSystemInfo)
  }

  // ==================== IP黑名单 ====================
  if (m === 'GET' && path === '/api/ip-black/all') {
    return ok(paginate([], allParams.page, allParams.limit))
  }
  if (m === 'POST' && path === '/api/ip-black/create') {
    return ok({ id: Date.now() })
  }
  if (m === 'DELETE' && (path === '/api/ip-black/remove' || path === '/api/ip-black/delete' || path === '/api/ip-black/clear')) {
    return ok({})
  }

  // ==================== QPS预警 ====================
  if (m === 'GET' && path === '/api/qps-warn/all') {
    return ok(paginate([], allParams.page, allParams.limit))
  }
  if (m === 'POST' && path === '/api/qps-warn/create') {
    return ok({ id: Date.now() })
  }
  if (m === 'PUT' && path === '/api/qps-warn/update') {
    return ok({})
  }
  if (m === 'DELETE' && (path === '/api/qps-warn/remove' || path === '/api/qps-warn/delete' || path === '/api/qps-warn/clear')) {
    return ok({})
  }

  // ==================== 等级 ====================
  if (m === 'GET' && path === '/api/level/all') {
    return ok(paginate(mockLevels, allParams.page, allParams.limit || 100))
  }
  if (m === 'GET' && path === '/api/level/count') {
    return ok(mockLevels.length)
  }
  if (m === 'POST' && path === '/api/level/create') {
    return ok({ id: Date.now() })
  }
  if (m === 'PUT' && path === '/api/level/update') {
    return ok({})
  }
  if (m === 'DELETE' && (path === '/api/level/remove' || path === '/api/level/delete' || path === '/api/level/clear')) {
    return ok({})
  }

  // ==================== 公告 ====================
  if (m === 'GET' && path === '/api/placard/all') {
    return ok(paginate(mockPlacards, allParams.page, allParams.limit || 100))
  }
  if (m === 'GET' && path === '/api/placard/count') {
    return ok(mockPlacards.length)
  }
  if (m === 'POST' && path === '/api/placard/create') {
    return ok({ id: Date.now() })
  }
  if (m === 'PUT' && path === '/api/placard/update') {
    return ok({})
  }
  if (m === 'DELETE' && (path === '/api/placard/remove' || path === '/api/placard/delete' || path === '/api/placard/clear')) {
    return ok({})
  }

  // ==================== API密钥 ====================
  if (m === 'GET' && path === '/api/api-keys/all') {
    return ok(paginate(mockApiKeys, allParams.page, allParams.limit || 100))
  }
  if (m === 'POST' && path === '/api/api-keys/save') {
    return ok({ id: Date.now() })
  }
  if (m === 'DELETE' && (path === '/api/api-keys/remove' || path === '/api/api-keys/delete' || path === '/api/api-keys/clear')) {
    return ok({})
  }
  if (m === 'PUT' && path === '/api/api-keys/restore') {
    return ok({})
  }

  // ==================== 权限相关 ====================
  if (m === 'GET' && path === '/api/auth-pages/column') {
    return ok(mockAuthPages)
  }
  if (m === 'GET' && path === '/api/auth-pages/all') {
    return ok(paginate(mockAuthPages, allParams.page, allParams.limit || 100))
  }
  if (m === 'GET' && path === '/api/auth-rules/column') {
    return ok(mockAuthRules)
  }
  if (m === 'GET' && path === '/api/auth-rules/all') {
    return ok(paginate(mockAuthRules, allParams.page, allParams.limit || 100))
  }
  if (m === 'GET' && path === '/api/auth-group/column') {
    return ok([{ key: 'admin', name: '管理员' }, { key: 'editor', name: '编辑' }, { key: 'user', name: '普通用户' }])
  }
  if (m === 'GET' && path === '/api/auth-group/all') {
    return ok(paginate([{ id: 1, name: '管理员', key: 'admin', description: '拥有所有权限' }, { id: 2, name: '编辑', key: 'editor', description: '管理文章和页面' }, { id: 3, name: '普通用户', key: 'user', description: '基础浏览权限' }], allParams.page, allParams.limit || 100))
  }

  // ==================== 开发接口 ====================
  if (m === 'GET' && path === '/dev/info/time') {
    return ok({ unix: Math.floor(Date.now() / 1000) })
  }

  // ==================== 兜底 ====================
  // 未匹配到的端点返回通用成功，避免前端报错
  console.warn(`[Mock] 未匹配的请求: ${m} ${path}`, allParams)
  return ok({})
}
