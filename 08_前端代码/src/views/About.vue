<template>
  <div class="about-page">
    <!-- 页面头 -->
    <section class="page-hero">
      <div class="hero-grid-bg"></div>
      <div class="container page-hero-inner">
        <span class="section-tag">About</span>
        <h1 class="page-title">关于 <span class="hl">我</span></h1>
        <p class="page-sub">{{ profile.slogan }}</p>
      </div>
    </section>

    <!-- 介绍 -->
    <section class="section intro-section">
      <div class="container intro-layout">
        <div class="intro-left" v-reveal>
          <div class="intro-avatar">
            <el-icon><Platform /></el-icon>
          </div>
          <h2 class="intro-brand">{{ profile.brand }}</h2>
          <p class="intro-title">{{ profile.title }}</p>
          <div class="intro-tags">
            <span class="chip">大屏可视化</span>
            <span class="chip">工业物联网</span>
            <span class="chip">场景升级</span>
            <span class="chip">端到端交付</span>
          </div>
        </div>
        <div class="intro-right" v-reveal>
          <p class="intro-text">{{ profile.intro }}</p>
          <div class="intro-highlights">
            <div class="hl-item">
              <b>现场导向</b>
              <span>深入一线，理解真实业务而非纸面需求</span>
            </div>
            <div class="hl-item">
              <b>结果交付</b>
              <span>以可度量的业务价值衡量每一次落地</span>
            </div>
            <div class="hl-item">
              <b>长期陪伴</b>
              <span>从上线到运维，持续迭代不掉线</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FDE 服务链路（竖向时间轴） -->
    <section class="section process-section">
      <div class="container">
        <div class="section-head" v-reveal>
          <span class="section-tag">How I Work</span>
          <h2 class="section-title">我的 <span class="hl">服务链路</span></h2>
          <p class="section-sub">五环相扣的完整交付流程，每一步都为下一步负责</p>
        </div>

        <div class="timeline">
          <div
            v-for="(st, i) in profile.stages"
            :key="st.key"
            class="timeline-item"
            v-reveal
          >
            <div class="tl-marker">
              <span class="tl-idx">{{ String(i + 1).padStart(2, '0') }}</span>
              <div v-if="i < profile.stages.length - 1" class="tl-line"></div>
            </div>
            <div class="tl-content glass-card">
              <div class="tl-head">
                <div class="tl-icon">
                  <el-icon><component :is="stageIcons[i]" /></el-icon>
                </div>
                <h3>{{ st.name }}</h3>
              </div>
              <p>{{ st.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 理念 / 优势 -->
    <section class="section advantage-section">
      <div class="container">
        <div class="section-head" v-reveal>
          <span class="section-tag">Why Me</span>
          <h2 class="section-title">为什么 <span class="hl">选择我</span></h2>
        </div>
        <div class="advantage-grid">
          <div v-for="(a, i) in advantages" :key="i" class="advantage-card glass-card" v-reveal>
            <div class="adv-icon">
              <el-icon><component :is="a.icon" /></el-icon>
            </div>
            <h3>{{ a.title }}</h3>
            <p>{{ a.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 联系方式 -->
    <section class="section contact-section">
      <div class="container">
        <div class="contact-box" v-reveal>
          <div class="contact-glow"></div>
          <div class="contact-inner">
            <div class="contact-left">
              <h2 class="contact-title">一起聊聊您的 <span class="hl">数字化目标</span></h2>
              <p class="contact-sub">无论是大屏、物联网还是场景升级，都欢迎随时沟通</p>
              <a :href="'mailto:' + profile.contact.email" class="btn btn-primary contact-cta">
                <el-icon><Message /></el-icon> 发送邮件
              </a>
            </div>
            <div class="contact-right">
              <div class="contact-item">
                <div class="ci-icon"><el-icon><Message /></el-icon></div>
                <div class="ci-text"><span>邮箱</span><b>{{ profile.contact.email }}</b></div>
              </div>
              <div class="contact-item">
                <div class="ci-icon"><el-icon><Phone /></el-icon></div>
                <div class="ci-text"><span>电话</span><b>{{ profile.contact.phone }}</b></div>
              </div>
              <div class="contact-item">
                <div class="ci-icon"><el-icon><ChatDotSquare /></el-icon></div>
                <div class="ci-text"><span>微信</span><b>{{ profile.contact.wechat }}</b></div>
              </div>
              <div class="contact-item">
                <div class="ci-icon"><el-icon><Location /></el-icon></div>
                <div class="ci-text"><span>所在地</span><b>{{ profile.contact.location }}</b></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { contentApi } from '../api'
import { fallbackProfile } from '../data/fallback'

const profile = ref(fallbackProfile)
const stageIcons = ['Search', 'Compass', 'EditPen', 'UploadFilled', 'Tools']

const advantages = [
  { icon: 'Aim', title: '业务优先', desc: '先想清楚业务要什么，再决定技术怎么做，避免为技术而技术。' },
  { icon: 'SetUp', title: '全栈交付', desc: '前端、后端、数据、部署一肩挑，减少多方协调的沟通成本。' },
  { icon: 'TrendCharts', title: '价值可度量', desc: '每个场景都对应清晰的指标改善，让投入产出看得见。' },
  { icon: 'Refresh', title: '持续演进', desc: '系统上线只是开始，持续迭代让数字化能力不断生长。' }
]

onMounted(async () => {
  try {
    const p = await contentApi.getProfile()
    if (p && p.stages) profile.value = p
  } catch (e) {
    /* 兜底 */
  }
})
</script>

<style scoped>
.page-hero {
  position: relative;
  padding: 80px 0 46px;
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
  margin-bottom: 16px;
}

.page-title .hl {
  background: var(--gradient-main);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.page-sub {
  font-size: 16px;
  color: var(--text-secondary);
  max-width: 560px;
  margin: 0 auto;
}

/* 介绍 */
.intro-layout {
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 48px;
  align-items: center;
}

.intro-left {
  text-align: center;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 20px;
  padding: 40px 30px;
}

.intro-avatar {
  width: 84px;
  height: 84px;
  border-radius: 22px;
  background: var(--gradient-main);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 42px;
  color: #fff;
  margin: 0 auto 22px;
  box-shadow: 0 8px 28px rgba(59, 130, 246, 0.4);
}

.intro-brand {
  font-size: 24px;
  font-weight: 800;
  margin-bottom: 8px;
}

.intro-title {
  font-size: 14px;
  color: var(--accent-cyan);
  margin-bottom: 22px;
}

.intro-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}

.intro-text {
  font-size: 16px;
  color: var(--text-secondary);
  line-height: 1.95;
  margin-bottom: 32px;
}

.intro-highlights {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.hl-item {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 18px;
}

.hl-item b {
  display: block;
  font-size: 15px;
  margin-bottom: 6px;
  color: var(--accent-cyan);
}

.hl-item span {
  font-size: 12.5px;
  color: var(--text-secondary);
  line-height: 1.6;
}

/* 时间轴 */
.timeline {
  max-width: 760px;
  margin: 0 auto;
}

.timeline-item {
  display: flex;
  gap: 22px;
}

.tl-marker {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
}

.tl-idx {
  width: 54px;
  height: 54px;
  border-radius: 14px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 800;
  color: var(--accent-cyan);
  font-family: 'Courier New', monospace;
  z-index: 1;
}

.tl-line {
  flex: 1;
  width: 2px;
  background: linear-gradient(180deg, var(--border-glow), var(--border-color));
  min-height: 30px;
}

.tl-content {
  flex: 1;
  padding: 22px 24px;
  margin-bottom: 20px;
}

.tl-head {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 10px;
}

.tl-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: rgba(6, 182, 212, 0.1);
  border: 1px solid rgba(6, 182, 212, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: var(--accent-cyan);
}

.tl-head h3 {
  font-size: 17px;
  font-weight: 700;
}

.tl-content p {
  font-size: 13.5px;
  color: var(--text-secondary);
  line-height: 1.75;
}

/* 优势 */
.advantage-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.advantage-card {
  padding: 28px 24px;
  text-align: center;
}

.adv-icon {
  width: 54px;
  height: 54px;
  border-radius: 14px;
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid rgba(59, 130, 246, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: var(--accent-blue);
  margin: 0 auto 18px;
}

.advantage-card h3 {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 10px;
}

.advantage-card p {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.7;
}

/* 联系 */
.contact-box {
  position: relative;
  border-radius: 24px;
  background: linear-gradient(135deg, #12203a 0%, #0c1526 100%);
  border: 1px solid var(--border-color);
  overflow: hidden;
}

.contact-glow {
  position: absolute;
  top: -60%;
  left: 20%;
  width: 560px;
  height: 400px;
  background: radial-gradient(circle, rgba(6, 182, 212, 0.16), transparent 65%);
  pointer-events: none;
}

.contact-inner {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  padding: 56px 48px;
  align-items: center;
}

.contact-title {
  font-size: 32px;
  font-weight: 800;
  margin-bottom: 14px;
  line-height: 1.3;
}

.contact-title .hl {
  background: var(--gradient-main);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.contact-sub {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 28px;
}

.contact-cta {
  padding: 14px 32px;
}

.contact-right {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 14px 16px;
}

.ci-icon {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: rgba(6, 182, 212, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent-cyan);
  font-size: 17px;
  flex-shrink: 0;
}

.ci-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.ci-text span {
  font-size: 11px;
  color: var(--text-muted);
}

.ci-text b {
  font-size: 13px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 响应式 */
@media (max-width: 1024px) {
  .intro-layout { grid-template-columns: 1fr; }
  .advantage-grid { grid-template-columns: repeat(2, 1fr); }
  .contact-inner { grid-template-columns: 1fr; gap: 32px; padding: 40px 32px; }
  .page-title { font-size: 36px; }
}

@media (max-width: 640px) {
  .intro-highlights { grid-template-columns: 1fr; }
  .advantage-grid { grid-template-columns: 1fr; }
  .contact-right { grid-template-columns: 1fr; }
  .page-title { font-size: 28px; }
  .contact-title { font-size: 24px; }
}
</style>
