import request from './request'

export const contentApi = {
  // 三大服务板块（含子项）
  getServices: () => request.get('/services'),
  // 案例列表（可选按行业过滤）
  getCases: (industry) => request.get('/cases', { params: industry ? { industry } : {} }),
  // 行业目录
  getIndustries: () => request.get('/cases/industries'),
  // 首页统计
  getStats: () => request.get('/stats'),
  // 个人 / 品牌档案
  getProfile: () => request.get('/profile')
}
