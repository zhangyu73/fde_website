# FDE 交付服务 · 个人品牌站

面向制造业客户的 **FDE（Forward Deployed Engineer，前置交付工程师）企业服务个人品牌站**，用于对外展示「大屏设计与部署 / 工业物联网平台 / 场景升级服务」三大能力板块，以及按行业归集的落地案例，帮助潜在客户快速理解服务范围、建立信任并产生咨询。

| 项目信息 | 内容 |
|---|---|
| 在线地址 | https://37rojm0iml9v5wolygp.traesite.cn |
| 前端访问（本地） | http://localhost:5176 |
| 后端接口（本地） | http://localhost:8083 |
| 当前版本 | V1.0 |

---

## 一、技术规范

### 1.1 技术栈

| 层级 | 技术 | 版本 | 说明 |
|---|---|---|---|
| 前端框架 | Vue | 3.4.21 | Composition API + `<script setup>` |
| 构建工具 | Vite | 5.2.8 | 开发端口 5176，`/api` 代理至 8083 |
| UI 组件 | Element Plus | 2.6.3 | 中文语言包，图标全量注册 |
| 路由 | Vue Router | 4.x | History 模式，标题联动 |
| HTTP | Axios | 1.6.8 | 统一实例 + 响应拦截解包 |
| 图表 | ECharts | 5.5.0 | 统计可视化备用依赖 |
| 后端框架 | Spring Boot | 3.2.5 | Web + Validation |
| JDK | Java | 17 | `java.version=17` |
| ORM | MyBatis-Plus | 3.5.5 | 驼峰映射、自增主键 |
| 接口文档 | springdoc-openapi | 2.3.0 | `/swagger-ui.html` |
| 数据库 | MySQL | 8.x | 实例端口 13307，库名 `fde_site` |
| 辅助库 | Lombok | 随 Boot 管理 | 仅后端实体/响应类 |

### 1.2 端口与运行形态

| 服务 | 端口 | 启动方式 |
|---|---|---|
| 前端 Vite 开发服务器 | 5176 | `npm run dev`（08_前端代码） |
| 后端 Spring Boot | 8083 | `start-backend.ps1` / `start-backend.cmd`（07_后端代码） |
| MySQL | 13307 | 本地实例，库 `fde_site` |

### 1.3 接口规范

- **风格**：RESTful，统一前缀 `/api`，全部为 `GET` 读接口。
- **统一响应**：`{ "code": 0, "message": "success", "data": <T> }`，成功 `code=0`，失败 `code=500`（见 [Result.java](file:///e:/01%E3%80%81%E6%97%A5%E5%B8%B8%E5%B7%A5%E4%BD%9C/SME_MOM_Project/%E6%8A%80%E6%9C%AF%E9%83%A8/%E4%BA%A7%E5%93%81/FDE%E6%9C%8D%E5%8A%A1%E4%B8%AA%E4%BA%BA%E7%BD%91%E7%AB%99/07_%E5%90%8E%E7%AB%AF%E4%BB%A3%E7%A0%81/src/main/java/com/fde/site/common/Result.java)）。
- **前端解包**：Axios 响应拦截器自动返回 `body.data`，业务代码无需重复取 `data`。
- **跨域**：后端 `CorsConfig` 允许前端开发地址直接调用。

| 方法 | 路径 | 说明 | 返回结构 |
|---|---|---|---|
| GET | `/api/services` | 三大服务板块（含子项） | `List<Map>` |
| GET | `/api/cases?industry=` | 案例列表，可按行业过滤 | `List<CaseItem>` |
| GET | `/api/cases/industries` | 行业目录（行业大类 → 细分行业） | `List<Map>` |
| GET | `/api/stats` | 首页统计指标 | `List<StatItem>` |
| GET | `/api/profile` | 个人 / 品牌档案（含 FDE 五阶段） | `Map` |

### 1.4 数据与降级策略

- 数据库初始化脚本：[init_fde_site.sql](file:///e:/01%E3%80%81%E6%97%A5%E5%B8%B8%E5%B7%A5%E4%BD%9C/SME_MOM_Project/%E6%8A%80%E6%9C%AF%E9%83%A8/%E4%BA%A7%E5%93%81/FDE%E6%9C%8D%E5%8A%A1%E4%B8%AA%E4%BA%BA%E7%BD%91%E7%AB%99/07_%E5%90%8E%E7%AB%AF%E4%BB%A3%E7%A0%81/src/main/resources/sql/init_fde_site.sql)（建库 + 4 张表 + 初始化内容）。
- **双重降级**：数据库未就绪时后端返回空集合；接口不可用时前端使用 [fallback.js](file:///e:/01%E3%80%81%E6%97%A5%E5%B8%B8%E5%B7%A5%E4%BD%9C/SME_MOM_Project/%E6%8A%80%E6%9C%AF%E9%83%A8/%E4%BA%A7%E5%93%81/FDE%E6%9C%8D%E5%8A%A1%E4%B8%AA%E4%BA%BA%E7%BD%91%E7%AB%99/08_%E5%89%8D%E7%AB%AF%E4%BB%A3%E7%A0%81/src/data/fallback.js) 内置兜底数据渲染，保证站点在无后端环境下完整可用（线上静态部署即依赖此能力）。

### 1.5 数据库表

| 表名 | 说明 |
|---|---|
| `fs_service_group` | 服务分组（大屏 / IoT / 场景升级） |
| `fs_service_item` | 服务子项（14 项） |
| `fs_case` | 案例场景（45 条，`is_lit` 标记是否已落地点亮） |
| `fs_stat` | 首页统计指标（5 条） |

> 本地开发默认数据库账号写在 `application.yml`，生产环境请通过环境变量覆盖，切勿直接沿用默认值。

### 1.6 编码约定

- 前端：单文件组件命名 PascalCase（`Home.vue`、`PublicLayout.vue`），视图集中在 `src/views`，共享布局在 `src/layouts`；接口统一经 `src/api/index.js` 暴露，禁止组件内直接写 `axios`。
- 后端：分层为 `controller → service → mapper → entity`，`common.Result` 统一封装响应，接口注解 `@Tag` / `@Operation` 同步维护 Swagger 文档。
- 路由：新增页面须在 `router/index.js` 注册并声明 `meta.title`，页面标题自动拼接为「页面名 · FDE 交付服务」。

---

## 二、设计规范

设计系统统一收敛在 [main.css](file:///e:/01%E3%80%81%E6%97%A5%E5%B8%B8%E5%B7%A5%E4%BD%9C/SME_MOM_Project/%E6%8A%80%E6%9C%AF%E9%83%A8/%E4%BA%A7%E5%93%81/FDE%E6%9C%8D%E5%8A%A1%E4%B8%AA%E4%BA%BA%E7%BD%91%E7%AB%99/08_%E5%89%8D%E7%AB%AF%E4%BB%A3%E7%A0%81/src/assets/main.css)，风格为 **淡蓝色科技风（Light Blue Tech）**：以淡蓝底 + 白色卡片为主，蓝色作为唯一主强调色。

### 2.1 色彩令牌

| 令牌 | 值 | 用途 |
|---|---|---|
| `--bg-primary` | `#eef5fd` | 页面底色（淡蓝） |
| `--bg-secondary` | `#f7fbff` | 次级区块 |
| `--bg-card` | `#ffffff` | 卡片底色（白） |
| `--bg-card-hover` | `#f6faff` | 卡片悬停 |
| `--bg-elevated` | `#ffffff` | 浮层 |
| `--border-color` | `#d7e5f6` | 默认边框（浅蓝灰） |
| `--border-glow` | `rgba(37,99,235,.35)` | 悬停强调边框 |
| `--text-primary` | `#16233d` | 主文字（深蓝黑） |
| `--text-secondary` | `#47607f` | 次文字 |
| `--text-muted` | `#7c8fa8` | 弱化文字 |
| `--accent-blue` | `#2563eb` | 主强调 |
| `--accent-cyan` | `#0369a1` | 次强调 / 交互高亮 |
| `--accent-green` | `#059669` | 成功 / 已落地 |
| `--accent-amber` | `#d97706` | 警示 |
| `--accent-purple` | `#7c3aed` | 辅助区分 |
| `--accent-red` | `#dc2626` | 错误 |

渐变：`--gradient-main`（蓝→青）、`--gradient-cyan`（青→绿）、`--gradient-warm`（橙→红）、`--gradient-purple`（紫→蓝）。标题高亮统一使用 `--gradient-main` 文字渐变。

### 2.2 排版与栅格

- 字体栈：`-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', sans-serif`。
- 行高基准 `1.65`，正文开启 `-webkit-font-smoothing: antialiased`。
- 字号阶梯：大标题 `34px / 700`，区块标题 `.section-title`（≤1024px 降为 28px，≤768px 降为 24px），标签 `.section-tag` `12px`（字距 3px、全大写），正文说明 `15px`。
- 栅格：`.container` 最大宽 `1280px`、左右内边距 `32px`（≤1024px 为 22px，≤768px 为 18px）；区块纵向留白 `.section` 上下 `88px`（依次降为 64px、52px），标题区下间距 `56px`。

### 2.3 组件规范

| 组件类 | 规范 |
|---|---|
| `.glass-card` | 圆角 `16px`，1px 边框，`--shadow-card`；悬停切换 `--bg-card-hover` + 青色发光边框，上移 `-4px` |
| `.btn` | 内边距 `13px 30px`，圆角 `10px`，字重 600，`gap 8px` |
| `.btn-primary` | 主渐变填充 + 蓝色投影，悬停上移 `-2px` 并加深投影 |
| `.btn-ghost` | 透明底 + 描边，悬停变青色文字/边框 |
| `.icon-badge` | `52×52`，圆角 `14px`，四套渐变（blue/cyan/warm/purple） |
| `.chip` | 胶囊标签，`12px`，蓝色半透明底 |
| `.section-tag` | 胶囊描边标签，青色文字 + 半透明底 |

### 2.4 动效规范

- 统一缓动：`cubic-bezier(0.22, 1, 0.36, 1)`，卡片过渡 `0.3s`，按钮 `0.25s`。
- 内置关键帧：`fadeInUp`（入场）、`floatY`（浮动）、`glowPulse`（呼吸光）、`shimmer`（流光）。
- 滚动显现：全局指令 `v-reveal`（`IntersectionObserver`，`threshold: 0.12`），元素进入视口淡入上移，触发后自动 `unobserve`。
- 滚动条：宽高 `4px`，透明轨道，蓝色半透明滑块（`rgba(37,99,235,.28)`），悬停加深至 `.55`。
- 页面滚动：`scroll-behavior: smooth`，路由跳转回到顶部。

### 2.5 背景与响应式

- 背景为淡蓝渐变底 + 三层固定径向光晕（蓝 10% 左上 / 天蓝 90% 顶部 / 紫 6% 底部），层级 `z-index: -1`，不拦截鼠标事件。
- 断点：`1024px`（平板，收敛容器与字号）、`768px`（移动端，进一步压缩留白与标题）；顶栏导航在 `900px` 以下折叠为汉堡菜单。

---

## 三、代码路径

### 3.1 目录结构

```
FDE服务个人网站/
├── README.md                        # 本文件：技术规范 / 设计规范 / 代码路径
├── 00_产品索引.md                    # 产品资产全量索引
├── 01_产品规划/
│   └── 产品定位.md                   # 产品定位、目标用户、页面结构
├── 07_后端代码/                      # Spring Boot 内容服务（8083）
│   ├── pom.xml                      # com.fde:fde-site:1.0.0
│   ├── .m2/settings.xml             # 本地仓库 + 阿里云镜像
│   ├── start-backend.ps1 / .cmd     # 启动脚本
│   └── src/main/
│       ├── java/com/fde/site/
│       │   ├── FdeSiteApplication.java
│       │   ├── common/Result.java
│       │   ├── config/{CorsConfig, OpenApiConfig}.java
│       │   ├── controller/ContentController.java
│       │   ├── service/ContentService.java
│       │   ├── mapper/*Mapper.java
│       │   └── entity/{ServiceGroup, ServiceItem, CaseItem, StatItem}.java
│       └── resources/
│           ├── application.yml
│           └── sql/init_fde_site.sql
└── 08_前端代码/                      # Vue3 + Vite 站点（5176）
    ├── index.html
    ├── package.json
    ├── vite.config.js               # 端口 5176，/api → http://localhost:8083
    └── src/
        ├── main.js                  # Element Plus 注册 + v-reveal 指令
        ├── App.vue
        ├── router/index.js          # 4 路由 + 标题联动 + 滚动置顶
        ├── api/{request.js, index.js}
        ├── assets/main.css          # 淡蓝色科技风设计系统
        ├── assets/wechat-qr.jpg     # 微信二维码素材
        ├── data/fallback.js         # 兜底数据
        ├── layouts/PublicLayout.vue  # 顶栏导航 + 页脚
        └── views/{Home, Services, Cases, About}.vue
```

### 3.2 页面与路由

| 路由 | 视图文件 | 内容 |
|---|---|---|
| `/` | `views/Home.vue` | Hero + FDE 五阶段链路 + 三大服务概览 + 统计指标 + CTA |
| `/services` | `views/Services.vue` | 三大服务板块 + 锚点导航 + 子项能力卡片 |
| `/cases` | `views/Cases.vue` | 行业目录（大类 → 细分行业）+ 点亮式场景卡片 + 详情弹窗 + 点亮率 |
| `/about` | `views/About.vue` | 品牌介绍 + 服务链路时间轴 + 选择理由 + 联系方式（仅邮箱 / 微信 / 所在地，不展示电话） |

> 顶栏右上角「联系我们」不是页面跳转，而是打开微信二维码弹窗（`900px` 以下折叠进汉堡菜单），二维码素材见 `src/assets/wechat-qr.jpg`。

### 3.3 关键文件索引

| 关注点 | 文件 |
|---|---|
| 设计令牌与全局样式 | [08_前端代码/src/assets/main.css](file:///e:/01%E3%80%81%E6%97%A5%E5%B8%B8%E5%B7%A5%E4%BD%9C/SME_MOM_Project/%E6%8A%80%E6%9C%AF%E9%83%A8/%E4%BA%A7%E5%93%81/FDE%E6%9C%8D%E5%8A%A1%E4%B8%AA%E4%BA%BA%E7%BD%91%E7%AB%99/08_%E5%89%8D%E7%AB%AF%E4%BB%A3%E7%A0%81/src/assets/main.css) |
| 应用入口与全局指令 | [08_前端代码/src/main.js](file:///e:/01%E3%80%81%E6%97%A5%E5%B8%B8%E5%B7%A5%E4%BD%9C/SME_MOM_Project/%E6%8A%80%E6%9C%AF%E9%83%A8/%E4%BA%A7%E5%93%81/FDE%E6%9C%8D%E5%8A%A1%E4%B8%AA%E4%BA%BA%E7%BD%91%E7%AB%99/08_%E5%89%8D%E7%AB%AF%E4%BB%A3%E7%A0%81/src/main.js) |
| 路由与标题 | [08_前端代码/src/router/index.js](file:///e:/01%E3%80%81%E6%97%A5%E5%B8%B8%E5%B7%A5%E4%BD%9C/SME_MOM_Project/%E6%8A%80%E6%9C%AF%E9%83%A8/%E4%BA%A7%E5%93%81/FDE%E6%9C%8D%E5%8A%A1%E4%B8%AA%E4%BA%BA%E7%BD%91%E7%AB%99/08_%E5%89%8D%E7%AB%AF%E4%BB%A3%E7%A0%81/src/router/index.js) |
| 请求实例与解包 | [08_前端代码/src/api/request.js](file:///e:/01%E3%80%81%E6%97%A5%E5%B8%B8%E5%B7%A5%E4%BD%9C/SME_MOM_Project/%E6%8A%80%E6%9C%AF%E9%83%A8/%E4%BA%A7%E5%93%81/FDE%E6%9C%8D%E5%8A%A1%E4%B8%AA%E4%BA%BA%E7%BD%91%E7%AB%99/08_%E5%89%8D%E7%AB%AF%E4%BB%A3%E7%A0%81/src/api/request.js) |
| 接口清单 | [08_前端代码/src/api/index.js](file:///e:/01%E3%80%81%E6%97%A5%E5%B8%B8%E5%B7%A5%E4%BD%9C/SME_MOM_Project/%E6%8A%80%E6%9C%AF%E9%83%A8/%E4%BA%A7%E5%93%81/FDE%E6%9C%8D%E5%8A%A1%E4%B8%AA%E4%BA%BA%E7%BD%91%E7%AB%99/08_%E5%89%8D%E7%AB%AF%E4%BB%A3%E7%A0%81/src/api/index.js) |
| 兜底数据 | [08_前端代码/src/data/fallback.js](file:///e:/01%E3%80%81%E6%97%A5%E5%B8%B8%E5%B7%A5%E4%BD%9C/SME_MOM_Project/%E6%8A%80%E6%9C%AF%E9%83%A8/%E4%BA%A7%E5%93%81/FDE%E6%9C%8D%E5%8A%A1%E4%B8%AA%E4%BA%BA%E7%BD%91%E7%AB%99/08_%E5%89%8D%E7%AB%AF%E4%BB%A3%E7%A0%81/src/data/fallback.js) |
| 顶栏 / 页脚 / 二维码弹窗 | [08_前端代码/src/layouts/PublicLayout.vue](file:///e:/01%E3%80%81%E6%97%A5%E5%B8%B8%E5%B7%A5%E4%BD%9C/SME_MOM_Project/%E6%8A%80%E6%9C%AF%E9%83%A8/%E4%BA%A7%E5%93%81/FDE%E6%9C%8D%E5%8A%A1%E4%B8%AA%E4%BA%BA%E7%BD%91%E7%AB%99/08_%E5%89%8D%E7%AB%AF%E4%BB%A3%E7%A0%81/src/layouts/PublicLayout.vue) |
| 微信二维码素材 | [08_前端代码/src/assets/wechat-qr.jpg](file:///e:/01%E3%80%81%E6%97%A5%E5%B8%B8%E5%B7%A5%E4%BD%9C/SME_MOM_Project/%E6%8A%80%E6%9C%AF%E9%83%A8/%E4%BA%A7%E5%93%81/FDE%E6%9C%8D%E5%8A%A1%E4%B8%AA%E4%BA%BA%E7%BD%91%E7%AB%99/08_%E5%89%8D%E7%AB%AF%E4%BB%A3%E7%A0%81/src/assets/wechat-qr.jpg) |
| 后端内容聚合 | [ContentService.java](file:///e:/01%E3%80%81%E6%97%A5%E5%B8%B8%E5%B7%A5%E4%BD%9C/SME_MOM_Project/%E6%8A%80%E6%9C%AF%E9%83%A8/%E4%BA%A7%E5%93%81/FDE%E6%9C%8D%E5%8A%A1%E4%B8%AA%E4%BA%BA%E7%BD%91%E7%AB%99/07_%E5%90%8E%E7%AB%AF%E4%BB%A3%E7%A0%81/src/main/java/com/fde/site/service/ContentService.java) |
| 接口控制器 | [ContentController.java](file:///e:/01%E3%80%81%E6%97%A5%E5%B8%B8%E5%B7%A5%E4%BD%9C/SME_MOM_Project/%E6%8A%80%E6%9C%AF%E9%83%A8/%E4%BA%A7%E5%93%81/FDE%E6%9C%8D%E5%8A%A1%E4%B8%AA%E4%BA%BA%E7%BD%91%E7%AB%99/07_%E5%90%8E%E7%AB%AF%E4%BB%A3%E7%A0%81/src/main/java/com/fde/site/controller/ContentController.java) |
| 数据库初始化 | [init_fde_site.sql](file:///e:/01%E3%80%81%E6%97%A5%E5%B8%B8%E5%B7%A5%E4%BD%9C/SME_MOM_Project/%E6%8A%80%E6%9C%AF%E9%83%A8/%E4%BA%A7%E5%93%81/FDE%E6%9C%8D%E5%8A%A1%E4%B8%AA%E4%BA%BA%E7%BD%91%E7%AB%99/07_%E5%90%8E%E7%AB%AF%E4%BB%A3%E7%A0%81/src/main/resources/sql/init_fde_site.sql) |

---

## 四、本地运行

### 4.1 前端

```powershell
cd 08_前端代码
npm install        # 首次
npm run dev        # http://localhost:5176
```

### 4.2 后端（可选）

```powershell
cd 07_后端代码
.\start-backend.ps1     # 或 .\start-backend.cmd，http://localhost:8083
```

首次启动前先执行 `src/main/resources/sql/init_fde_site.sql` 完成建库建表与数据初始化；接口文档位于 http://localhost:8083/swagger-ui.html。

---

## 五、构建与部署

```powershell
cd 08_前端代码
npm run build      # 产物输出至 08_前端代码/dist
```

- 构建产物为纯静态文件，可直接托管到任意静态站点服务（当前线上部署于 TRAE 部署服务）。
- 站点使用内置兜底数据，**无需后端即可完整访问**；若需改为接口驱动，需部署后端服务并将 `/api` 反向代理到 8083。

---

## 六、文档索引

| 文档 | 说明 |
|---|---|
| [00_产品索引.md](file:///e:/01%E3%80%81%E6%97%A5%E5%B8%B8%E5%B7%A5%E4%BD%9C/SME_MOM_Project/%E6%8A%80%E6%9C%AF%E9%83%A8/%E4%BA%A7%E5%93%81/FDE%E6%9C%8D%E5%8A%A1%E4%B8%AA%E4%BA%BA%E7%BD%91%E7%AB%99/00_%E4%BA%A7%E5%93%81%E7%B4%A2%E5%BC%95.md) | 全资产入口：目录结构、代码文件清单、API、数据表 |
| [01_产品规划/产品定位.md](file:///e:/01%E3%80%81%E6%97%A5%E5%B8%B8%E5%B7%A5%E4%BD%9C/SME_MOM_Project/%E6%8A%80%E6%9C%AF%E9%83%A8/%E4%BA%A7%E5%93%81/FDE%E6%9C%8D%E5%8A%A1%E4%B8%AA%E4%BA%BA%E7%BD%91%E7%AB%99/01_%E4%BA%A7%E5%93%81%E8%A7%84%E5%88%92/%E4%BA%A7%E5%93%81%E5%AE%9A%E4%BD%8D.md) | 产品定位、目标用户、核心价值、页面结构 |

---

## 七、变更记录

| 版本 | 日期 | 类型 | 说明 |
|---|---|---|---|
| V1.0 | 2026-12-24 | 初始 | 建立 FDE 个人品牌站：4 个页面、暗色科技风设计系统、三大服务板块、行业两级案例场景墙（点亮效果）、Spring Boot 内容接口 + MySQL 初始化脚本、前端兜底数据 |
| V1.1 | 2026-12-25 | 文档 / 交付 | 补充 README（技术规范、设计规范、代码路径）；站点静态构建产物上线部署 |
| V1.2 | 2026-12-25 | 界面调整 | 全站改为淡蓝色主题；「关于我」隐藏电话、邮箱更改为 fde_delivery@163.com；顶栏「联系我们」改为点击弹出微信二维码 |
