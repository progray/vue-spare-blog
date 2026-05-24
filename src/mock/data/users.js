// Mock用户数据 - 35条，使列表出现分页
export const mockUser = {
  id: 1,
  account: 'admin',
  nickname: 'Mock Admin',
  email: 'admin@mock.local',
  phone: '13800000000',
  avatar: '',
  status: 0,
  description: 'Mock administrator account for frontend-only mode',
  create_time: '2024-01-01 00:00:00',
  update_time: '2024-01-01 00:00:00',
  login_time: '2024-06-01 10:00:00',
  result: {
    auth: {
      all: true,
      group: {
        list: [{ key: 'admin', name: '管理员' }]
      }
    }
  }
}

export const mockToken = 'mock-token-frontend-only'

// 辅助函数: 生成用户
const u = (id, account, nickname, email, opts = {}) => ({
  id, account, nickname, email,
  phone: `138${String(id).padStart(8, '0')}`,
  avatar: '', status: opts.status !== undefined ? opts.status : 0,
  description: opts.desc || 'A sample user',
  create_time: opts.create_time || `2024-${String((id % 12) + 1).padStart(2, '0')}-${String((id % 28) + 1).padStart(2, '0')} 10:00:00`,
  update_time: opts.update_time || `2024-${String((id % 12) + 1).padStart(2, '0')}-${String((id % 28) + 1).padStart(2, '0')} 10:00:00`,
  login_time: opts.login_time || `2024-06-${String((id % 28) + 1).padStart(2, '0')} 10:00:00`,
  result: {
    auth: {
      all: false,
      group: { list: [{ key: opts.group || 'user', name: opts.groupName || '普通用户' }] }
    }
  }
})

export const mockUsers = [
  mockUser,
  u(2, 'user1', '测试用户', 'user1@mock.local', { desc: 'A sample regular user' }),
  u(3, 'editor', '编辑', 'editor@mock.local', { group: 'editor', groupName: '编辑', desc: 'A sample editor user' }),
  u(4, 'zhangsan', '张三', 'zhangsan@mock.local', { create_time: '2024-02-10 09:00:00', login_time: '2024-06-05 08:00:00' }),
  u(5, 'lisi', '李四', 'lisi@mock.local', { create_time: '2024-02-14 14:30:00', status: 1, login_time: '2024-05-20 16:00:00' }),
  u(6, 'wangwu', '王五', 'wangwu@mock.local', { create_time: '2024-03-01 11:00:00', login_time: '2024-06-10 09:30:00' }),
  u(7, 'zhaoliu', '赵六', 'zhaoliu@mock.local', { create_time: '2024-03-05 15:45:00', desc: '前端开发工程师', login_time: '2024-06-12 10:00:00' }),
  u(8, 'sunqi', '孙七', 'sunqi@mock.local', { create_time: '2024-03-10 08:20:00', status: 1, desc: '后端开发工程师', login_time: '2024-05-28 14:00:00' }),
  u(9, 'zhouba', '周八', 'zhouba@mock.local', { create_time: '2024-03-15 13:10:00', desc: '全栈开发工程师', login_time: '2024-06-15 11:00:00' }),
  u(10, 'wujiu', '吴九', 'wujiu@mock.local', { create_time: '2024-03-20 16:30:00', login_time: '2024-06-08 07:45:00' }),
  u(11, 'zhengshi', '郑十', 'zhengshi@mock.local', { create_time: '2024-04-01 09:15:00', desc: 'UI设计师', login_time: '2024-06-18 09:00:00' }),
  u(12, 'alice', 'Alice', 'alice@mock.local', { create_time: '2024-04-05 10:45:00', group: 'editor', groupName: '编辑', login_time: '2024-06-20 13:00:00' }),
  u(13, 'bob', 'Bob', 'bob@mock.local', { create_time: '2024-04-10 12:30:00', desc: '数据分析师', login_time: '2024-06-22 10:30:00' }),
  u(14, 'charlie', 'Charlie', 'charlie@mock.local', { create_time: '2024-04-15 14:00:00', status: 1, login_time: '2024-06-01 16:00:00' }),
  u(15, 'david', 'David', 'david@mock.local', { create_time: '2024-04-20 08:50:00', desc: 'DevOps工程师', login_time: '2024-06-25 08:20:00' }),
  u(16, 'emma', 'Emma', 'emma@mock.local', { create_time: '2024-04-25 11:20:00', login_time: '2024-06-28 14:45:00' }),
  u(17, 'frank', 'Frank', 'frank@mock.local', { create_time: '2024-05-01 15:40:00', status: 1, desc: '测试工程师', login_time: '2024-06-30 09:15:00' }),
  u(18, 'grace', 'Grace', 'grace@mock.local', { create_time: '2024-05-05 09:30:00', desc: '产品经理', login_time: '2024-07-02 11:30:00' }),
  u(19, 'henry', 'Henry', 'henry@mock.local', { create_time: '2024-05-10 13:15:00', login_time: '2024-07-05 08:00:00' }),
  u(20, 'ivy', 'Ivy', 'ivy@mock.local', { create_time: '2024-05-15 10:00:00', desc: '安全工程师', login_time: '2024-07-08 15:00:00' }),
  u(21, 'jack', 'Jack', 'jack@mock.local', { create_time: '2024-05-20 16:45:00', login_time: '2024-07-10 12:00:00' }),
  u(22, 'kate', 'Kate', 'kate@mock.local', { create_time: '2024-05-25 08:10:00', status: 1, login_time: '2024-07-12 09:45:00' }),
  u(23, 'leo', 'Leo', 'leo@mock.local', { create_time: '2024-06-01 11:30:00', desc: '架构师', login_time: '2024-07-15 10:30:00' }),
  u(24, 'mia', 'Mia', 'mia@mock.local', { create_time: '2024-06-05 14:20:00', login_time: '2024-07-18 16:15:00' }),
  u(25, 'nick', 'Nick', 'nick@mock.local', { create_time: '2024-06-10 09:45:00', desc: '算法工程师', login_time: '2024-07-20 08:30:00' }),
  u(26, 'olivia', 'Olivia', 'olivia@mock.local', { create_time: '2024-06-15 12:00:00', status: 1, login_time: '2024-07-22 14:00:00' }),
  u(27, 'peter', 'Peter', 'peter@mock.local', { create_time: '2024-06-20 15:30:00', desc: '移动端开发', login_time: '2024-07-25 11:00:00' }),
  u(28, 'queen', 'Queen', 'queen@mock.local', { create_time: '2024-06-25 10:15:00', login_time: '2024-08-01 09:00:00' }),
  u(29, 'ryan', 'Ryan', 'ryan@mock.local', { create_time: '2024-07-01 08:45:00', desc: '游戏开发工程师', login_time: '2024-08-05 13:30:00' }),
  u(30, 'sara', 'Sara', 'sara@mock.local', { create_time: '2024-07-05 13:30:00', login_time: '2024-08-08 10:00:00' }),
  u(31, 'tom', 'Tom', 'tom@mock.local', { create_time: '2024-07-10 16:00:00', status: 1, desc: '嵌入式工程师', login_time: '2024-08-10 15:45:00' }),
  u(32, 'uma', 'Uma', 'uma@mock.local', { create_time: '2024-07-15 09:20:00', login_time: '2024-08-12 08:15:00' }),
  u(33, 'victor', 'Victor', 'victor@mock.local', { create_time: '2024-07-20 11:10:00', desc: '区块链工程师', login_time: '2024-08-15 14:30:00' }),
  u(34, 'wendy', 'Wendy', 'wendy@mock.local', { create_time: '2024-07-25 14:50:00', login_time: '2024-08-18 09:45:00' }),
  u(35, 'xander', 'Xander', 'xander@mock.local', { create_time: '2024-08-01 10:30:00', status: 1, desc: '云计算工程师', group: 'editor', groupName: '编辑', login_time: '2024-08-20 11:00:00' })
]