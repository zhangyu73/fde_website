<template>
  <div class="home">
    <!-- ==================== Hero ==================== -->
    <section class="hero">
      <div class="hero-grid-bg"></div>
      <div class="container hero-inner">
        <div class="hero-left fade-in">
          <span class="hero-tag">
            <span class="pulse-dot"></span>
            FDE · Forward Deployed Engineer
          </span>
          <h1 class="hero-title">
            制造业数字化<br />
            <span class="hl">一站式交付</span>
          </h1>
          <p class="hero-sub">
            从需求调研到系统运维，深入现场、以结果为导向，为大屏可视化、工业物联网与场景升级
            提供端到端的落地能力。
          </p>
          <div class="hero-actions">
            <router-link to="/services" class="btn btn-primary">
              <el-icon><Grid /></el-icon> 查看服务能力
            </router-link>
            <router-link to="/cases" class="btn btn-ghost">
              <el-icon><PictureRounded /></el-icon> 浏览案例场景墙
            </router-link>
          </div>
          <div class="hero-meta">
            <div class="meta-item">
              <b>5</b><span>大服务环节</span>
            </div>
            <div class="meta-divider"></div>
            <div class="meta-item">
              <b>8</b><span>覆盖行业</span>
            </div>
            <div class="meta-divider"></div>
            <div class="meta-item">
              <b>45+</b><span>落地点亮场景</span>
            </div>
          </div>
        </div>

        <!-- 右侧迷你数据看板 -->
        <div class="hero-right fade-in">
          <div class="dash-preview">
            <div class="dash-head">
              <span class="dot-live"></span>
              <span class="dash-title">生产运营实时看板</span>
              <span class="dash-time">LIVE</span>
            </div>
            <div class="dash-kpis">
              <div class="kpi">
                <span class="kpi-label">产能达成</span>
                <span class="kpi-val">96%</span>
              </div>
              <div class="kpi">
                <span class="kpi-label">设备 OEE</span>
                <span class="kpi-val">88%</span>
              </div>
              <div class="kpi">
                <span class="kpi-label">异常预警</span>
                <span class="kpi-val warn">2</span>
              </div>
            </div>
            <div class="dash-chart">
              <div
                v-for="(h, i) in bars"
                :key="i"
                class="bar"
                :style="{ height: h + '%', animationDelay: i * 0.08 + 's' }"
              ></div>
            </div>
            <div class="dash-foot">
              <span>实时数据流</span>
              <div class="flow-line"><span class="flow-dot"></span></div>
            </div>
          </div>

          <div class="float-badge badge-a">
            <el-icon><Cpu /></el-icon> IoT 实时采集
          </div>
          <div class="float-badge badge-b">
            <el-icon><MagicStick /></el-icon> AI Agent 排产
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== FDE 五阶段链路 ==================== -->
    <section class="section process-section">
      <div class="container">
        <div class="section-head" v-reveal>
          <span class="section-tag">Full Lifecycle</span>
          <h2 class="section-title">FDE <span class="hl">完整服务链路</span></h2>
          <p class="section-sub">从调研到运维，五环相扣，让系统真正落地并持续产生价值</p>
        </div>

        <div class="process-flow">
          <div
            v-for="(st, i) in profile.stages"
            :key="st.key"
            class="process-node"
            v-reveal
            :style="{ transitionDelay: i * 0.08 + 's' }"
          >
            <div class="process-idx">{{ String(i + 1).padStart(2, '0') }}</div>
            <div class="process-icon">
              <el-icon><component :is="stageIcons[i]" /></el-icon>
            </div>
            <h3 class="process-name">{{ st.name }}</h3>
            <p class="process-desc">{{ st.desc }}</p>
            <div v-if="i < profile.stages.length - 1" class="process-arrow">
              <el-icon><Right /></el-icon>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 三大服务板块 ==================== -->
    <section class="section services-section">
      <div class="container">
        <div class="section-head" v-reveal>
          <span class="section-tag">Core Services</span>
          <h2 class="section-title">三大 <span class="hl">核心服务</span></h2>
          <p class="section-sub">大屏可视化 · 工业物联网 · 场景升级，覆盖制造业数字化全场景</p>
        </div>

        <div class="service-grid">
          <div
            v-for="(g, i) in services"
            :key="g.groupKey"
            class="service-card glass-card"
            v-reveal
            :style="{ transitionDelay: i * 0.1 + 's' }"
          >
            <div class="service-top">
              <div class="icon-badge" :class="badgeOf(g.groupKey)">
                <el-icon><component :is="g.groupIcon || 'Grid'" /></el-icon>
              </div>
              <span class="service-no">0{{ i + 1 }}</span>
            </div>
            <h3 class="service-name">{{ g.groupName }}</h3>
            <p class="service-subtitle">{{ g.groupSubtitle }}</p>
            <p class="service-desc">{{ g.groupDesc }}</p>

            <div class="service-items">
              <span v-for="it in g.items" :key="it.itemName" class="service-item">
                {{ it.itemName }}
              </span>
            </div>

            <router-link to="/services" class="service-more">
              查看详情 <el-icon><Right /></el-icon>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== 统计 ==================== -->
    <section class="section stats-section">
      <div class="container">
        <div class="stats-bar" v-reveal>
          <div v-for="(s, i) in stats" :key="i" class="stat-block">
            <div class="stat-num">
              {{ s.statValue }}<span class="stat-unit">{{ s.statUnit }}</span>
            </div>
            <div class="stat-label">{{ s.statLabel }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==================== CTA ==================== -->
    <section class="section cta-section">
      <div class="container">
        <div class="cta-box" v-reveal>
          <div class="cta-glow"></div>
          <h2 class="cta-title">让您的工厂 <span class="hl">真正数字化</span></h2>
          <p class="cta-sub">从一次深入的现场调研开始，聊聊您的业务痛点与数字化目标</p>
          <router-link to="/about" class="btn btn-primary cta-btn">
            <el-icon><ChatDotRound /></el-icon> 立即联系我
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { contentApi } from '../api'
import { fallbackServices, fallbackStats, fallbackProfile } from '../data/fallback'

const services = ref(fallbackServices)
const stats = ref(fallbackStats)
const profile = ref(fallbackProfile)

const bars = [62, 78, 55, 88, 70, 95, 60, 82]
const stageIcons = ['Search', 'Compass', 'EditPen', 'UploadFilled', 'Tools']
const badgeMap = { dashboard: 'badge-blue', iot: 'badge-cyan', scenario: 'badge-purple' }

function badgeOf(key) {
  return badgeMap[key] || 'badge-blue'
}

onMounted(async () => {
  try {
    const s = await contentApi.getServices()
    if (s && s.length) services.value = s
  } catch (e) {
    /* 使用兜底数据 */
  }
  try {
    const st = await contentApi.getStats()
    if (st && st.length) stats.value = st
  } catch (e) {
    /* 使用兜底数据 */
  }
  try {
    const p = await contentApi.getProfile()
    if (p && p.stages) profile.value = p
  } catch (e) {
    /* 使用兜底数据 */
  }
})
</script>

<style scoped>
/* ==================== Hero ==================== */
.hero {
  position: relative;
  padding: 90px 0 80px;
  overflow: hidden;
}

.hero-grid-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(59, 110, 200, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(59, 110, 200, 0.1) 1px, transparent 1px);
  background-size: 52px 52px;
  mask-image: radial-gradient(circle at 50% 30%, #000 0%, transparent 72%);
  -webkit-mask-image: radial-gradient(circle at 50% 30%, #000 0%, transparent 72%);
  pointer-events: none;
}

.hero-inner {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 56px;
  align-items: center;
  position: relative;
}

.hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  letter-spacing: 1px;
  color: var(--accent-cyan);
  padding: 7px 16px;
  border: 1px solid var(--border-color);
  border-radius: 999px;
  background: rgba(37, 99, 235, 0.07);
  margin-bottom: 26px;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent-green);
  box-shadow: 0 0 10px var(--accent-green);
  animation: glowPulse 1.8s infinite;
}

.hero-title {
  font-size: 56px;
  font-weight: 800;
  line-height: 1.16;
  letter-spacing: 1px;
  margin-bottom: 24px;
}

.hero-title .hl {
  background: var(--gradient-main);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-sub {
  font-size: 16px;
  color: var(--text-secondary);
  max-width: 520px;
  margin-bottom: 34px;
  line-height: 1.8;
}

.hero-actions {
  display: flex;
  gap: 16px;
  margin-bottom: 44px;
  flex-wrap: wrap;
}

.hero-meta {
  display: flex;
  align-items: center;
  gap: 28px;
}

.meta-item {
  display: flex;
  flex-direction: column;
}

.meta-item b {
  font-size: 26px;
  font-weight: 800;
  background: var(--gradient-main);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.meta-item span {
  font-size: 13px;
  color: var(--text-muted);
}

.meta-divider {
  width: 1px;
  height: 34px;
  background: var(--border-color);
}

/* 迷你看板 */
.hero-right {
  position: relative;
}

.dash-preview {
  background: linear-gradient(160deg, #ffffff 0%, #f2f8ff 100%);
  border: 1px solid var(--border-color);
  border-radius: 18px;
  padding: 22px;
  box-shadow: var(--shadow-card), 0 12px 38px rgba(37, 99, 235, 0.1);
  position: relative;
  z-index: 2;
}

.dash-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border-color);
  margin-bottom: 18px;
}

.dot-live {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--accent-green);
  box-shadow: 0 0 10px var(--accent-green);
  animation: glowPulse 1.6s infinite;
}

.dash-title {
  font-size: 14px;
  font-weight: 600;
}

.dash-time {
  margin-left: auto;
  font-size: 11px;
  letter-spacing: 2px;
  color: var(--accent-cyan);
  padding: 2px 8px;
  border: 1px solid rgba(37, 99, 235, 0.2);
  border-radius: 4px;
}

.dash-kpis {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-bottom: 20px;
}

.kpi {
  background: rgba(37, 99, 235, 0.04);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.kpi-label {
  font-size: 11px;
  color: var(--text-muted);
}

.kpi-val {
  font-size: 22px;
  font-weight: 800;
  color: var(--accent-cyan);
}

.kpi-val.warn {
  color: var(--accent-amber);
}

.dash-chart {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  height: 110px;
  padding: 12px;
  background: rgba(37, 99, 235, 0.04);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  margin-bottom: 16px;
}

.dash-chart .bar {
  flex: 1;
  border-radius: 4px 4px 0 0;
  background: linear-gradient(180deg, var(--accent-cyan), rgba(14, 165, 233, 0.25));
  animation: growUp 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
  transform-origin: bottom;
}

@keyframes growUp {
  from { transform: scaleY(0.05); }
  to   { transform: scaleY(1); }
}

.dash-foot {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  color: var(--text-muted);
}

.flow-line {
  flex: 1;
  height: 2px;
  background: linear-gradient(90deg, var(--accent-cyan), transparent);
  position: relative;
  border-radius: 2px;
}

.flow-dot {
  position: absolute;
  top: -2px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-cyan);
  box-shadow: 0 0 8px var(--accent-cyan);
  animation: flowMove 2.4s linear infinite;
}

@keyframes flowMove {
  0%   { left: 0; opacity: 1; }
  100% { left: 100%; opacity: 0; }
}

/* 浮动徽章 */
.float-badge {
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 600;
  background: var(--bg-elevated);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-card);
  z-index: 3;
  animation: floatY 4s ease-in-out infinite;
}

.float-badge .el-icon {
  color: var(--accent-cyan);
  font-size: 16px;
}

.badge-a {
  top: -18px;
  right: -10px;
  animation-delay: 0s;
}

.badge-b {
  bottom: -18px;
  left: -16px;
  animation-delay: 1.2s;
}

.badge-b .el-icon {
  color: var(--accent-purple);
}

/* ==================== 五阶段链路 ==================== */
.process-flow {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 18px;
}

.process-node {
  position: relative;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  padding: 28px 22px 24px;
  transition: all 0.3s;
}

.process-node:hover {
  border-color: var(--border-glow);
  background: var(--bg-card-hover);
  transform: translateY(-4px);
}

.process-idx {
  position: absolute;
  top: 16px;
  right: 18px;
  font-size: 26px;
  font-weight: 800;
  color: rgba(37, 99, 235, 0.14);
  font-family: 'Courier New', monospace;
}

.process-icon {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: rgba(37, 99, 235, 0.08);
  border: 1px solid rgba(37, 99, 235, 0.18);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: var(--accent-cyan);
  margin-bottom: 16px;
}

.process-name {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 8px;
}

.process-desc {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.7;
}

.process-arrow {
  position: absolute;
  top: 50%;
  right: -16px;
  transform: translateY(-50%);
  color: var(--accent-cyan);
  font-size: 16px;
  opacity: 0.6;
  z-index: 2;
}

/* ==================== 三大服务 ==================== */
.service-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.service-card {
  padding: 30px 26px;
  display: flex;
  flex-direction: column;
}

.service-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.service-no {
  font-size: 32px;
  font-weight: 800;
  color: rgba(37, 99, 235, 0.12);
  font-family: 'Courier New', monospace;
}

.service-name {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 6px;
}

.service-subtitle {
  font-size: 13px;
  color: var(--accent-cyan);
  margin-bottom: 14px;
}

.service-desc {
  font-size: 13.5px;
  color: var(--text-secondary);
  line-height: 1.8;
  margin-bottom: 20px;
  flex: 1;
}

.service-items {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 22px;
}

.service-item {
  font-size: 12px;
  padding: 5px 12px;
  border-radius: 8px;
  background: rgba(37, 99, 235, 0.05);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
}

.service-more {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: var(--accent-cyan);
  transition: gap 0.2s;
}

.service-more:hover {
  gap: 10px;
}

/* ==================== 统计 ==================== */
.stats-section {
  padding-top: 0;
}

.stats-bar {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 1px;
  background: var(--border-color);
  border: 1px solid var(--border-color);
  border-radius: 18px;
  overflow: hidden;
}

.stat-block {
  background: var(--bg-secondary);
  padding: 34px 20px;
  text-align: center;
  transition: background 0.3s;
}

.stat-block:hover {
  background: var(--bg-card);
}

.stat-num {
  font-size: 40px;
  font-weight: 800;
  background: var(--gradient-main);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  line-height: 1.1;
}

.stat-unit {
  font-size: 18px;
  margin-left: 2px;
}

.stat-label {
  font-size: 13px;
  color: var(--text-secondary);
  margin-top: 8px;
}

/* ==================== CTA ==================== */
.cta-section {
  padding-top: 0;
}

.cta-box {
  position: relative;
  text-align: center;
  padding: 70px 30px;
  border-radius: 24px;
  background: linear-gradient(135deg, #eaf2ff 0%, #ffffff 100%);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-card);
  overflow: hidden;
}

.cta-glow {
  position: absolute;
  top: -50%;
  left: 50%;
  transform: translateX(-50%);
  width: 600px;
  height: 400px;
  background: radial-gradient(circle, rgba(37, 99, 235, 0.13), transparent 65%);
  pointer-events: none;
}

.cta-title {
  font-size: 36px;
  font-weight: 800;
  margin-bottom: 16px;
  position: relative;
}

.cta-title .hl {
  background: var(--gradient-main);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.cta-sub {
  font-size: 15px;
  color: var(--text-secondary);
  margin-bottom: 32px;
  position: relative;
}

.cta-btn {
  position: relative;
  padding: 15px 38px;
  font-size: 16px;
}

/* ==================== 响应式 ==================== */
@media (max-width: 1024px) {
  .hero-inner { grid-template-columns: 1fr; gap: 48px; }
  .hero-title { font-size: 44px; }
  .process-flow { grid-template-columns: repeat(2, 1fr); }
  .process-arrow { display: none; }
  .service-grid { grid-template-columns: 1fr; }
  .stats-bar { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
  .hero { padding: 56px 0 48px; }
  .hero-title { font-size: 34px; }
  .hero-meta { gap: 18px; }
  .process-flow { grid-template-columns: 1fr; }
  .stats-bar { grid-template-columns: 1fr; }
  .cta-title { font-size: 26px; }
  .float-badge { display: none; }
}
</style>
