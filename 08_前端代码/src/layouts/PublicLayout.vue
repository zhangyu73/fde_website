<template>
  <div class="public-layout">
    <!-- 顶部导航 -->
    <header class="navbar" :class="{ scrolled: scrolled }">
      <div class="navbar-inner container">
        <router-link to="/" class="brand">
          <span class="brand-logo">
            <el-icon><Platform /></el-icon>
          </span>
          <span class="brand-text">
            <b>FDE</b><i>交付服务</i>
          </span>
        </router-link>

        <nav class="nav-menu" :class="{ open: menuOpen }">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="nav-link"
            :class="{ active: isActive(item.path) }"
            @click="menuOpen = false"
          >
            {{ item.label }}
          </router-link>
        </nav>

        <div class="nav-right">
          <router-link to="/about" class="btn btn-primary nav-cta">
            <el-icon><ChatDotRound /></el-icon>
            联系我们
          </router-link>
          <button class="hamburger" @click="menuOpen = !menuOpen" aria-label="菜单">
            <el-icon><Fold v-if="menuOpen" /><Menu v-else /></el-icon>
          </button>
        </div>
      </div>
    </header>

    <!-- 内容 -->
    <main class="layout-main">
      <router-view />
    </main>

    <!-- 页脚 -->
    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <span class="brand-logo small"><el-icon><Platform /></el-icon></span>
          <div>
            <b>FDE 交付服务</b>
            <p>从调研到运维 · 让每一套系统真正落地</p>
          </div>
        </div>
        <div class="footer-links">
          <router-link to="/services">服务能力</router-link>
          <router-link to="/cases">案例场景墙</router-link>
          <router-link to="/about">关于我</router-link>
        </div>
        <div class="footer-copy">
          © {{ year }} FDE 交付服务 · 专注制造业数字化一站式落地
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const scrolled = ref(false)
const menuOpen = ref(false)
const year = new Date().getFullYear()

const navItems = [
  { path: '/', label: '首页' },
  { path: '/services', label: '服务能力' },
  { path: '/cases', label: '案例场景墙' },
  { path: '/about', label: '关于我' }
]

function isActive(path) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

function onScroll() {
  scrolled.value = window.scrollY > 20
}

onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.public-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 导航栏 */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  transition: all 0.3s;
  border-bottom: 1px solid transparent;
}

.navbar.scrolled {
  background: rgba(8, 12, 22, 0.82);
  backdrop-filter: blur(16px);
  border-bottom-color: var(--border-color);
}

.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-logo {
  width: 40px;
  height: 40px;
  border-radius: 11px;
  background: var(--gradient-main);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: #fff;
  box-shadow: 0 4px 16px rgba(59, 130, 246, 0.4);
}

.brand-logo.small {
  width: 34px;
  height: 34px;
  font-size: 18px;
}

.brand-text {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: 18px;
}

.brand-text b {
  font-weight: 800;
  letter-spacing: 1px;
  background: var(--gradient-main);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.brand-text i {
  font-style: normal;
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
}

/* 菜单 */
.nav-menu {
  display: flex;
  gap: 8px;
}

.nav-link {
  padding: 8px 18px;
  font-size: 15px;
  color: var(--text-secondary);
  border-radius: 8px;
  transition: all 0.2s;
  font-weight: 500;
}

.nav-link:hover {
  color: var(--text-primary);
  background: rgba(59, 130, 246, 0.08);
}

.nav-link.active {
  color: var(--accent-cyan);
  background: rgba(6, 182, 212, 0.1);
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.nav-cta {
  padding: 10px 22px;
  font-size: 14px;
}

.hamburger {
  display: none;
  background: transparent;
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  width: 42px;
  height: 42px;
  border-radius: 10px;
  font-size: 20px;
  cursor: pointer;
  align-items: center;
  justify-content: center;
}

/* 内容 */
.layout-main {
  flex: 1;
}

/* 页脚 */
.site-footer {
  border-top: 1px solid var(--border-color);
  background: var(--bg-secondary);
  padding: 44px 0 32px;
  margin-top: 40px;
}

.footer-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  text-align: center;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.footer-brand b {
  font-size: 16px;
  display: block;
  text-align: left;
}

.footer-brand p {
  font-size: 13px;
  color: var(--text-muted);
  text-align: left;
}

.footer-links {
  display: flex;
  gap: 28px;
}

.footer-links a {
  font-size: 14px;
  color: var(--text-secondary);
  transition: color 0.2s;
}

.footer-links a:hover {
  color: var(--accent-cyan);
}

.footer-copy {
  font-size: 12px;
  color: var(--text-muted);
  padding-top: 18px;
  border-top: 1px solid var(--border-color);
  width: 100%;
}

/* 移动端 */
@media (max-width: 900px) {
  .nav-menu {
    position: absolute;
    top: 72px;
    left: 0;
    right: 0;
    flex-direction: column;
    gap: 4px;
    padding: 16px 22px;
    background: rgba(8, 12, 22, 0.96);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--border-color);
    transform: translateY(-140%);
    transition: transform 0.3s;
    z-index: 90;
  }

  .nav-menu.open {
    transform: translateY(0);
  }

  .hamburger {
    display: flex;
  }

  .nav-cta {
    display: none;
  }
}
</style>
