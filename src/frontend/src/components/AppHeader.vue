<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const menuOpen = ref(false)
const links = [
  { label: 'Selected Work', to: '/work' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
]
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink class="brand" to="/" @click="menuOpen = false">
        <span class="brand-mark">LE</span>
        <span>Lauren Eggers <small>Technical Solutions &amp; Integrations</small></span>
      </RouterLink>
      <button class="menu-button" type="button" aria-label="Toggle navigation" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">Menu</button>
      <nav :class="['main-nav', { open: menuOpen }]" aria-label="Primary navigation">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to" :aria-current="route.path === link.to ? 'page' : undefined" @click="menuOpen = false">{{ link.label }}</RouterLink>
        <a class="button button-small" href="/resume.pdf" @click="menuOpen = false">Resume</a>
      </nav>
    </div>
  </header>
</template>
