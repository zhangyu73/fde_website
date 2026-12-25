<template>
  <div class="cases-page">
    <!-- 页面头 -->
    <section class="page-hero">
      <div class="hero-grid-bg"></div>
      <div class="container page-hero-inner">
        <span class="section-tag">Case Wall</span>
        <h1 class="page-title">行业 <span class="hl">案例场景墙</span></h1>
        <p class="page-sub">
          按行业与细分行业归集的落地场景，每一盏点亮的灯，都是一次真实交付的印证。
        </p>
        <div class="hero-stats">
          <div class="hs-item"><b>{{ allCases.length }}</b><span>场景总数</span></div>
          <div class="hs-item"><b>{{ litCount }}</b><span>已点亮</span></div>
          <div class="hs-item"><b>{{ industries.length }}</b><span>行业大类</span></div>
          <div class="hs-item"><b>{{ subIndustryCount }}</b><span>细分行业</span></div>
        </div>
      </div>
    </section>

    <!-- 主体：行业目录 + 场景墙 -->
    <section class="wall-section">
      <div class="container wall-layout">
        <!-- 行业目录 -->
        <aside class="industry-aside">
          <div class="aside-title">
            <el-icon><Files /></el-icon> 行业目录
          </div>
          <ul class="industry-list">
            <li
              class="industry-item all"
              :class="{ active: !activeIndustry }"
              @click="selectIndustry(null)"
            >
              <span class="ind-name">全部行业</span>
              <span class="ind-count">{{ allCases.length }}</span>
            </li>
            <li
              v-for="ind in industries"
              :key="ind.industry"
              class="industry-block"
            >
              <div
                class="industry-item"
                :class="{ active: activeIndustry === ind.industry && !activeSub }"
                @click="selectIndustry(ind.industry)"
              >
                <span class="ind-name">{{ ind.industry }}</span>
                <span class="ind-count">{{ ind.caseCount }}</span>
                <el-icon class="ind-caret">
                  <ArrowRight v-if="activeIndustry === ind.industry" />
                  <ArrowDown v-else />
                </el-icon>
              </div>
              <ul
                v-if="activeIndustry === ind.industry"
                class="sub-list"
              >
                <li
                  class="sub-item"
                  :class="{ active: activeSub === null }"
                  @click="selectSub(null)"
                >
                  全部细分
                </li>
                <li
                  v-for="sub in ind.subIndustries"
                  :key="sub"
                  class="sub-item"
                  :class="{ active: activeSub === sub }"
                  @click="selectSub(sub)"
                >
                  {{ sub }}
                </li>
              </ul>
            </li>
          </ul>
        </aside>

        <!-- 场景墙 -->
        <div class="wall-main">
          <div class="wall-head">
            <div class="wall-scope">
              <div class="scope-breadcrumb">
                <span>{{ activeIndustry || '全部行业' }}</span>
                <template v-if="activeSub">
                  <el-icon><ArrowRight /></el-icon>
                  <span class="scope-sub">{{ activeSub }}</span>
                </template>
              </div>
              <p class="scope-desc">
                共 {{ filteredCases.length }} 个场景 · 已点亮 {{ filteredLitCount }} 个
              </p>
            </div>
            <div class="light-progress">
              <div class="lp-track">
                <div class="lp-fill" :style="{ width: lightPercent + '%' }"></div>
              </div>
              <span class="lp-text">点亮率 {{ lightPercent }}%</span>
            </div>
          </div>

          <div v-if="filteredCases.length" class="case-grid">
            <div
              v-for="(c, i) in filteredCases"
              :key="i"
              class="case-card"
              :class="{ lit: c.isLit, unlit: !c.isLit }"
              v-reveal
              :style="{ transitionDelay: (i % 12) * 0.04 + 's' }"
              @click="openCase(c)"
            >
              <div class="case-glow-line"></div>
              <div class="case-top">
                <span class="case-status" :class="c.isLit ? 'on' : 'off'">
                  <span class="status-dot"></span>
                  {{ c.isLit ? '已点亮' : '规划中' }}
                </span>
                <span class="case-sub">{{ c.subIndustry }}</span>
              </div>
              <h3 class="case-name">{{ c.sceneName }}</h3>
              <p class="case-desc">{{ c.sceneDesc }}</p>
              <div class="case-tags">
                <span v-for="t in splitTags(c.tags)" :key="t" class="case-tag">{{ t }}</span>
              </div>
            </div>
          </div>
          <div v-else class="empty-state">
            <el-icon><Box /></el-icon>
            <p>该范围下暂无场景</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 详情弹窗 -->
    <transition name="modal-fade">
      <div v-if="currentCase" class="case-modal-mask" @click.self="closeCase">
        <div class="case-modal">
          <button class="modal-close" @click="closeCase">
            <el-icon><Close /></el-icon>
          </button>
          <div class="modal-head">
            <span class="case-status" :class="currentCase.isLit ? 'on' : 'off'">
              <span class="status-dot"></span>
              {{ currentCase.isLit ? '已点亮' : '规划中' }}
            </span>
            <span class="modal-industry">
              {{ currentCase.industry }} / {{ currentCase.subIndustry }}
            </span>
          </div>
          <h2 class="modal-title">{{ currentCase.sceneName }}</h2>
          <p class="modal-desc">{{ currentCase.sceneDesc }}</p>
          <div class="modal-tags">
            <span v-for="t in splitTags(currentCase.tags)" :key="t" class="case-tag">{{ t }}</span>
          </div>
          <div class="modal-foot">
            <router-link to="/about" class="btn btn-primary" @click="closeCase">
              <el-icon><ChatDotRound /></el-icon> 咨询类似方案
            </router-link>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { contentApi } from '../api'
import { fallbackCases, buildIndustries } from '../data/fallback'

const allCases = ref(fallbackCases)
const activeIndustry = ref(null)
const activeSub = ref(null)
const currentCase = ref(null)

// 行业目录（由案例派生）
const industries = computed(() => buildIndustries(allCases.value))

const subIndustryCount = computed(() => {
  const set = new Set()
  allCases.value.forEach((c) => set.add(c.industry + '/' + c.subIndustry))
  return set.size
})

const litCount = computed(() => allCases.value.filter((c) => c.isLit).length)

const filteredCases = computed(() => {
  return allCases.value.filter((c) => {
    if (activeIndustry.value && c.industry !== activeIndustry.value) return false
    if (activeSub.value && c.subIndustry !== activeSub.value) return false
    return true
  })
})

const filteredLitCount = computed(() => filteredCases.value.filter((c) => c.isLit).length)

const lightPercent = computed(() => {
  if (!filteredCases.value.length) return 0
  return Math.round((filteredLitCount.value / filteredCases.value.length) * 100)
})

function selectIndustry(industry) {
  activeIndustry.value = industry
  activeSub.value = null
}

function selectSub(sub) {
  activeSub.value = sub
}

function splitTags(tags) {
  if (!tags) return []
  return String(tags).split(',').map((t) => t.trim()).filter(Boolean)
}

function openCase(c) {
  currentCase.value = c
  document.body.style.overflow = 'hidden'
}

function closeCase() {
  currentCase.value = null
  document.body.style.overflow = ''
}

onMounted(async () => {
  try {
    const list = await contentApi.getCases()
    if (list && list.length) allCases.value = list
  } catch (e) {
    /* 兜底 */
  }
})
</script>

<style scoped>
/* 页面头 */
.page-hero {
  position: relative;
  padding: 76px 0 46px;
  overflow: hidden;
  text-align: center;
}

.hero-grid-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(42, 58, 84, 0.22) 1px, transparent 1px),
    linear-gradient(90deg, rgba(42, 58, 84, 0.22) 1px, transparent 1px);
  background-size: 52px 52px;
  mask-image: radial-gradient(circle at 50% 30%, #000, transparent 72%);
  -webkit-mask-image: radial-gradient(circle at 50% 30%, #000, transparent 72%);
  pointer-events: none;
}

.page-hero-inner { position: relative; }

.page-title {
  font-size: 46px;
  font-weight: 800;
  margin-bottom: 18px;
}

.page-title .hl {
  background: var(--gradient-cyan);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.page-sub {
  font-size: 15px;
  color: var(--text-secondary);
  max-width: 640px;
  margin: 0 auto 32px;
  line-height: 1.8;
}

.hero-stats {
  display: inline-flex;
  gap: 1px;
  background: var(--border-color);
  border: 1px solid var(--border-color);
  border-radius: 14px;
  overflow: hidden;
}

.hs-item {
  background: var(--bg-card);
  padding: 14px 34px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.hs-item b {
  font-size: 26px;
  font-weight: 800;
  background: var(--gradient-cyan);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hs-item span {
  font-size: 12px;
  color: var(--text-muted);
}

/* 主体布局 */
.wall-section {
  padding: 20px 0 80px;
}

.wall-layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 30px;
  align-items: start;
}

/* 行业目录 */
.industry-aside {
  position: sticky;
  top: 92px;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 16px;
  padding: 20px 16px;
  max-height: calc(100vh - 120px);
  overflow-y: auto;
}

.aside-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 700;
  padding: 0 8px 14px;
  border-bottom: 1px solid var(--border-color);
  margin-bottom: 12px;
  color: var(--text-primary);
}

.aside-title .el-icon { color: var(--accent-cyan); }

.industry-list { display: flex; flex-direction: column; gap: 2px; }

.industry-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 11px 12px;
  border-radius: 9px;
  font-size: 14px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s;
}

.industry-item:hover {
  background: rgba(59, 130, 246, 0.08);
  color: var(--text-primary);
}

.industry-item.active {
  background: rgba(6, 182, 212, 0.12);
  color: var(--accent-cyan);
  font-weight: 600;
}

.ind-name { flex: 1; }

.ind-count {
  font-size: 12px;
  padding: 1px 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-muted);
}

.industry-item.active .ind-count {
  background: rgba(6, 182, 212, 0.2);
  color: var(--accent-cyan);
}

.ind-caret { font-size: 13px; opacity: 0.6; }

.sub-list {
  padding: 4px 0 6px 14px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.sub-item {
  font-size: 13px;
  padding: 7px 12px;
  border-radius: 7px;
  color: var(--text-muted);
  cursor: pointer;
  transition: all 0.2s;
}

.sub-item:hover { color: var(--text-primary); background: rgba(59, 130, 246, 0.06); }

.sub-item.active {
  color: var(--accent-cyan);
  background: rgba(6, 182, 212, 0.1);
  font-weight: 600;
}

/* 场景墙 */
.wall-main { min-width: 0; }

.wall-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 24px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--border-color);
  flex-wrap: wrap;
}

.scope-breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 6px;
}

.scope-breadcrumb .el-icon { color: var(--text-muted); font-size: 16px; }

.scope-sub { color: var(--accent-cyan); }

.scope-desc { font-size: 13px; color: var(--text-muted); }

.light-progress {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  min-width: 180px;
}

.lp-track {
  width: 180px;
  height: 8px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  overflow: hidden;
}

.lp-fill {
  height: 100%;
  border-radius: 999px;
  background: var(--gradient-cyan);
  transition: width 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  box-shadow: 0 0 10px rgba(6, 182, 212, 0.5);
}

.lp-text { font-size: 12px; color: var(--text-secondary); }

/* 场景卡片网格 */
.case-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(272px, 1fr));
  gap: 18px;
}

.case-card {
  position: relative;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 14px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  overflow: hidden;
}

/* 点亮态 */
.case-card.lit {
  border-color: rgba(6, 182, 212, 0.3);
  background: linear-gradient(155deg, #14243a 0%, #101a2c 100%);
  box-shadow: 0 0 0 1px rgba(6, 182, 212, 0.06), 0 6px 22px rgba(6, 182, 212, 0.08);
}

.case-card.lit .case-glow-line {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--accent-cyan), transparent);
  opacity: 0.8;
}

.case-card.lit:hover {
  transform: translateY(-5px);
  border-color: rgba(6, 182, 212, 0.6);
  box-shadow: 0 0 26px rgba(6, 182, 212, 0.28), 0 10px 30px rgba(0, 0, 0, 0.4);
}

/* 未点亮态 */
.case-card.unlit {
  opacity: 0.62;
  filter: grayscale(0.45);
}

.case-card.unlit:hover {
  opacity: 0.9;
  filter: grayscale(0);
  transform: translateY(-3px);
  border-color: var(--border-glow);
}

.case-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}

.case-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 999px;
  font-weight: 600;
}

.case-status.on {
  background: rgba(16, 185, 129, 0.12);
  color: var(--accent-green);
  border: 1px solid rgba(16, 185, 129, 0.25);
}

.case-status.off {
  background: rgba(148, 163, 184, 0.1);
  color: var(--text-muted);
  border: 1px solid var(--border-color);
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.case-status.on .status-dot {
  box-shadow: 0 0 8px var(--accent-green);
  animation: glowPulse 2s infinite;
}

.case-sub {
  font-size: 11px;
  color: var(--text-muted);
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.case-name {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 10px;
  line-height: 1.4;
}

.case-desc {
  font-size: 12.5px;
  color: var(--text-secondary);
  line-height: 1.7;
  margin-bottom: 14px;
  min-height: 42px;
}

.case-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.case-tag {
  font-size: 10.5px;
  padding: 3px 8px;
  border-radius: 5px;
  background: rgba(6, 182, 212, 0.08);
  border: 1px solid rgba(6, 182, 212, 0.16);
  color: var(--accent-cyan);
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
  color: var(--text-muted);
}

.empty-state .el-icon { font-size: 42px; margin-bottom: 12px; opacity: 0.5; }

/* 弹窗 */
.case-modal-mask {
  position: fixed;
  inset: 0;
  background: rgba(4, 8, 16, 0.72);
  backdrop-filter: blur(6px);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.case-modal {
  position: relative;
  width: 100%;
  max-width: 520px;
  background: linear-gradient(160deg, #16233c 0%, #0e1626 100%);
  border: 1px solid rgba(6, 182, 212, 0.3);
  border-radius: 20px;
  padding: 34px 30px 30px;
  box-shadow: 0 0 50px rgba(6, 182, 212, 0.18), var(--shadow-card);
  max-height: 86vh;
  overflow-y: auto;
}

.modal-close {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  transition: all 0.2s;
}

.modal-close:hover { background: rgba(239, 68, 68, 0.15); color: var(--accent-red); }

.modal-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}

.modal-industry {
  font-size: 12px;
  color: var(--text-muted);
}

.modal-title {
  font-size: 24px;
  font-weight: 800;
  margin-bottom: 14px;
  line-height: 1.35;
}

.modal-desc {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.85;
  margin-bottom: 20px;
}

.modal-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 26px;
}

.modal-foot {
  padding-top: 20px;
  border-top: 1px solid var(--border-color);
}

.modal-fade-enter-active,
.modal-fade-leave-active { transition: opacity 0.25s; }
.modal-fade-enter-from,
.modal-fade-leave-to { opacity: 0; }

/* 响应式 */
@media (max-width: 1024px) {
  .wall-layout { grid-template-columns: 1fr; }
  .industry-aside {
    position: static;
    max-height: none;
  }
  .industry-list { flex-direction: row; flex-wrap: wrap; }
  .ind-caret { display: none; }
  .sub-list { flex-direction: row; flex-wrap: wrap; padding-left: 0; }
  .page-title { font-size: 36px; }
}

@media (max-width: 640px) {
  .hero-stats { flex-wrap: wrap; }
  .hs-item { padding: 12px 20px; }
  .page-title { font-size: 28px; }
  .light-progress { align-items: flex-start; }
  .lp-track { width: 140px; }
}
</style>
