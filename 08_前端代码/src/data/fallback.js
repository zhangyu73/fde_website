/**
 * 前端兜底数据：后端 / 数据库未就绪时使用，保证网站始终可展示。
 * 内容与 07_后端代码/src/main/resources/sql/init_fde_site.sql 保持一致。
 */

export const fallbackServices = [
  {
    groupKey: 'dashboard',
    groupName: '大屏设计与部署',
    groupIcon: 'Monitor',
    groupSubtitle: '数据可视化 · 决策驾驶舱',
    groupDesc: '面向生产、仓储、供应链、营销等核心场景，提供从视觉设计到硬件部署的一体化大屏解决方案，让数据一目了然、决策一屏掌控。',
    badge: 'badge-blue',
    items: [
      { itemName: '生产大屏', itemDesc: '产线实时状态、产能达成、设备OEE、异常预警一屏统览，支撑车间快速决策。', tags: '实时监控,产能分析,OEE' },
      { itemName: '仓储大屏', itemDesc: '库位占用、出入库动态、呆滞预警、周转效率可视化，让仓库运转尽在掌握。', tags: '库存可视化,出入库,周转分析' },
      { itemName: '供应链大屏', itemDesc: '上下游协同、采购在途、供应商绩效、风险预警全链路呈现，构建韧性供应链。', tags: '供应链全景,在途跟踪,风险预警' },
      { itemName: '营销大屏', itemDesc: '销售看板、渠道分析、业绩排行、市场趋势图表化，驱动营销决策数据化。', tags: '销售看板,渠道分析,业绩排行' }
    ]
  },
  {
    groupKey: 'iot',
    groupName: '工业物联网平台',
    groupIcon: 'Connection',
    groupSubtitle: '数据采集 · 集成 · 建模 · Agent',
    groupDesc: '打通设备与系统的数据孤岛，提供数据采集、集成、建模到 Agent 智能编排的全栈能力，构建企业级工业物联网底座。',
    badge: 'badge-cyan',
    items: [
      { itemName: '数据采集', itemDesc: '支持 PLC / DCS / Modbus / OPC UA 等多协议接入，实时采集设备与工艺数据。', tags: '多协议接入,边缘采集,实时数据' },
      { itemName: '数据集成', itemDesc: '打通 ERP / MES / WMS 等异构系统，统一数据标准，消除数据孤岛。', tags: '系统集成,数据标准,ETL' },
      { itemName: '数据建模', itemDesc: '构建设备、工艺、能效等主题模型，沉淀可复用的分析指标与标签体系。', tags: '主题建模,指标沉淀,标签体系' },
      { itemName: 'Agent 编排', itemDesc: '基于大模型与工具链编排智能 Agent，实现异常诊断、智能问答、自动决策。', tags: 'LLM,智能体,自动决策' }
    ]
  },
  {
    groupKey: 'scenario',
    groupName: '场景升级服务',
    groupIcon: 'SetUp',
    groupSubtitle: '六大业务环节数字化升级',
    groupDesc: '围绕设计、采购、销售、生产、发货、储运六大业务环节，提供针对性的场景化升级服务，让每个环节都产生可度量的价值。',
    badge: 'badge-purple',
    items: [
      { itemName: '设计环节', itemDesc: '打通设计-工艺-生产数据链，支持 BOM 协同、图纸管理与设计变更高效流转。', tags: 'BOM协同,图纸管理,设计变更' },
      { itemName: '采购环节', itemDesc: '供应商协同、采购寻源、在途跟踪与对账自动化，降低采购成本与风险。', tags: '供应商协同,采购寻源,对账自动化' },
      { itemName: '销售环节', itemDesc: '订单全流程跟踪、报价与合同管理、回款预警，提升销售转化与回款效率。', tags: '订单跟踪,合同管理,回款预警' },
      { itemName: '生产环节', itemDesc: '排产优化、工序流转、质量追溯与设备联动，实现生产过程透明可控。', tags: '排产优化,工序流转,质量追溯' },
      { itemName: '发货环节', itemDesc: '智能配载、装车核对、物流跟踪与签收确认，让每一票货准时交付。', tags: '智能配载,物流跟踪,签收确认' },
      { itemName: '储运环节', itemDesc: '在库温湿度、货位调度、路径优化与异常预警，保障储运全程可视。', tags: '仓储温控,货位调度,路径优化' }
    ]
  }
]

export const fallbackStats = [
  { statLabel: '交付项目', statValue: '60', statUnit: '+' },
  { statLabel: '覆盖行业', statValue: '8', statUnit: '个' },
  { statLabel: '落地点亮场景', statValue: '45', statUnit: '+' },
  { statLabel: '服务环节', statValue: '5', statUnit: '环' },
  { statLabel: '客户满意度', statValue: '98', statUnit: '%' }
]

export const fallbackProfile = {
  brand: 'FDE 交付服务',
  title: '面向制造业的一站式数字化交付',
  slogan: '从调研到运维，让每一套系统真正落地',
  intro: '专注 FDE（Forward Deployed Engineer）企业服务：以交付结果为导向，深入客户现场，覆盖需求调研、方案规划、系统开发、上线部署、持续运维的完整链路，为大屏可视化、工业物联网、场景化升级提供端到端的落地能力。',
  stages: [
    { key: '调研', name: '需求调研', desc: '深入现场梳理业务流程、数据现状与痛点，形成可落地的需求基线。' },
    { key: '规划', name: '方案规划', desc: '输出系统架构、数据模型与实施路线图，明确边界与交付里程碑。' },
    { key: '开发', name: '系统开发', desc: '前后端一体化开发，高保真设计先行，代码规范与接口文档同步沉淀。' },
    { key: '部署', name: '上线部署', desc: '容器化部署、数据迁移、灰度验证，确保平稳切换与业务连续性。' },
    { key: '运维', name: '持续运维', desc: '监控告警、性能优化、版本迭代，长期陪伴业务持续升级。' }
  ],
  contact: { email: 'fde@example.com', phone: '138-0000-0000', wechat: 'FDE_Delivery', location: '中国 · 华东' }
}

// 45 条案例（与 SQL 一致）
export const fallbackCases = [
  { industry: '化工新材料', subIndustry: '氯碱化工', sceneName: '离子膜电解实时监控大屏', sceneDesc: '实时呈现电解槽电压、电流密度、碱液浓度与能耗，异常自动预警。', tags: '生产大屏,数据采集', isLit: 1 },
  { industry: '化工新材料', subIndustry: '氯碱化工', sceneName: 'DCS 工艺数据集成', sceneDesc: '对接 DCS 系统统一采集工艺参数，构建生产数据湖。', tags: '数据集成,数据采集', isLit: 1 },
  { industry: '化工新材料', subIndustry: '氯碱化工', sceneName: '原盐-电石-PVC 供应链全景', sceneDesc: '从原料到成品的全链路供应链可视化与在途跟踪。', tags: '供应链大屏,供应链全景', isLit: 1 },
  { industry: '化工新材料', subIndustry: '氯碱化工', sceneName: '生产排产与能耗优化', sceneDesc: '基于装置负荷与电价的分时排产优化，降低综合能耗。', tags: '生产环节,排产优化', isLit: 0 },
  { industry: '化工新材料', subIndustry: '精细化工', sceneName: '配方工艺参数大屏', sceneDesc: '配方批次、反应温度压力曲线集中监控，保障工艺稳定。', tags: '生产大屏,数据采集', isLit: 1 },
  { industry: '化工新材料', subIndustry: '精细化工', sceneName: '反应釜 IoT 采集', sceneDesc: '反应釜温度、压力、搅拌转速秒级采集与异常告警。', tags: '数据采集,边缘采集', isLit: 1 },
  { industry: '化工新材料', subIndustry: '精细化工', sceneName: '采购协同与对账', sceneDesc: '供应商在线协同报价，采购在途跟踪与自动对账。', tags: '采购环节,对账自动化', isLit: 1 },
  { industry: '化工新材料', subIndustry: '涂料油墨', sceneName: '调色车间生产大屏', sceneDesc: '调色配方、生产进度与质检结果一屏统览。', tags: '生产大屏,产能分析', isLit: 1 },
  { industry: '化工新材料', subIndustry: '涂料油墨', sceneName: '成品仓储可视化', sceneDesc: '库位占用、批次效期与出入库动态实时可视。', tags: '仓储大屏,库存可视化', isLit: 1 },
  { industry: '装备制造', subIndustry: '机械加工', sceneName: '机加车间生产大屏', sceneDesc: '设备 OEE、在制工单、工序进度与异常实时看板。', tags: '生产大屏,OEE', isLit: 1 },
  { industry: '装备制造', subIndustry: '机械加工', sceneName: '设备点检保养 IoT', sceneDesc: '设备振动、温度采集与点检保养计划联动预警。', tags: '数据采集,设备联网', isLit: 1 },
  { industry: '装备制造', subIndustry: '机械加工', sceneName: '设计 BOM 协同', sceneDesc: '设计-工艺 BOM 协同与图纸版本管理，减少错漏。', tags: '设计环节,BOM协同', isLit: 1 },
  { industry: '装备制造', subIndustry: '汽车零部件', sceneName: '总装产线监控大屏', sceneDesc: '节拍、在制、直通率与 Andon 异常实时呈现。', tags: '生产大屏,实时监控', isLit: 1 },
  { industry: '装备制造', subIndustry: '汽车零部件', sceneName: 'AGV 物流数据集成', sceneDesc: 'AGV 调度与线边库存集成，实现物流透明化。', tags: '数据集成,物流跟踪', isLit: 1 },
  { industry: '装备制造', subIndustry: '汽车零部件', sceneName: '发货配载与签收', sceneDesc: '智能配载、装车核对与全程物流签收闭环。', tags: '发货环节,智能配载', isLit: 0 },
  { industry: '装备制造', subIndustry: '电气设备', sceneName: '装配线生产大屏', sceneDesc: '装配工位进度、质量数据与交付达成率可视化。', tags: '生产大屏,产能分析', isLit: 1 },
  { industry: '装备制造', subIndustry: '电气设备', sceneName: '能耗数据建模', sceneDesc: '按产线/工序构建能耗模型，识别节能空间。', tags: '数据建模,指标沉淀', isLit: 1 },
  { industry: '食品饮料', subIndustry: '肉制品加工', sceneName: '冷链生产监控大屏', sceneDesc: '屠宰分割到成品全流程温控与产量实时监控。', tags: '生产大屏,冷链', isLit: 1 },
  { industry: '食品饮料', subIndustry: '肉制品加工', sceneName: '批次全链条追溯', sceneDesc: '从原料到成品的批次追溯与扫码查询。', tags: '数据采集,质量追溯', isLit: 1 },
  { industry: '食品饮料', subIndustry: '肉制品加工', sceneName: '储运温湿度管控', sceneDesc: '在库与在途温湿度监控，超限自动预警。', tags: '储运环节,仓储温控', isLit: 1 },
  { industry: '食品饮料', subIndustry: '酒类酿造', sceneName: '酿造工艺大屏', sceneDesc: '发酵、蒸馏、储酒工艺参数集中展示与预警。', tags: '生产大屏,数据采集', isLit: 1 },
  { industry: '食品饮料', subIndustry: '酒类酿造', sceneName: '发酵过程数据采集', sceneDesc: '发酵温度、糖度、酒精度在线采集与曲线分析。', tags: '数据采集,数据建模', isLit: 1 },
  { industry: '食品饮料', subIndustry: '乳制品', sceneName: '灌装线监控大屏', sceneDesc: '灌装速度、合格率、在制品与停机原因可视化。', tags: '生产大屏,实时监控', isLit: 1 },
  { industry: '食品饮料', subIndustry: '乳制品', sceneName: '发运调度与在途跟踪', sceneDesc: '发运计划、装车与在途温控一体化管理。', tags: '发货环节,物流跟踪', isLit: 1 },
  { industry: '新能源', subIndustry: '锂电池', sceneName: '洁净车间生产大屏', sceneDesc: '电芯工序环境、良率与稼动率实时看板。', tags: '生产大屏,实时监控', isLit: 1 },
  { industry: '新能源', subIndustry: '锂电池', sceneName: '电芯质量数据建模', sceneDesc: '构建电芯质量主题模型，定位不良根因。', tags: '数据建模,质量追溯', isLit: 1 },
  { industry: '新能源', subIndustry: '锂电池', sceneName: 'Agent 智能排产', sceneDesc: '基于大模型 Agent 的订单交期与产能智能编排。', tags: 'Agent 编排,排产优化', isLit: 0 },
  { industry: '新能源', subIndustry: '光伏组件', sceneName: '串焊产线监控大屏', sceneDesc: '串焊节拍、破片率与设备状态实时可视。', tags: '生产大屏,产能分析', isLit: 1 },
  { industry: '新能源', subIndustry: '光伏组件', sceneName: '成品仓储可视化', sceneDesc: '组件库位、批次与出货计划一屏统览。', tags: '仓储大屏,库存可视化', isLit: 1 },
  { industry: '电子信息', subIndustry: '电子元器件', sceneName: 'SMT 产线大屏', sceneDesc: '贴片产能、直通率、抛料率与设备状态监控。', tags: '生产大屏,实时监控', isLit: 1 },
  { industry: '电子信息', subIndustry: '电子元器件', sceneName: '测试数据采集集成', sceneDesc: 'ATE 测试数据采集与不良品追溯集成。', tags: '数据采集,数据集成', isLit: 1 },
  { industry: '电子信息', subIndustry: 'PCB制造', sceneName: '压合工序大屏', sceneDesc: '压合温度压力曲线、良率与在制实时监控。', tags: '生产大屏,数据采集', isLit: 1 },
  { industry: '电子信息', subIndustry: 'PCB制造', sceneName: '销售订单看板', sceneDesc: '订单-排产-交付联动，回款与业绩排行榜。', tags: '销售环节,订单跟踪', isLit: 1 },
  { industry: '医药健康', subIndustry: '原料药', sceneName: 'GMP 合规监控大屏', sceneDesc: '洁净区环境、工艺参数与偏差预警合规可视化。', tags: '生产大屏,质量追溯', isLit: 1 },
  { industry: '医药健康', subIndustry: '原料药', sceneName: '反应过程 IoT 采集', sceneDesc: '反应温度、pH、溶氧在线采集与批次留痕。', tags: '数据采集,数据建模', isLit: 1 },
  { industry: '医药健康', subIndustry: '原料药', sceneName: '采购寻源与供应商协同', sceneDesc: '原辅料供应商协同、资质与到货追踪。', tags: '采购环节,供应商协同', isLit: 1 },
  { industry: '医药健康', subIndustry: '医疗器械', sceneName: '装配追溯大屏', sceneDesc: 'UDI 追溯、装配工序与灭菌记录可视化。', tags: '生产大屏,质量追溯', isLit: 1 },
  { industry: '纺织服装', subIndustry: '面料织造', sceneName: '织造车间大屏', sceneDesc: '织机效率、断经断纬与产量实时监控。', tags: '生产大屏,产能分析', isLit: 1 },
  { industry: '纺织服装', subIndustry: '面料织造', sceneName: '能耗数据建模', sceneDesc: '按机台构建能耗模型，优化用电结构。', tags: '数据建模,指标沉淀', isLit: 1 },
  { industry: '纺织服装', subIndustry: '服装加工', sceneName: '吊挂流水线大屏', sceneDesc: '吊挂线节拍、在制与工人效率实时看板。', tags: '生产大屏,实时监控', isLit: 1 },
  { industry: '纺织服装', subIndustry: '服装加工', sceneName: '设计打版协同', sceneDesc: '款式设计、打版与样衣协同流转。', tags: '设计环节,设计变更', isLit: 0 },
  { industry: '仓储物流', subIndustry: '冷链物流', sceneName: '冷库温控大屏', sceneDesc: '分区温度、开门次数与能耗实时监控预警。', tags: '仓储大屏,仓储温控', isLit: 1 },
  { industry: '仓储物流', subIndustry: '冷链物流', sceneName: '储运路径优化', sceneDesc: '在途温控与配送路径优化，保障全程冷链。', tags: '储运环节,路径优化', isLit: 1 },
  { industry: '仓储物流', subIndustry: '电商仓储', sceneName: '智能仓储大屏', sceneDesc: '库位热力、波次拣选与订单履约实时可视。', tags: '仓储大屏,库存可视化', isLit: 1 },
  { industry: '仓储物流', subIndustry: '电商仓储', sceneName: 'WMS-ERP 数据集成', sceneDesc: '打通 WMS 与 ERP，实现库存与订单实时同步。', tags: '数据集成,ETL', isLit: 1 }
]

/** 由案例列表派生行业目录 */
export function buildIndustries(cases) {
  const map = new Map()
  for (const c of cases) {
    if (!map.has(c.industry)) {
      map.set(c.industry, { industry: c.industry, subIndustries: [], caseCount: 0 })
    }
    const g = map.get(c.industry)
    if (!g.subIndustries.includes(c.subIndustry)) g.subIndustries.push(c.subIndustry)
    g.caseCount += 1
  }
  return Array.from(map.values())
}
