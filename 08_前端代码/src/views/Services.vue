<template>
  <div class="services-page">
    <!-- 页面头 -->
    <section class="page-hero">
      <div class="hero-grid-bg"></div>
      <div class="container page-hero-inner">
        <span class="section-tag">Services</span>
        <h1 class="page-title">服务 <span class="hl">能力矩阵</span></h1>
        <p class="page-sub">
          围绕制造业数字化转型，提供大屏可视化、工业物联网、场景升级三大能力板块，
          从视觉呈现到数据底座再到业务环节，层层递进、完整闭环。
        </p>
        <!-- 板块锚点导航 -->
        <div class="anchor-nav">
          <button
            v-for="g in services"
            :key="g.groupKey"
            class="anchor-btn"
            :class="{ active: activeKey === g.groupKey }"
            @click="scrollTo(g.groupKey)"
          >
            <el-icon><component :is="g.groupIcon || 'Grid'" /></el-icon>
            {{ g.groupName }}
          </button>
        </div>
      </div>
    </section>

    <!-- 各板块 -->
    <section
      v-for="(g, gi) in services"
      :key="g.groupKey"
      :id="'sec-' + g.groupKey"
      class="section group-section"
    >
      <div class="container">
        <div class="group-head" v-reveal>
          <div class="group-head-icon" :class="badgeOf(g.groupKey)">
            <el-icon><component :is="g.groupIcon || 'Grid'" /></el-icon>
          </div>
          <div class="group-head-text">
            <div class="group-head-top">
              <h2 class="group-name">{{ g.groupName }}</h2>
              <span class="group-badge">{{ g.items.length }} 项能力</span>
            </div>
            <p class="group-subtitle">{{ g.groupSubtitle }}</p>
            <p class="group-desc">{{ g.groupDesc }}</p>
          </div>
        </div>

        <div class="item-grid" :class="'grid-' + g.groupKey">
          <div
            v-for="(it, ii) in g.items"
            :key="it.itemName"
            class="item-card glass-card"
            v-reveal
            :style="{ transitionDelay: ii * 0.06 + 's' }"
          >
            <div class="item-head">
              <div class="item-icon" :class="badgeOf(g.groupKey)">
                <el-icon><component :is="iconOf(g.groupKey, ii)" /></el-icon>
              </div>
              <span class="item-index">{{ String(ii + 1).padStart(2, '0') }}</span>
            </div>
            <h3 class="item-name">{{ it.itemName }}</h3>
            <p class="item-desc">{{ it.itemDesc }}</p>
            <div class="item-tags">
              <span v-for="t in splitTags(it.tags)" :key="t" class="item-tag">{{ t }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section cta-section">
      <div class="container">
        <div class="cta-box" v-reveal>
          <div class="cta-glow"></div>
          <h2 class="cta-title">不确定从哪一项 <span class="hl">开始</span>？</h2>
          <p class="cta-sub">告诉我您的业务场景，我会给出最合适的落地路径与优先级建议</p>
          <router-link to="/about" class="btn btn-primary cta-btn">
            <el-icon><ChatDotRound /></el-icon> 沟通需求
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { contentApi } from '../api'
import { fallbackServices } from '../data/fallback'

const services = ref(fallbackServices)
const activeKey = ref('dashboard')

const badgeMap = { dashboard: 'badge-blue', iot: 'badge-cyan', scenario: 'badge-purple' }

const iconMap = {
  dashboard: ['Odometer', 'Box', 'Share', 'TrendCharts'],
  iot: ['Cpu', 'Link', 'DataAnalysis', 'MagicStick'],
  scenario: ['EditPen', 'ShoppingCart', 'Sell', 'SetUp', 'Van', 'Location']
}

function badgeOf(key) {
  return badgeMap[key] || 'badge-blue'
}

function iconOf(groupKey, index) {
  const arr = iconMap[groupKey] || []
  return arr[index % arr.length] || 'Grid'
}

function splitTags(tags) {
  if (!tags) return []
  return String(tags).split(',').map((t) => t.trim()).filter(Boolean)
}

function scrollTo(key) {
  activeKey.value = key
  const el = document.getElementById('sec-' + key)
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY - 80
    window.scrollTo({ top: y, behavior: 'smooth' })
  }
}

// 滚动时高亮当前板块
function onScroll() {
  for (const g of services.value) {
    const el = document.getElementById('sec-' + g.groupKey)
    if (!el) continue
    const rect = el.getBoundingClientRect()
    if (rect.top <= 140 && rect.bottom > 140) {
      activeKey.value = g.groupKey
      break
    }
  }
}

onMounted(async () => {
  try {
    const s = await contentApi.getServices()
    if (s && s.length) services.value = s
  } catch (e) {
    /* 兜底 */
  }
  window.addEventListener('scroll', onScroll)
})

onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.page-hero {
  position: relative;
  padding: 76px 0 40px;
  overflow: hidden;
  text-align: center;
}

.hero-grid-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(59, 110, 200, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(59, 110, 200, 0.1) 1px, transparent 1px);
  background-size: 52px 52px;
  mask-image: radial-gradient(circle at 50% 30%, #000, transparent 72%);
  -webkit-mask-image: radial-gradient(circle at 50% 30%, #000, transparent 72%);
  pointer-events: none;
}

.page-hero-inner {
  position: relative;
}

.page-title {
  font-size: 46px;
  font-weight: 800;
  margin-bottom: 18px;
}

.page-title .hl {
  background: var(--gradient-main);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.page-sub {
  font-size: 15px;
  color: var(--text-secondary);
  max-width: 680px;
  margin: 0 auto 34px;
  line-height: 1.8;
}

.anchor-nav {
  display: inline-flex;
  gap: 10px;
  padding: 8px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 14px;
  flex-wrap: wrap;
  justify-content: center;
}

.anchor-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 10px;
  background: transparent;
  border: none;
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s;
  font-family: inherit;
}

.anchor-btn:hover {
  color: var(--text-primary);
  background: rgba(37, 99, 235, 0.07);
}

.anchor-btn.active {
  color: #fff;
  background: var(--gradient-main);
  box-shadow: 0 4px 16px rgba(37, 99, 235, 0.3);
}

/* 板块 */
.group-section {
  padding: 56px 0;
}

.group-head {
  display: flex;
  gap: 24px;
  align-items: flex-start;
  margin-bottom: 40px;
  padding-bottom: 30px;
  border-bottom: 1px solid var(--border-color);
}

.group-head-icon {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 30px;
  color: #fff;
  flex-shrink: 0;
}

.group-head-top {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 6px;
}

.group-name {
  font-size: 28px;
  font-weight: 700;
}

.group-badge {
  font-size: 12px;
  padding: 3px 12px;
  border-radius: 999px;
  background: rgba(37, 99, 235, 0.09);
  color: var(--accent-blue);
  border: 1px solid rgba(37, 99, 235, 0.2);
}

.group-subtitle {
  font-size: 14px;
  color: var(--accent-cyan);
  margin-bottom: 10px;
}

.group-desc {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.8;
  max-width: 820px;
}

/* 子项网格 */
.item-grid {
  display: grid;
  gap: 20px;
}

.grid-dashboard { grid-template-columns: repeat(4, 1fr); }
.grid-iot { grid-template-columns: repeat(4, 1fr); }
.grid-scenario { grid-template-columns: repeat(3, 1fr); }

.item-card {
  padding: 26px 22px;
  display: flex;
  flex-direction: column;
}

.item-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.item-icon {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #fff;
}

.item-index {
  font-size: 24px;
  font-weight: 800;
  color: rgba(37, 99, 235, 0.12);
  font-family: 'Courier New', monospace;
}

.item-name {
  font-size: 17px;
  font-weight: 700;
  margin-bottom: 10px;
}

.item-desc {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.75;
  flex: 1;
  margin-bottom: 16px;
}

.item-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.item-tag {
  font-size: 11px;
  padding: 3px 9px;
  border-radius: 6px;
  background: rgba(37, 99, 235, 0.08);
  border: 1px solid rgba(37, 99, 235, 0.18);
  color: var(--accent-blue);
}

/* CTA */
.cta-section { padding-top: 20px; }

.cta-box {
  position: relative;
  text-align: center;
  padding: 66px 30px;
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
  font-size: 34px;
  font-weight: 800;
  margin-bottom: 14px;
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
  margin-bottom: 30px;
  position: relative;
}

.cta-btn {
  position: relative;
  padding: 15px 38px;
  font-size: 16px;
}

@media (max-width: 1024px) {
  .grid-dashboard, .grid-iot, .grid-scenario { grid-template-columns: repeat(2, 1fr); }
  .page-title { font-size: 36px; }
}

@media (max-width: 640px) {
  .grid-dashboard, .grid-iot, .grid-scenario { grid-template-columns: 1fr; }
  .group-head { flex-direction: column; }
  .page-title { font-size: 28px; }
  .cta-title { font-size: 24px; }
}
</style>
