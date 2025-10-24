<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { RouterView, useRoute } from 'vue-router';
import { useLayout } from './layout/composables/layout';

// ===== Layout components =====
import AppFooter from './layout/AppFooter.vue';
import AppSidebar from './layout/AppSidebar.vue';
import AppTopbar from './layout/AppTopbar.vue';

// ===== Auth layout (tanpa sidebar/topbar) =====
import AuthLayout from './layout/AuthLayout.vue';

const { layoutConfig, layoutState, isSidebarActive } = useLayout();
const route = useRoute();
const outsideClickListener = ref<((event: Event) => void) | null>(null);

// ============================================================
// Dynamic Layout Control — bedakan antara /auth dan lainnya
// ============================================================
const isAuthLayout = computed(() => route.path.startsWith('/auth'));

// ============================================================
// Sidebar Overlay Click Handling (tetap dipertahankan fungsinya)
// ============================================================
watch(isSidebarActive, (newVal) => {
  if (newVal) bindOutsideClickListener();
  else unbindOutsideClickListener();
});

function bindOutsideClickListener() {
  if (!outsideClickListener.value) {
    outsideClickListener.value = (event: Event) => {
      if (isOutsideClicked(event)) {
        layoutState.overlayMenuActive = false;
        layoutState.staticMenuMobileActive = false;
        layoutState.menuHoverActive = false;
      }
    };
    document.addEventListener('click', outsideClickListener.value);
  }
}

function unbindOutsideClickListener() {
  if (outsideClickListener.value) {
    document.removeEventListener('click', outsideClickListener.value);
    outsideClickListener.value = null;
  }
}

function isOutsideClicked(event: Event) {
  const sidebarEl = document.querySelector('.layout-sidebar');
  const topbarEl = document.querySelector('.layout-menu-button');
  const target = event.target as HTMLElement;

  return !(
    sidebarEl?.isSameNode(target) ||
    sidebarEl?.contains(target) ||
    topbarEl?.isSameNode(target) ||
    topbarEl?.contains(target)
  );
}

// ============================================================
// Container Class Logic (tetap utuh seperti bawaanmu)
// ============================================================
const containerClass = computed(() => ({
  'layout-overlay': layoutConfig.menuMode === 'overlay',
  'layout-static': layoutConfig.menuMode === 'static',
  'layout-static-inactive':
    layoutState.staticMenuDesktopInactive && layoutConfig.menuMode === 'static',
  'layout-overlay-active': layoutState.overlayMenuActive,
  'layout-mobile-active': layoutState.staticMenuMobileActive,
}));
</script>

<template>
  <!-- AUTH LAYOUT (tanpa sidebar & topbar) -->
  <AuthLayout v-if="isAuthLayout">
    <RouterView />
  </AuthLayout>

  <!-- MAIN LAYOUT (dengan sidebar & topbar) -->
  <div v-else class="layout-wrapper" :class="containerClass">
    <AppTopbar />
    <AppSidebar />

    <div class="layout-main-container">
      <div class="layout-main">
        <RouterView />
      </div>
      <AppFooter />
    </div>

    <div class="layout-mask animate-fadein"></div>
    <Toast />
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  display: flex;
  flex-direction: column;
  margin: 0 auto;
}
</style>
