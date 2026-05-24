// Mock站点配置数据
// 站点名优先从环境变量VITE_TITLE读取
const SITE_TITLE = import.meta.env.VITE_TITLE || 'Blog'

export const xiao_functions = {
  title: SITE_TITLE,
  favicon: '',
  logo: '',
  sidebar_enabled: true,
  enable_socket: false,
  enable_custom_style: false,
  maintenance: { enabled: false },
  auth_dialog_agreement: { enabled: false },
  custom_code: { head: '', body: '' },
  footer: {
    enabled: true,
    text: `© ${new Date().getFullYear()} ${SITE_TITLE}`,
    icp: ''
  },
  float_buttons: {
    enabled: true,
    buttons: []
  },
  reward: {
    enabled: false,
    wechat: '',
    alipay: ''
  },
  comment: {
    enabled: true,
    placeholder: '说点什么吧...'
  },
  article: {
    page_size: 10,
    show_toc: true
  }
}

export const ALLOW_REGISTER = { value: 1 }

export const mockConfigMap = {
  xiao_functions,
  ALLOW_REGISTER
}
